import nodemailer from "nodemailer"

import { SITE_CONFIG } from "@/lib/site-config"

const DEFAULT_SMTP_HOST = "smtp.hostinger.com"
const DEFAULT_SMTP_PORT = 465
// Port 465 speaks TLS from the first byte; 587 starts plain and upgrades (STARTTLS).
const IMPLICIT_TLS_PORT = 465

const smtpPort = Number(process.env.SMTP_PORT) || DEFAULT_SMTP_PORT

/** Shared SMTP transport for every route that sends mail. Credentials come from env only. */
export const mailTransporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || DEFAULT_SMTP_HOST,
  port: smtpPort,
  secure: smtpPort === IMPLICIT_TLS_PORT,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
})

/** Mailbox that authenticates with SMTP; providers reject a From that differs from it. */
export const mailSender = process.env.SMTP_USER || SITE_CONFIG.company.email

/** Where new-lead notifications (contact form, chat) are delivered. */
export const leadRecipient = process.env.SALES_EMAIL || SITE_CONFIG.company.salesEmail
