import Database from "better-sqlite3"
import { mkdirSync } from "node:fs"
import { dirname, isAbsolute, join } from "node:path"

import { CHAT_DB_PATH, CHAT_RETENTION_DAYS } from "./config"

export interface ChatLogEntry {
  sessionId: string
  ip: string | null
  userAgent: string | null
  userMessage: string
  assistantMessage: string | null
  model: string
  inputTokens: number | null
  outputTokens: number | null
  toolCalled: string | null
  status: "ok" | "rejected" | "error"
  /** Overridable for tests and backfills; defaults to now (UTC). */
  createdAt?: string
}

export interface ChatLogRow {
  id: number
  session_id: string
  created_at: string
  ip: string | null
  user_agent: string | null
  user_message: string
  assistant_message: string | null
  model: string
  input_tokens: number | null
  output_tokens: number | null
  tool_called: string | null
  status: string
}

export interface ChatStats {
  total: number
  sessions: number
  inputTokens: number
  outputTokens: number
  rejected: number
  errors: number
  firstSeen: string | null
  lastSeen: string | null
}

const SCHEMA = `
CREATE TABLE IF NOT EXISTS chat_logs (
  id                INTEGER PRIMARY KEY AUTOINCREMENT,
  session_id        TEXT NOT NULL,
  created_at        TEXT NOT NULL,
  ip                TEXT,
  user_agent        TEXT,
  user_message      TEXT NOT NULL,
  assistant_message TEXT,
  model             TEXT NOT NULL,
  input_tokens      INTEGER,
  output_tokens     INTEGER,
  tool_called       TEXT,
  status            TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_chat_logs_created_at ON chat_logs(created_at);
CREATE INDEX IF NOT EXISTS idx_chat_logs_session    ON chat_logs(session_id);
`

/**
 * Read/write API over the chat log.
 *
 * NOTE: scripts/chat-logs.js mirrors the read queries in plain CommonJS so the
 * ops CLI works under a production-only `npm install`. Keep the two in sync.
 */
export interface ChatDb {
  logChat(entry: ChatLogEntry): void
  purgeOldLogs(retentionDays?: number): number
  recentChats(limit?: number): ChatLogRow[]
  searchChats(term: string, limit?: number): ChatLogRow[]
  chatStats(): ChatStats
  close(): void
}

/**
 * Open (or create) a chat log database at `dbPath`.
 * Exported separately from the singleton so tests can use a temp file.
 */
export function createChatDb(dbPath: string): ChatDb {
  mkdirSync(dirname(dbPath), { recursive: true })

  const db = new Database(dbPath)
  db.pragma("journal_mode = WAL")
  // The ops CLI opens the same file while PM2 holds it; without this a
  // concurrent write fails with SQLITE_BUSY and the row is silently lost.
  db.pragma("busy_timeout = 5000")
  db.exec(SCHEMA)

  return {
    /**
     * Persist one exchange. Never throws: a logging failure must not take the
     * chat down, so errors are swallowed deliberately.
     */
    logChat(entry: ChatLogEntry): void {
      try {
        db.prepare(
          `INSERT INTO chat_logs
             (session_id, created_at, ip, user_agent, user_message,
              assistant_message, model, input_tokens, output_tokens, tool_called, status)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        ).run(
          entry.sessionId,
          entry.createdAt ?? new Date().toISOString(),
          entry.ip,
          entry.userAgent,
          entry.userMessage,
          entry.assistantMessage,
          entry.model,
          entry.inputTokens,
          entry.outputTokens,
          entry.toolCalled,
          entry.status
        )
      } catch {
        // Intentionally silent — see doc comment.
      }
    },

    /** Delete logs older than the retention window. Returns rows removed. */
    purgeOldLogs(retentionDays: number = CHAT_RETENTION_DAYS): number {
      try {
        const cutoff = new Date(Date.now() - retentionDays * 86_400_000).toISOString()
        return db.prepare(`DELETE FROM chat_logs WHERE created_at < ?`).run(cutoff).changes
      } catch (err) {
        // Surfaced deliberately: a silently failing purge means retention
        // silently stops being enforced.
        console.error("[chat-db] purge failed:", err)
        return 0
      }
    },

    recentChats(limit = 20): ChatLogRow[] {
      return db
        .prepare(`SELECT * FROM chat_logs ORDER BY id DESC LIMIT ?`)
        .all(limit) as ChatLogRow[]
    },

    searchChats(term: string, limit = 50): ChatLogRow[] {
      return db
        .prepare(
          `SELECT * FROM chat_logs
           WHERE user_message LIKE ? OR assistant_message LIKE ?
           ORDER BY id DESC LIMIT ?`
        )
        .all(`%${term}%`, `%${term}%`, limit) as ChatLogRow[]
    },

    chatStats(): ChatStats {
      const row = db
        .prepare(
          `SELECT COUNT(*)                                        AS total,
                  COUNT(DISTINCT session_id)                      AS sessions,
                  COALESCE(SUM(input_tokens), 0)                  AS inputTokens,
                  COALESCE(SUM(output_tokens), 0)                 AS outputTokens,
                  SUM(CASE WHEN status = 'rejected' THEN 1 ELSE 0 END) AS rejected,
                  SUM(CASE WHEN status = 'error'    THEN 1 ELSE 0 END) AS errors,
                  MIN(created_at)                                 AS firstSeen,
                  MAX(created_at)                                 AS lastSeen
             FROM chat_logs`
        )
        .get() as ChatStats
      return { ...row, rejected: row.rejected ?? 0, errors: row.errors ?? 0 }
    },

    close(): void {
      try {
        db.close()
      } catch {
        // already closed
      }
    },
  }
}

/**
 * Used when the database cannot be opened at all (read-only disk, bad
 * permissions, native-module mismatch). Logging must never take the chat down,
 * so we degrade to a no-op rather than throwing into the request path.
 */
const NULL_CHAT_DB: ChatDb = {
  logChat: () => {},
  purgeOldLogs: () => 0,
  recentChats: () => [],
  searchChats: () => [],
  chatStats: () => ({
    total: 0, sessions: 0, inputTokens: 0, outputTokens: 0,
    rejected: 0, errors: 0, firstSeen: null, lastSeen: null,
  }),
  close: () => {},
}

let singleton: ChatDb | null = null
let lastPurgeAt = 0

/** Purge runs at most once a day; the PM2 process can stay up for weeks. */
const PURGE_INTERVAL_MS = 24 * 60 * 60 * 1000

/**
 * Process-wide chat database. Purges expired rows on first open so retention
 * holds even on a low-traffic site where writes are rare.
 */
export function getChatDb(): ChatDb {
  if (!singleton) {
    const path = isAbsolute(CHAT_DB_PATH) ? CHAT_DB_PATH : join(process.cwd(), CHAT_DB_PATH)
    try {
      singleton = createChatDb(path)
    } catch (err) {
      console.error("[chat-db] could not open database, logging disabled:", err)
      singleton = NULL_CHAT_DB
    }
  }

  if (Date.now() - lastPurgeAt > PURGE_INTERVAL_MS) {
    lastPurgeAt = Date.now()
    const db = singleton
    // Deferred: the DELETE must never delay the request that triggered it.
    setImmediate(() => db.purgeOldLogs())
  }

  return singleton
}
