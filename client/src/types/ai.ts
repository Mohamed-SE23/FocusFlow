// ── AI / Guidance Types ──────────────────────

export type AiRole = 'user' | 'assistant'

export interface AiMessage {
  id: string
  role: AiRole
  content: string
  timestamp: string // ISO 8601
}

export interface AiGuidance {
  suggestion: string
  encouragement: string
  nextAction?: string
}
