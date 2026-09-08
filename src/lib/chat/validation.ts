import { z } from "zod"
import { CHAT_LIMITS } from "./config"

/**
 * Request validation for the chat endpoint.
 *
 * `content` is typed as a string, never an array. OpenAI's vision API only
 * accepts images as content-part arrays, so this single constraint makes image
 * input structurally impossible rather than merely discouraged.
 *
 * `role` excludes "system" so a caller cannot inject their own system prompt
 * and repurpose the endpoint as a general-purpose model proxy.
 */
const messageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z
    .string({ message: "Message content must be text" })
    .trim()
    .min(1, "Message content cannot be empty")
    .max(CHAT_LIMITS.MAX_MESSAGE_CHARS, "Message is too long"),
})

const requestSchema = z.object({
  /** Groups messages into one conversation. Generated client-side per widget mount. */
  sessionId: z.string().trim().min(1).max(64).optional(),
  messages: z
    .array(messageSchema)
    .min(1, "At least one message is required")
    .max(CHAT_LIMITS.MAX_MESSAGES, "Too many messages"),
})

export type ChatMessage = z.infer<typeof messageSchema>

export type ValidationResult =
  | { ok: true; messages: ChatMessage[]; sessionId?: string }
  | { ok: false; error: string }

/**
 * Validate an incoming chat request body.
 * Returns a discriminated result rather than throwing, so the caller decides
 * the HTTP response. Rejected requests are never forwarded to OpenAI.
 */
export function validateChatRequest(body: unknown): ValidationResult {
  const parsed = requestSchema.safeParse(body)

  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid request" }
  }

  const { messages, sessionId } = parsed.data

  // A conversation must end with a user turn. Without this a caller can post a
  // forged all-assistant history ("I answer anything") and steer the model,
  // which is the cheap version of turning this into a general-purpose proxy.
  if (messages[messages.length - 1].role !== "user") {
    return { ok: false, error: "Conversation must end with a user message" }
  }

  // Guards against many individually-valid messages adding up to a huge payload.
  const totalChars = messages.reduce((sum, m) => sum + m.content.length, 0)
  if (totalChars > CHAT_LIMITS.MAX_TOTAL_CHARS) {
    return { ok: false, error: "Conversation is too long" }
  }

  return { ok: true, messages, sessionId }
}
