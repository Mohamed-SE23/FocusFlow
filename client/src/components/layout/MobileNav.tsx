import { Link, useLocation } from 'react-router-dom'
import { cn } from '../../lib/cn'

const navItems = [
  { to: '/', label: 'Home', icon: '⌂' },
  { to: '/session', label: 'Focus', icon: '◎' },
  { to: '/summary', label: 'Summary', icon: '✦' },
] as const

/** Mobile bottom navigation bar */
export function MobileNav() {
  const location = useLocation()

  return (
    <nav
      id="mobile-nav"
      className="fixed bottom-0 inset-x-0 z-50 px-4 pb-4 md:hidden"
    >
      <div className="glass-heavy rounded-2xl flex items-center justify-around px-2 py-3">
        {navItems.map(({ to, label, icon }) => {
          const isActive = location.pathname === to
          return (
            <Link
              key={to}
              to={to}
              className={cn(
                'flex flex-col items-center gap-1 px-6 py-2 rounded-xl transition-all duration-300 ease-premium',
                isActive
                  ? 'text-primary bg-primary/10'
                  : 'text-on-surface-variant hover:text-on-surface'
              )}
              aria-current={isActive ? 'page' : undefined}
            >
              <span className="text-xl">{icon}</span>
              <span className="text-[10px] font-label font-semibold tracking-wider uppercase">{label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
