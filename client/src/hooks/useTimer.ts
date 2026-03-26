import { useEffect, useRef } from 'react'
import { useSessionStore } from '../store/sessionStore'
import { TIMER_INTERVAL_MS } from '../lib/constants'

/**
 * Drives the countdown timer by calling `tick()` every second
 * when the session status is 'running'.
 *
 * Returns derived timer values for convenient access.
 */
export function useTimer() {
  const status         = useSessionStore((s) => s.status)
  const totalSeconds   = useSessionStore((s) => s.totalSeconds)
  const remaining      = useSessionStore((s) => s.remainingSeconds)
  const tick           = useSessionStore((s) => s.tick)

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (status === 'running') {
      intervalRef.current = setInterval(tick, TIMER_INTERVAL_MS)
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [status, tick])

  /** Progress 0 → 1 (starts at 1, counts down to 0) */
  const progress = totalSeconds > 0 ? remaining / totalSeconds : 0

  /** Percentage of session elapsed (0 → 100) */
  const elapsedPercent = Math.round((1 - progress) * 100)

  return { status, totalSeconds, remaining, progress, elapsedPercent }
}
