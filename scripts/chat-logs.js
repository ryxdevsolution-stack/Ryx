#!/usr/bin/env node
/**
 * Read-only ops view over the RAVEN chat log.
 *
 * Deliberately plain CommonJS: this must run on the server under a
 * production-only `npm install`, with no TypeScript toolchain. It mirrors the
 * read queries in src/lib/chat/db.ts — keep the two in sync.
 *
 * Usage:
 *   npm run chat-logs -- recent [n]        most recent exchanges (default 20)
 *   npm run chat-logs -- search <term> [n] full-text search over questions/answers
 *   npm run chat-logs -- session <id>      one full conversation, in order
 *   npm run chat-logs -- stats             totals, tokens, date range
 *   npm run chat-logs -- purge [days]      delete logs older than N days (default 30)
 */
const path = require("node:path")
const fs = require("node:fs")

const DB_PATH = path.resolve(process.env.CHAT_DB_PATH || "data/chat.db")
const RETENTION_DAYS = Number(process.env.CHAT_RETENTION_DAYS) || 30

function openDb() {
  if (!fs.existsSync(DB_PATH)) {
    console.error(`No chat database at ${DB_PATH}`)
    console.error("It is created on the first chat message. Nothing logged yet.")
    process.exit(1)
  }
  const Database = require("better-sqlite3")
  return new Database(DB_PATH, { readonly: process.argv[2] !== "purge" })
}

const trunc = (s, n) => {
  if (!s) return ""
  const flat = String(s).replace(/\s+/g, " ").trim()
  return flat.length > n ? flat.slice(0, n - 1) + "…" : flat
}

function printRows(rows) {
  if (rows.length === 0) return console.log("No matching chats.")
  for (const r of rows) {
    const when = r.created_at.replace("T", " ").slice(0, 19)
    const flag = r.status === "ok" ? "" : `  [${r.status.toUpperCase()}]`
    const tool = r.tool_called ? `  <${r.tool_called}>` : ""
    console.log(`\n\x1b[90m${when} UTC  ${r.ip || "-"}  ${r.model}  #${r.session_id.slice(0, 8)}${flag}${tool}\x1b[0m`)
    console.log(`  \x1b[36mQ:\x1b[0m ${trunc(r.user_message, 300)}`)
    if (r.assistant_message) console.log(`  \x1b[32mA:\x1b[0m ${trunc(r.assistant_message, 300)}`)
  }
  console.log(`\n${rows.length} row(s).`)
}

const [, , cmd = "recent", ...rest] = process.argv
const db = openDb()

try {
  switch (cmd) {
    case "recent": {
      const limit = Number(rest[0]) || 20
      printRows(db.prepare("SELECT * FROM chat_logs ORDER BY id DESC LIMIT ?").all(limit))
      break
    }
    case "search": {
      const term = rest[0]
      if (!term) { console.error("Usage: npm run chat-logs -- search <term> [n]"); process.exit(1) }
      const limit = Number(rest[1]) || 50
      printRows(
        db.prepare(
          `SELECT * FROM chat_logs
            WHERE user_message LIKE ? OR assistant_message LIKE ?
            ORDER BY id DESC LIMIT ?`
        ).all(`%${term}%`, `%${term}%`, limit)
      )
      break
    }
    case "session": {
      const id = rest[0]
      if (!id) { console.error("Usage: npm run chat-logs -- session <id>"); process.exit(1) }
      printRows(db.prepare("SELECT * FROM chat_logs WHERE session_id LIKE ? ORDER BY id ASC").all(`${id}%`))
      break
    }
    case "stats": {
      const s = db.prepare(
        `SELECT COUNT(*) total,
                COUNT(DISTINCT session_id) sessions,
                COALESCE(SUM(input_tokens),0) inTok,
                COALESCE(SUM(output_tokens),0) outTok,
                SUM(CASE WHEN status='rejected' THEN 1 ELSE 0 END) rejected,
                SUM(CASE WHEN status='error' THEN 1 ELSE 0 END) errors,
                MIN(created_at) first, MAX(created_at) last
           FROM chat_logs`
      ).get()
      console.log(`\nRAVEN chat log  (${DB_PATH})\n`)
      console.log(`  exchanges     ${s.total}`)
      console.log(`  conversations ${s.sessions}`)
      console.log(`  input tokens  ${s.inTok.toLocaleString()}`)
      console.log(`  output tokens ${s.outTok.toLocaleString()}`)
      console.log(`  rejected      ${s.rejected || 0}   (blocked before reaching OpenAI)`)
      console.log(`  errors        ${s.errors || 0}`)
      console.log(`  range         ${s.first || "-"}  ..  ${s.last || "-"}`)
      const top = db.prepare(
        "SELECT ip, COUNT(*) n FROM chat_logs WHERE ip IS NOT NULL GROUP BY ip ORDER BY n DESC LIMIT 5"
      ).all()
      if (top.length) {
        console.log(`\n  busiest IPs`)
        for (const t of top) console.log(`    ${String(t.n).padStart(5)}  ${t.ip}`)
      }
      console.log()
      break
    }
    case "purge": {
      const days = Number(rest[0]) || RETENTION_DAYS
      const cutoff = new Date(Date.now() - days * 86400000).toISOString()
      const { changes } = db.prepare("DELETE FROM chat_logs WHERE created_at < ?").run(cutoff)
      console.log(`Deleted ${changes} row(s) older than ${days} days.`)
      break
    }
    default:
      console.error(`Unknown command "${cmd}". Try: recent | search | session | stats | purge`)
      process.exit(1)
  }
} finally {
  db.close()
}
