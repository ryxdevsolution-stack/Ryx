import { SITE_CONFIG } from "@/lib/site-config"

/**
 * Transactional emails sent by the website (contact form and RAVEN chat).
 * Styled to match the site: black on white, neutral greys, no gradients or emoji.
 * Inline styles only, because most email clients strip <style> blocks.
 */

const THEME = {
  page: "#f5f5f5",
  card: "#ffffff",
  border: "#e5e5e5",
  text: "#0a0a0a",
  body: "#404040",
  muted: "#737373",
  font: "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif",
} as const

const SITE_URL = SITE_CONFIG.company.siteUrl
const SITE_HOST = new URL(SITE_URL).host
const REPLY_PREVIEW_CHARS = 200

export type LeadSource = "contact" | "chat"

export interface LeadDetails {
  name: string
  email: string
  message: string
  phone?: string
  company?: string
  service?: string
  budget?: string
  timeline?: string
}

interface RenderedEmail {
  subject: string
  html: string
  text: string
}

const SOURCE_LABEL: Record<LeadSource, string> = {
  contact: "website contact form",
  chat: "RAVEN chat on the website",
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

function formatIstDate(date: Date): string {
  return date.toLocaleString("en-IN", {
    day: "numeric", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit", timeZone: SITE_CONFIG.company.timezone,
  })
}

function layout(title: string, body: string, footer: string): string {
  return `<!DOCTYPE html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${escapeHtml(title)}</title></head>
<body style="margin:0;padding:0;background:${THEME.page};font-family:${THEME.font};color:${THEME.text};">
  <div style="max-width:600px;margin:0 auto;padding:32px 16px;">
    <div style="background:${THEME.card};border:1px solid ${THEME.border};border-radius:12px;padding:32px;">
      <p style="margin:0 0 24px;font-size:20px;font-weight:700;letter-spacing:-0.5px;color:${THEME.text};">${SITE_CONFIG.company.shortName}</p>
      ${body}
    </div>
    <p style="margin:16px 0 0;text-align:center;font-size:12px;line-height:1.6;color:${THEME.muted};">${footer}</p>
  </div>
</body></html>`
}

function label(text: string): string {
  return `<p style="margin:0 0 8px;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:1px;color:${THEME.muted};">${text}</p>`
}

function rows(pairs: Array<[string, string | undefined]>): string {
  const filled = pairs.filter((p): p is [string, string] => Boolean(p[1]))
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:0 0 24px;">${filled
    .map(([k, v]) => `<tr>
      <td style="padding:8px 0;border-bottom:1px solid ${THEME.border};width:110px;font-size:13px;color:${THEME.muted};vertical-align:top;">${k}</td>
      <td style="padding:8px 0;border-bottom:1px solid ${THEME.border};font-size:14px;color:${THEME.text};">${v}</td>
    </tr>`)
    .join("")}</table>`
}

function textRows(pairs: Array<[string, string | undefined]>): string {
  return pairs.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n")
}

/** Notification to the RYX team about a new lead. */
export function renderLeadNotification(lead: LeadDetails, source: LeadSource, now = new Date()): RenderedEmail {
  const s = {
    name: escapeHtml(lead.name), email: escapeHtml(lead.email), message: escapeHtml(lead.message),
    phone: lead.phone && escapeHtml(lead.phone), company: lead.company && escapeHtml(lead.company),
    service: lead.service && escapeHtml(lead.service), budget: lead.budget && escapeHtml(lead.budget),
    timeline: lead.timeline && escapeHtml(lead.timeline),
  }
  const when = formatIstDate(now)
  const subject = `New inquiry from ${lead.name}${lead.company ? `, ${lead.company}` : ""}${lead.service ? ` (${lead.service})` : ""}`

  const contactRows: Array<[string, string | undefined]> = [
    ["Name", s.name],
    ["Email", `<a href="mailto:${s.email}" style="color:${THEME.text};">${s.email}</a>`],
    ["Phone", s.phone && `<a href="tel:${s.phone}" style="color:${THEME.text};">${s.phone}</a>`],
    ["Company", s.company],
    ["Service", s.service],
    ["Budget", s.budget],
    ["Timeline", s.timeline],
  ]

  const html = layout(subject, `
      <h1 style="margin:0 0 4px;font-size:22px;font-weight:600;color:${THEME.text};">New inquiry</h1>
      <p style="margin:0 0 24px;font-size:13px;color:${THEME.muted};">${when} IST · via ${SOURCE_LABEL[source]}</p>
      ${label("Contact")}
      ${rows(contactRows)}
      ${label("Message")}
      <p style="margin:0 0 28px;font-size:14px;line-height:1.7;color:${THEME.body};white-space:pre-wrap;">${s.message}</p>
      <a href="mailto:${s.email}" style="display:inline-block;padding:10px 20px;background:${THEME.text};color:#ffffff;text-decoration:none;border-radius:8px;font-size:14px;font-weight:600;">Reply to ${s.name}</a>`,
    `Sent from the ${SOURCE_LABEL[source]} at ${SITE_HOST}`)

  const text = `New inquiry (${when} IST, via ${SOURCE_LABEL[source]})

${textRows([["Name", lead.name], ["Email", lead.email], ["Phone", lead.phone], ["Company", lead.company], ["Service", lead.service], ["Budget", lead.budget], ["Timeline", lead.timeline]])}

Message:
${lead.message}`

  return { subject, html, text }
}

/** Confirmation sent to the person who submitted the inquiry. */
export function renderAutoReply(lead: LeadDetails, source: LeadSource): RenderedEmail {
  const name = escapeHtml(lead.name)
  const preview = lead.message.length > REPLY_PREVIEW_CHARS
    ? `${lead.message.slice(0, REPLY_PREVIEW_CHARS)}...`
    : lead.message
  const subject = `We received your inquiry, ${lead.name}`
  const email = SITE_CONFIG.company.email

  const html = layout(subject, `
      <h1 style="margin:0 0 16px;font-size:22px;font-weight:600;color:${THEME.text};">Thanks, ${name}.</h1>
      <p style="margin:0 0 24px;font-size:15px;line-height:1.7;color:${THEME.body};">
        We've received your inquiry and will reply within <strong style="color:${THEME.text};">24 hours</strong>. Here's what you sent us:
      </p>
      ${rows([
        ["Service", lead.service && escapeHtml(lead.service)],
        ["Budget", lead.budget && escapeHtml(lead.budget)],
        ["Timeline", lead.timeline && escapeHtml(lead.timeline)],
        ["Message", escapeHtml(preview)],
      ])}
      ${label("What happens next")}
      <ol style="margin:0 0 28px;padding-left:20px;font-size:14px;line-height:1.8;color:${THEME.body};">
        <li>We review your requirements.</li>
        <li>We set up a short call to understand your goals.</li>
        <li>You get a clear proposal with scope, timeline and price.</li>
      </ol>
      <p style="margin:0;font-size:14px;line-height:1.7;color:${THEME.body};">
        Questions in the meantime? Just reply to this email or write to
        <a href="mailto:${email}" style="color:${THEME.text};">${email}</a>.
      </p>
      <p style="margin:24px 0 0;font-size:14px;color:${THEME.text};">Team <a href="${SITE_URL}" style="color:${THEME.text};font-weight:600;">${SITE_CONFIG.company.name}</a></p>`,
    `You received this because you contacted us through the ${SOURCE_LABEL[source]} at ${SITE_HOST}`)

  const text = `Thanks, ${lead.name}.

We've received your inquiry and will reply within 24 hours.

${textRows([["Service", lead.service], ["Budget", lead.budget], ["Timeline", lead.timeline], ["Message", preview]])}

What happens next:
1. We review your requirements.
2. We set up a short call to understand your goals.
3. You get a clear proposal with scope, timeline and price.

Questions? Reply to this email or write to ${email}.

Team ${SITE_CONFIG.company.name}
${SITE_URL}`

  return { subject, html, text }
}
