import { forwardRef } from 'react'
import { cn } from '../../lib/cn'

export type ButtonVariant = 'primary' | 'ghost' | 'danger'
export type ButtonSize    = 'sm' | 'md' | 'lg'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  children: React.ReactNode
}

const variants: Record<ButtonVariant, string> = {
  primary: 'btn-primary',
  ghost:   'btn-ghost',
  danger:  'bg-error-dim/10 text-error hover:bg-error-dim/20 border border-error/20 rounded-pill font-semibold',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'text-sm px-5 py-2',
  md: 'text-base px-8 py-3',
  lg: 'text-lg px-10 py-4',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', loading, className, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(variants[variant], sizes[size], 'inline-flex items-center justify-center gap-2', className)}
        disabled={disabled || loading}
        {...props}
      >
        {loading && (
          <span className="w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
        )}
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'
