// ── Session & Timer Types ────────────────────

export type TimerStatus = 'idle' | 'running' | 'paused' | 'complete'

export interface Task {
  id: string
  label: string
  done: boolean
}

export interface Session {
  id: string
  taskName: string
  tasks: Task[]
  /** Duration in seconds selected by user (default: 25 * 60) */
  durationSeconds: number
  /** Elapsed seconds at time of completion or pause */
  elapsedSeconds: number
  startedAt: string   // ISO 8601
  completedAt?: string // ISO 8601 – set when status === 'complete'
  status: TimerStatus
}

export interface TimerState {
  status: TimerStatus
  totalSeconds: number
  remainingSeconds: number
}
