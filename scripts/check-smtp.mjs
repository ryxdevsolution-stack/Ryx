// Verifies the SMTP login used by /api/contact and /api/chat. Sends nothing.
// Usage: npm run check-smtp   (reads .env from the project root)
import nodemailer from "nodemailer"

const ENV_FILE = ".env"
const DEFAULT_SMTP_HOST = "smtp.hostinger.com"
const DEFAULT_SMTP_PORT = 465
const IMPLICIT_TLS_PORT = 465

try {
  process.loadEnvFile(ENV_FILE)
} catch {
  console.error(`Could not read ${ENV_FILE}. Run this from the project root.`)
  process.exit(1)
}

const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD } = process.env
const missing = ["SMTP_USER", "SMTP_PASSWORD"].filter((k) => !process.env[k])
if (missing.length) {
  console.error(`Missing in ${ENV_FILE}: ${missing.join(", ")}`)
  process.exit(1)
}

const host = SMTP_HOST || DEFAULT_SMTP_HOST
const port = Number(SMTP_PORT) || DEFAULT_SMTP_PORT
const transporter = nodemailer.createTransport({
  host,
  port,
  secure: port === IMPLICIT_TLS_PORT,
  auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
})

try {
  await transporter.verify()
  console.log(`OK: logged in to ${host}:${port} as ${SMTP_USER}`)
} catch (err) {
  // Never print the password; the error message from nodemailer does not include it.
  console.error(`FAILED (${host}:${port} as ${SMTP_USER}): ${err.message}`)
  process.exit(1)
}
