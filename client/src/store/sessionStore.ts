import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import type { Task, TimerStatus } from '../types/session'
import { DEFAULT_SESSION_DURATION } from '../lib/constants'

interface SessionState {
  // ── Timer ──────────────────────────────────
  status: TimerStatus
  totalSeconds: number
  remainingSeconds: number

  // ── Task context ───────────────────────────
  taskName: string
  tasks: Task[]

  // ── Stats ──────────────────────────────────
  completedPomodoros: number

  // ── Actions ────────────────────────────────
  startSession: (taskName: string, durationSeconds?: number, tasks?: Task[]) => void
  pauseSession: () => void
  resumeSession: () => void
  endSession: () => void
  tick: () => void
  toggleTask: (id: string) => void
  resetSession: () => void
}

const initialState = {
  status: 'idle' as TimerStatus,
  totalSeconds: DEFAULT_SESSION_DURATION,
  remainingSeconds: DEFAULT_SESSION_DURATION,
  taskName: '',
  tasks: [],
  completedPomodoros: 0,
}

export const useSessionStore = create<SessionState>()(
  devtools(
    (set) => ({
      ...initialState,

      startSession: (taskName, durationSeconds = DEFAULT_SESSION_DURATION, tasks = []) =>
        set({
          status: 'running',
          taskName,
          tasks,
          totalSeconds: durationSeconds,
          remainingSeconds: durationSeconds,
        }),

      pauseSession: () =>
        set((s) => s.status === 'running' ? { status: 'paused' } : s),

      resumeSession: () =>
        set((s) => s.status === 'paused' ? { status: 'running' } : s),

      endSession: () =>
        set((s) => ({
          status: 'complete',
          completedPomodoros: s.completedPomodoros + 1,
        })),

      tick: () =>
        set((s) => {
          if (s.status !== 'running') return s
          const next = s.remainingSeconds - 1
          if (next <= 0) {
            return {
              remainingSeconds: 0,
              status: 'complete',
              completedPomodoros: s.completedPomodoros + 1,
            }
          }
          return { remainingSeconds: next }
        }),

      toggleTask: (id) =>
        set((s) => ({
          tasks: s.tasks.map((t) => t.id === id ? { ...t, done: !t.done } : t),
        })),

      resetSession: () => set(initialState),
    }),
    { name: 'SessionStore' }
  )
)
