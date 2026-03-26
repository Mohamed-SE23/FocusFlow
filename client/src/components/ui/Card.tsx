import { cn } from '../../lib/cn'

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Use 'glass' for glassmorphic floating card, 'solid' for surface-container */
  variant?: 'glass' | 'solid'
  children: React.ReactNode
}

export function Card({ variant = 'glass', className, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl p-6',
        variant === 'glass'
          ? 'glass shadow-glow-ambient'
          : 'bg-surface-container shadow-glow-ambient',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
