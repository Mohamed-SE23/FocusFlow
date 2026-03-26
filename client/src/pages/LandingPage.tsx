import { useState } from 'react'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Badge } from '../components/ui/Badge'
import { useSession } from '../hooks/useSession'
import { SESSION_DURATION_OPTIONS, APP_NAME } from '../lib/constants'

/**
 * Landing / Start Session page — maps to the Stitch "Start Session Landing" screen.
 */
export default function LandingPage() {
  const { startSession } = useSession()
  const [taskName, setTaskName]   = useState('')
  const [duration, setDuration]   = useState(25)

  const handleStart = () => {
    if (!taskName.trim()) return
    startSession(taskName.trim(), duration * 60)
  }

  return (
    <section
      id="landing-page"
      className="min-h-[80dvh] flex flex-col items-center justify-center gap-10 animate-fade-in"
    >
      {/* Hero */}
      <div className="text-center space-y-4 max-w-2xl">
        <Badge variant="primary">✦ Flow State Begins Here</Badge>
        <h1 className="font-display font-extrabold text-5xl md:text-7xl text-on-surface mt-4 leading-tight">
          Enter the <span className="text-primary text-glow">Zone</span>
        </h1>
        <p className="text-on-surface-variant text-lg md:text-xl max-w-lg mx-auto">
          Describe your task, set your focus duration, and let FocusFlow guide you into deep work.
        </p>
      </div>

      {/* Session setup card */}
      <div className="card w-full max-w-lg space-y-6">
        <Input
          id="task-input"
          label="What are you working on?"
          placeholder="e.g. Write the introduction for my article…"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleStart()}
        />

        {/* Duration picker */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-on-surface-variant font-label tracking-wide">
            Session Length
          </label>
          <div className="flex flex-wrap gap-2">
            {SESSION_DURATION_OPTIONS.map((m) => (
              <button
                key={m}
                onClick={() => setDuration(m)}
                className={[
                  'px-4 py-2 rounded-pill text-sm font-medium transition-all duration-300 ease-premium',
                  duration === m
                    ? 'bg-primary text-on-primary shadow-glow-primary'
                    : 'bg-surface-high text-on-surface-variant hover:bg-surface-bright hover:text-on-surface',
                ].join(' ')}
              >
                {m}m
              </button>
            ))}
          </div>
        </div>

        <Button
          id="start-session-btn"
          variant="primary"
          size="lg"
          className="w-full"
          onClick={handleStart}
          disabled={!taskName.trim()}
        >
          Start Focus Session →
        </Button>
      </div>

      {/* Footer hint */}
      <p className="text-xs text-on-surface-variant/60 text-center">
        {APP_NAME} — Powered by the Luminous Sanctuary design system
      </p>
    </section>
  )
}
