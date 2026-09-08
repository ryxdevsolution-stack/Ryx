/**
 * Chat configuration and cost guardrails.
 *
 * The model is deliberately constrained to an allowlist of cheap tiers. A
 * misconfigured OPENAI_CHAT_MODEL fails loudly at request time rather than
 * silently routing traffic to an expensive model.
 */

/** Cheap-tier models RAVEN is permitted to use. Nothing else may be configured. */
/**
 * Only gpt-4o-mini is listed: the call site sends `max_tokens` and
 * `temperature`, which the GPT-5 family rejects. Adding a model here without
 * adapting those parameters would take the chat down.
 */
export const ALLOWED_MODELS = ["gpt-4o-mini"] as const

export type AllowedModel = (typeof ALLOWED_MODELS)[number]

/** Used when OPENAI_CHAT_MODEL is unset. Proven in production. */
export const DEFAULT_CHAT_MODEL: AllowedModel = "gpt-4o-mini"

/**
 * Request size ceilings. These are what make "no images" enforceable: rejecting
 * content arrays blocks the vision API shape, and MAX_MESSAGE_CHARS blocks a
 * base64 blob smuggled through as a plain string.
 */
export const CHAT_LIMITS = {
  MAX_MESSAGE_CHARS: 4_000,
  MAX_MESSAGES: 20,
  MAX_TOTAL_CHARS: 16_000,
  MAX_OUTPUT_TOKENS: 400,
  MAX_FOLLOWUP_OUTPUT_TOKENS: 200,
  /** Hard ceiling on the raw request body, checked before JSON parsing. */
  MAX_BODY_BYTES: 64 * 1024,
  /** Stored error text is truncated: SMTP servers echo credentials in errors. */
  MAX_ERROR_DETAIL_CHARS: 300,
} as const

/**
 * Days of chat history retained before automatic purge.
 * Clamped to a positive integer: a negative value would put the purge cutoff in
 * the future and silently delete the entire table.
 */
export const CHAT_RETENTION_DAYS = (() => {
  const parsed = Number.parseInt(process.env.CHAT_RETENTION_DAYS ?? "", 10)
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 30
})()

/** Absolute path to the SQLite file. Overridable for tests and ops. */
export const CHAT_DB_PATH = process.env.CHAT_DB_PATH || "data/chat.db"

/**
 * Resolve the configured model, rejecting anything outside the allowlist.
 * @throws if the configured value is not an allowed cheap-tier model.
 */
export function resolveChatModel(raw?: string): AllowedModel {
  const value = (raw ?? "").trim()
  if (!value) return DEFAULT_CHAT_MODEL

  if (!(ALLOWED_MODELS as readonly string[]).includes(value)) {
    throw new Error(
      `OPENAI_CHAT_MODEL "${value}" is not allowed. Permitted models: ${ALLOWED_MODELS.join(", ")}`
    )
  }
  return value as AllowedModel
}

/**
 * Guard against an open redirect: `navigate_to_page` receives a model-authored
 * path, and the widget passes it straight to router.push(). Validating the
 * shape rather than enumerating pages means this cannot rot as routes change.
 */
export function isSafeNavPath(path: unknown): boolean {
  if (typeof path !== "string") return false
  const value = path.trim()
  return (
    value.startsWith("/") &&
    !value.startsWith("//") &&
    !value.includes("://") &&
    !value.includes("\\")
  )
}
