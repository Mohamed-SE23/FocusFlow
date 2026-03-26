import { Button } from '../ui/Button'
import { cn } from '../../lib/cn'
import type { TimerStatus } from '../../types/session'

interface TimerControlsProps {
  status: TimerStatus
  onStart?: () => void
  onPause: () => void
  onResume: () => void
  onEnd: () => void
  className?: string
}

/**
 * Pause / Resume / End controls below the FocusTimer
 */
export function TimerControls({ status, onPause, onResume, onEnd, className }: TimerControlsProps) {
  return (
    <div className={cn('flex items-center justify-center gap-4 flex-wrap', className)}>
      {status === 'running' && (
        <Button variant="ghost" size="md" onClick={onPause} id="btn-pause">
          ⏸ Pause
        </Button>
      )}

      {status === 'paused' && (
        <Button variant="primary" size="md" onClick={onResume} id="btn-resume">
          ▶ Resume
        </Button>
      )}

      {(status === 'running' || status === 'paused') && (
        <Button variant="danger" size="md" onClick={onEnd} id="btn-end">
          ✕ End Session
        </Button>
      )}
    </div>
  )
}
