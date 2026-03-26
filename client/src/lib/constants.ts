// ── App-wide constants ───────────────────────

/** Default Pomodoro session duration in seconds (25 minutes) */
export const DEFAULT_SESSION_DURATION = 25 * 60

/** Short break duration in seconds (5 minutes) */
export const SHORT_BREAK_DURATION = 5 * 60

/** Long break duration in seconds (15 minutes) */
export const LONG_BREAK_DURATION = 15 * 60

/** Timer tick interval in milliseconds */
export const TIMER_INTERVAL_MS = 1000

/** App display name */
export const APP_NAME = 'FocusFlow'

/** Suggested session durations (in minutes) for the UI picker */
export const SESSION_DURATION_OPTIONS = [15, 25, 45, 60, 90] as const

/** Number of completed pomodoros before a long break */
export const POMODOROS_BEFORE_LONG_BREAK = 4
