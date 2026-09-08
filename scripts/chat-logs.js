#!/usr/bin/env node
/**
 * Read-only ops view over the RAVEN chat log (JSONL).
 *
 * Deliberately plain CommonJS with zero dependencies: deployment is
 * `git pull` + `pm2 restart`, so this must run with nothing installed.
 *
 * Usage:
 *   npm run chat-logs -- recent [n]        most recent exchanges (default 20)
 *   npm run chat-logs -- search <term> [n] search questions and answers
 *   npm run chat-logs -- session <id>      one full conversation, in order
 *   npm run chat-logs -- stats             totals, tokens, date range
 *   npm run chat-logs -- purge [days]      delete entries older than N days
 */
const fs = require("node:fs")
const path = require("node:path")

const LOG_PATH = path.resolve(process.env.CHAT_LOG_PATH || "data/chat-logs.jsonl")
const RETENTION_DAYS = Number(process.env.CHAT_RETENTION_DAYS) || 30

function readRows() {
  if (!fs.existsSync(LOG_PATH)) {
    console.error(`No chat log at ${LOG_PATH}`)
    console.error("It is created on the first chat message. Nothing logged yet.")
    process.exit(1)
  }
  const rows = []
  for (const line of fs.readFileSync(LOG_PATH, "utf8").split("\n")) {
    if (!line.trim()) continue
    try { rows.push(JSON.parse(line)) } catch { /* skip corrupt line */ }
  }
  return rows
}

const trunc = (s, n) => {
  if (!s) return ""
  const flat = String(s).replace(/\s+/g, " ").trim()
  return flat.length > n ? flat.slice(0, n - 1) + "…" : flat
}

function printRows(rows) {
  if (rows.length === 0) return console.log("No matching chats.")
  for (const r of rows) {
    const when = String(r.created_at).replace("T", " ").slice(0, 19)
    const flag = r.status === "ok" ? "" : `  [${String(r.status).toUpperCase()}]`
    const tool = r.tool_called ? `  <${r.tool_called}>` : ""
    console.log(`\n\x1b[90m${when} UTC  ${r.ip || "-"}  ${r.model}  #${String(r.session_id).slice(0, 8)}${flag}${tool}\x1b[0m`)
    console.log(`  \x1b[36mQ:\x1b[0m ${trunc(r.user_message, 300)}`)
    if (r.assistant_message) console.log(`  \x1b[32mA:\x1b[0m ${trunc(r.assistant_message, 300)}`)
  }
  console.log(`\n${rows.length} row(s).`)
}

const [, , cmd = "recent", ...rest] = process.argv

switch (cmd) {
  case "recent":
    printRows(readRows().slice(-(Number(rest[0]) || 20)).reverse())
    break

  case "search": {
    const term = (rest[0] || "").toLowerCase()
    if (!term) { console.error("Usage: npm run chat-logs -- search <term> [n]"); process.exit(1) }
    const limit = Number(rest[1]) || 50
    printRows(
      readRows()
        .filter((r) =>
          String(r.user_message || "").toLowerCase().includes(term) ||
          String(r.assistant_message || "").toLowerCase().includes(term))
        .slice(-limit)
        .reverse()
    )
    break
  }

  case "session": {
    const id = rest[0]
    if (!id) { console.error("Usage: npm run chat-logs -- session <id>"); process.exit(1) }
    printRows(readRows().filter((r) => String(r.session_id).startsWith(id)))
    break
  }

  case "stats": {
    const rows = readRows()
    const sum = (f) => rows.reduce((n, r) => n + (r[f] || 0), 0)
    const count = (s) => rows.filter((r) => r.status === s).length
    const dates = rows.map((r) => r.created_at).sort()
    console.log(`\nRAVEN chat log  (${LOG_PATH})\n`)
    console.log(`  exchanges     ${rows.length}`)
    console.log(`  conversations ${new Set(rows.map((r) => r.session_id)).size}`)
    console.log(`  input tokens  ${sum("input_tokens").toLocaleString()}`)
    console.log(`  output tokens ${sum("output_tokens").toLocaleString()}`)
    console.log(`  rejected      ${count("rejected")}   (blocked before reaching OpenAI)`)
    console.log(`  errors        ${count("error")}`)
    console.log(`  range         ${dates[0] || "-"}  ..  ${dates[dates.length - 1] || "-"}`)
    const byIp = {}
    for (const r of rows) if (r.ip) byIp[r.ip] = (byIp[r.ip] || 0) + 1
    const top = Object.entries(byIp).sort((a, b) => b[1] - a[1]).slice(0, 5)
    if (top.length) {
      console.log(`\n  busiest IPs`)
      for (const [ip, n] of top) console.log(`    ${String(n).padStart(5)}  ${ip}`)
    }
    console.log()
    break
  }

  case "purge": {
    const days = Number(rest[0]) || RETENTION_DAYS
    const rows = readRows()
    const cutoff = new Date(Date.now() - days * 86400000).toISOString()
    const keep = rows.filter((r) => r.created_at >= cutoff)
    const tmp = `${LOG_PATH}.tmp`
    fs.writeFileSync(tmp, keep.map((r) => JSON.stringify(r)).join("\n") + (keep.length ? "\n" : ""), "utf8")
    fs.renameSync(tmp, LOG_PATH)
    console.log(`Deleted ${rows.length - keep.length} entry(ies) older than ${days} days.`)
    break
  }

  default:
    console.error(`Unknown command "${cmd}". Try: recent | search | session | stats | purge`)
    process.exit(1)
}
