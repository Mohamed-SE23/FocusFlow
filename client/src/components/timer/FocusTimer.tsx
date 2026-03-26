import { formatTime } from '../../lib/formatTime'
import { cn } from '../../lib/cn'

interface FocusTimerProps {
  remainingSeconds: number
  className?: string
}

/**
 * Large display-lg timer matching the Stitch "Flow Timer" component.
 * Sits inside a glassmorphic rounded container with a neon cyan glow.
 */
export function FocusTimer({ remainingSeconds, className }: FocusTimerProps) {
  return (
    <div
      className={cn(
        'glass-heavy rounded-3xl p-10 md:p-16 flex flex-col items-center justify-center',
        'shadow-glow-primary animate-pulse-glow',
        className
      )}
    >
      {/* Timer digits */}
      <time
        dateTime={`PT${Math.floor(remainingSeconds / 60)}M${remainingSeconds % 60}S`}
        className="timer-display text-glow"
      >
        {formatTime(remainingSeconds)}
      </time>

      {/* Sub-label */}
      <p className="mt-3 text-xs font-label tracking-[0.15em] uppercase text-on-surface-variant">
        Remaining
      </p>
    </div>
  )
}
