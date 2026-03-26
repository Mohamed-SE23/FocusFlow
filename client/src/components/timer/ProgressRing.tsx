interface ProgressRingProps {
  /** 0 to 1 (0 = empty, 1 = full) */
  progress: number
  /** Diameter in pixels */
  size?: number
  strokeWidth?: number
  className?: string
}

/**
 * SVG circular progress ring.
 * fill:  neon cyan (primary) 
 * track: subtle surface-bright
 */
export function ProgressRing({ progress, size = 280, strokeWidth = 6, className }: ProgressRingProps) {
  const radius      = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset      = circumference * (1 - Math.max(0, Math.min(1, progress)))

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={className}
      aria-hidden="true"
      role="presentation"
    >
      {/* Neon glow filter */}
      <defs>
        <filter id="glow-filter" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Track */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="var(--color-surface-bright)"
        strokeWidth={strokeWidth}
      />

      {/* Progress arc */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="var(--color-primary-container)"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        style={{ transition: 'stroke-dashoffset 0.9s cubic-bezier(0.2,0,0,1)' }}
        filter="url(#glow-filter)"
      />
    </svg>
  )
}
