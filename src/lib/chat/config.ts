/**
 * Chat configuration and cost guardrails.
 *
 * The model is deliberately constrained to an allowlist of cheap tiers. A
 * misconfigured OPENAI_CHAT_MODEL fails loudly at request time rather than
 * silently routing traffic to an expensive model.
 */

/** Cheap-tier models RAVEN is permitted to use. Nothing else may be configured. */
/**
 * Supported chat providers.
 *
 * Groq exposes an OpenAI-compatible API, so the same `openai` SDK drives both —
 * only the baseURL, key and model list differ. No extra dependency, which keeps
 * deployment at `git pull` + `pm2 restart`.
 *
 * Each provider's model list is an allowlist of CHEAP models that also support
 * function calling, which RAVEN needs for collect_contact / navigate_to_page.
 * Do not add a model here without confirming both.
 */
export const CHAT_PROVIDERS = {
  openai: {
    /** undefined = the SDK's own default endpoint */
    baseURL: undefined as string | undefined,
    apiKeyEnv: "OPENAI_API_KEY",
    models: ["gpt-4o-mini"],
  },
  groq: {
    baseURL: "https://api.groq.com/openai/v1",
    apiKeyEnv: "GROQ_API_KEY",
    // Only the gpt-oss family: Groq documents tool-use support for these.
    // The Llama models are deliberately excluded until verified.
    models: ["openai/gpt-oss-20b", "openai/gpt-oss-120b"],
  },
} as const

export type ChatProviderName = keyof typeof CHAT_PROVIDERS

/** Used when CHAT_PROVIDER is unset. Proven in production. */
export const DEFAULT_CHAT_PROVIDER: ChatProviderName = "openai"

export function allowedModelsFor(provider: ChatProviderName): readonly string[] {
  return CHAT_PROVIDERS[provider].models
}

/** First entry of a provider's allowlist is its default. */
export function defaultModelFor(provider: ChatProviderName): string {
  return CHAT_PROVIDERS[provider].models[0]
}

/**
 * Resolve the configured provider.
 * @throws if CHAT_PROVIDER names something unsupported — never falls back,
 *         so a typo cannot silently send traffic somewhere unintended.
 */
export function resolveChatProvider(raw?: string): ChatProviderName {
  const value = (raw ?? "").trim().toLowerCase()
  if (!value) return DEFAULT_CHAT_PROVIDER

  if (!Object.prototype.hasOwnProperty.call(CHAT_PROVIDERS, value)) {
    throw new Error(
      `CHAT_PROVIDER "${raw}" is not a supported provider. Supported: ${Object.keys(CHAT_PROVIDERS).join(", ")}`
    )
  }
  return value as ChatProviderName
}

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

/** Path to the JSONL chat log. Overridable for tests and ops. */
export const CHAT_LOG_PATH = process.env.CHAT_LOG_PATH || "data/chat-logs.jsonl"

/**
 * Resolve the configured model for a provider, rejecting anything outside that
 * provider's allowlist.
 * @throws if the value is not an allowed cheap, tool-capable model.
 */
export function resolveChatModel(
  raw?: string,
  provider: ChatProviderName = DEFAULT_CHAT_PROVIDER
): string {
  const allowed = allowedModelsFor(provider)
  const value = (raw ?? "").trim()
  if (!value) return defaultModelFor(provider)

  if (!allowed.includes(value)) {
    throw new Error(
      `CHAT_MODEL "${value}" is not allowed for provider "${provider}". Permitted: ${allowed.join(", ")}`
    )
  }
  return value
}

/** API key for the active provider, or null when it is not configured. */
export function apiKeyFor(provider: ChatProviderName): string | null {
  return process.env[CHAT_PROVIDERS[provider].apiKeyEnv]?.trim() || null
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
