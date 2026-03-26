import { Link, useLocation } from 'react-router-dom'
import { cn } from '../../lib/cn'
import { APP_NAME } from '../../lib/constants'
import { useUiStore } from '../../store/uiStore'
import { useSessionStore } from '../../store/sessionStore'

/** Desktop glassmorphic top navigation bar */
export function Navbar() {
  const location  = useLocation()
  const status    = useSessionStore((s) => s.status)
  const toggleAi  = useUiStore((s) => s.toggleAiPanel)

  const isSession = location.pathname === '/session'

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-6 py-4">
      <nav className="glass rounded-2xl px-6 py-3 flex items-center justify-between max-w-7xl mx-auto">
        {/* Logo */}
        <Link
          to="/"
          className="font-headline font-bold text-xl text-on-surface hover:text-primary transition-colors duration-200 ease-premium"
        >
          <span className="text-glow">{APP_NAME}</span>
        </Link>

        {/* Center — session status pill */}
        {status === 'running' && (
          <span className="text-xs font-label font-semibold tracking-widest uppercase text-primary bg-primary/10 border border-primary/20 rounded-pill px-4 py-1 animate-pulse">
            ● Focusing
          </span>
        )}

        {/* Right — AI Panel toggle (only on session page) */}
        <div className="flex items-center gap-3">
          {isSession && (
            <button
              id="ai-panel-toggle"
              onClick={toggleAi}
              className={cn(
                'text-sm font-medium rounded-pill px-5 py-2 transition-all duration-300 ease-premium',
                'border border-outline-variant/30 text-on-surface-variant',
                'hover:border-primary/40 hover:text-primary hover:bg-primary/5'
              )}
              aria-label="Toggle AI Guidance Panel"
            >
              ✦ AI Guidance
            </button>
          )}
        </div>
      </nav>
    </header>
  )
}
