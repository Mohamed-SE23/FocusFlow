import { useNavigate } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { useSessionStore } from '../store/sessionStore'
import { formatDuration } from '../lib/formatTime'

/**
 * Session Complete Summary page — maps to the Stitch "Session Complete Summary" screens.
 */
export default function SummaryPage() {
  const navigate            = useNavigate()
  const taskName            = useSessionStore((s) => s.taskName)
  const totalSeconds        = useSessionStore((s) => s.totalSeconds)
  const remaining           = useSessionStore((s) => s.remainingSeconds)
  const tasks               = useSessionStore((s) => s.tasks)
  const completedPomodoros  = useSessionStore((s) => s.completedPomodoros)
  const resetSession        = useSessionStore((s) => s.resetSession)

  const elapsedSeconds  = totalSeconds - remaining
  const completedTasks  = tasks.filter((t) => t.done).length
  const taskPercent     = tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0

  const handleNewSession = () => {
    resetSession()
    navigate('/')
  }

  return (
    <section
      id="summary-page"
      className="min-h-[80dvh] flex flex-col items-center justify-center gap-10 animate-slide-up"
    >
      {/* Headline */}
      <div className="text-center space-y-3 max-w-xl">
        <Badge variant="primary">✦ Session Complete</Badge>
        <h1 className="font-display font-extrabold text-4xl md:text-6xl text-on-surface mt-4">
          Great work, <span className="text-primary text-glow">Focus achieved.</span>
        </h1>
        {taskName && (
          <p className="text-on-surface-variant text-lg">
            You worked on: <span className="text-on-surface font-medium">"{taskName}"</span>
          </p>
        )}
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full max-w-2xl">
        <StatCard label="Time Focused" value={formatDuration(elapsedSeconds)} accent />
        <StatCard label="Tasks Done" value={`${completedTasks}/${tasks.length}`} />
        <StatCard label="Completion" value={`${taskPercent}%`} />
        <StatCard label="Sessions Total" value={String(completedPomodoros)} />
        <StatCard label="Session Goal" value={formatDuration(totalSeconds)} />
        <StatCard label="AI Guidance" value="Active" accent />
      </div>

      {/* CTAs */}
      <div className="flex flex-wrap gap-4 justify-center">
        <Button id="new-session-btn" variant="primary" size="lg" onClick={handleNewSession}>
          Start New Session →
        </Button>
        <Button variant="ghost" size="lg" onClick={() => navigate('/')}>
          ← Back to Home
        </Button>
      </div>
    </section>
  )
}

/* Minimal stat card */
function StatCard({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <Card variant="solid" className="flex flex-col gap-1">
      <p className="text-xs font-label tracking-widest uppercase text-on-surface-variant">{label}</p>
      <p className={['text-2xl font-headline font-bold', accent ? 'text-primary text-glow' : 'text-on-surface'].join(' ')}>
        {value}
      </p>
    </Card>
  )
}
