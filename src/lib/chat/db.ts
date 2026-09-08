import { appendFileSync, existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs"
import { dirname, isAbsolute, join } from "node:path"

import { CHAT_LOG_PATH, CHAT_RETENTION_DAYS } from "./config"

/**
 * Append-only chat log backed by a JSONL file.
 *
 * Deliberately dependency-free: deployment is `git pull` + `pm2 restart`, so
 * anything requiring a native build step (better-sqlite3) or an `npm install`
 * on the server is the wrong tool. Node's fs module is always present.
 */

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

export interface ChatDb {
  logChat(entry: ChatLogEntry): void
  purgeOldLogs(retentionDays?: number): number
  recentChats(limit?: number): ChatLogRow[]
  searchChats(term: string, limit?: number): ChatLogRow[]
  chatStats(): ChatStats
  close(): void
}

const toRow = (e: ChatLogEntry): ChatLogRow => ({
  session_id: e.sessionId,
  created_at: e.createdAt ?? new Date().toISOString(),
  ip: e.ip,
  user_agent: e.userAgent,
  user_message: e.userMessage,
  assistant_message: e.assistantMessage,
  model: e.model,
  input_tokens: e.inputTokens,
  output_tokens: e.outputTokens,
  tool_called: e.toolCalled,
  status: e.status,
})

/** Parse a JSONL file, skipping any corrupt line rather than failing the read. */
export function readLogFile(path: string): ChatLogRow[] {
  if (!existsSync(path)) return []
  const rows: ChatLogRow[] = []
  for (const line of readFileSync(path, "utf8").split("\n")) {
    if (!line.trim()) continue
    try {
      rows.push(JSON.parse(line) as ChatLogRow)
    } catch {
      // A truncated final line (power loss mid-append) must not break reads.
    }
  }
  return rows
}

/**
 * Open (or create) a chat log at `logPath`.
 * Exported separately from the singleton so tests can use a temp file.
 */
export function createChatDb(logPath: string): ChatDb {
  mkdirSync(dirname(logPath), { recursive: true })
  let closed = false

  return {
    /**
     * Persist one exchange. Never throws: a logging failure must not take the
     * chat down, so errors are swallowed deliberately.
     */
    logChat(entry: ChatLogEntry): void {
      if (closed) return
      try {
        appendFileSync(logPath, JSON.stringify(toRow(entry)) + "\n", "utf8")
      } catch (err) {
        console.error("[chat-log] write failed:", err)
      }
    },

    /** Drop entries older than the retention window. Returns rows removed. */
    purgeOldLogs(retentionDays: number = CHAT_RETENTION_DAYS): number {
      try {
        const rows = readLogFile(logPath)
        if (rows.length === 0) return 0

        const cutoff = new Date(Date.now() - retentionDays * 86_400_000).toISOString()
        const keep = rows.filter((r) => r.created_at >= cutoff)
        const removed = rows.length - keep.length
        if (removed === 0) return 0

        // Write-then-rename so a crash mid-purge cannot truncate the log.
        const tmp = `${logPath}.tmp`
        writeFileSync(tmp, keep.map((r) => JSON.stringify(r)).join("\n") + (keep.length ? "\n" : ""), "utf8")
        renameSync(tmp, logPath)
        return removed
      } catch (err) {
        // Surfaced deliberately: a silently failing purge means retention
        // silently stops being enforced.
        console.error("[chat-log] purge failed:", err)
        return 0
      }
    },

    recentChats(limit = 20): ChatLogRow[] {
      return readLogFile(logPath).slice(-limit).reverse()
    },

    searchChats(term: string, limit = 50): ChatLogRow[] {
      const needle = term.toLowerCase()
      return readLogFile(logPath)
        .filter(
          (r) =>
            r.user_message?.toLowerCase().includes(needle) ||
            r.assistant_message?.toLowerCase().includes(needle)
        )
        .slice(-limit)
        .reverse()
    },

    chatStats(): ChatStats {
      const rows = readLogFile(logPath)
      const stats: ChatStats = {
        total: rows.length,
        sessions: new Set(rows.map((r) => r.session_id)).size,
        inputTokens: 0,
        outputTokens: 0,
        rejected: 0,
        errors: 0,
        firstSeen: null,
        lastSeen: null,
      }
      for (const r of rows) {
        stats.inputTokens += r.input_tokens ?? 0
        stats.outputTokens += r.output_tokens ?? 0
        if (r.status === "rejected") stats.rejected++
        if (r.status === "error") stats.errors++
        if (!stats.firstSeen || r.created_at < stats.firstSeen) stats.firstSeen = r.created_at
        if (!stats.lastSeen || r.created_at > stats.lastSeen) stats.lastSeen = r.created_at
      }
      return stats
    },

    close(): void {
      closed = true
    },
  }
}

let singleton: ChatDb | null = null
let lastPurgeAt = 0

/** Purge runs at most once a day; the PM2 process can stay up for weeks. */
const PURGE_INTERVAL_MS = 24 * 60 * 60 * 1000

/** Process-wide chat log. Never throws — logging must not break the chat. */
export function getChatDb(): ChatDb {
  if (!singleton) {
    try {
      const path = isAbsolute(CHAT_LOG_PATH) ? CHAT_LOG_PATH : join(process.cwd(), CHAT_LOG_PATH)
      singleton = createChatDb(path)
    } catch (err) {
      console.error("[chat-log] could not open log, logging disabled:", err)
      singleton = {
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
    }
  }

  if (Date.now() - lastPurgeAt > PURGE_INTERVAL_MS) {
    lastPurgeAt = Date.now()
    const db = singleton
    // Deferred: the purge must never delay the request that triggered it.
    setImmediate(() => db.purgeOldLogs())
  }

  return singleton
}
