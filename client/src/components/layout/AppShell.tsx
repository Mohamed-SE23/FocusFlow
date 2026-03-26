import { Navbar } from './Navbar'
import { MobileNav } from './MobileNav'

interface AppShellProps {
  children: React.ReactNode
}

/**
 * AppShell wraps all pages with the shared Navbar (desktop) and
 * MobileNav (mobile). Children are rendered inside the main content area.
 */
export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-dvh bg-surface flex flex-col">
      {/* Desktop top nav */}
      <Navbar />

      {/* Main content — padded for fixed navbar on desktop, padded-bottom on mobile */}
      <main className="flex-1 pt-24 pb-6 md:pb-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {children}
      </main>

      {/* Mobile bottom nav */}
      <MobileNav />
    </div>
  )
}
