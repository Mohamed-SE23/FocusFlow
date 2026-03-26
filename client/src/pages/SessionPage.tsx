import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { FocusTimer } from '../components/timer/FocusTimer'
import { ProgressRing } from '../components/timer/ProgressRing'
import { TimerControls } from '../components/timer/TimerControls'
import { SessionCard } from '../components/session/SessionCard'
import { AiPanel } from '../components/ai/AiPanel'
import { useTimer } from '../hooks/useTimer'
import { useSession } from '../hooks/useSession'
import { useUiStore } from '../store/uiStore'
import { useSessionStore } from '../store/sessionStore'

/**
 * Active Focus Session page — maps to the Stitch "Live Focus Mode" screens.
 */
export default function SessionPage() {
  const navigate   = useNavigate()
  const status     = useSessionStore((s) => s.status)
  const taskName   = useSessionStore((s) => s.taskName)
  const tasks      = useSessionStore((s) => s.tasks)
  const isAiOpen   = useUiStore((s) => s.isAiPanelOpen)

  const { remaining, progress } = useTimer()
  const { pauseSession, resumeSession, endSession } = useSession()

  // Redirect to landing if no active session
  useEffect(() => {
    if (status === 'idle') navigate('/')
    if (status === 'complete') navigate('/summary')
  }, [status, navigate])

  return (
    <div
      id="session-page"
      className="flex gap-6 animate-fade-in min-h-[80dvh]"
    >
      {/* Main area */}
      <section className="flex-1 flex flex-col items-center justify-center gap-8">
        {/* Circular progress + timer */}
        <div className="relative flex items-center justify-center">
          <ProgressRing progress={progress} size={300} strokeWidth={5} />
          <div className="absolute inset-0 flex items-center justify-center">
            <FocusTimer remainingSeconds={remaining} />
          </div>
        </div>

        {/* Task info */}
        <SessionCard
          taskName={taskName}
          tasks={tasks}
          className="w-full max-w-md"
        />

        {/* Controls */}
        <TimerControls
          status={status}
          onPause={pauseSession}
          onResume={resumeSession}
          onEnd={endSession}
        />
      </section>

      {/* Desktop AI panel as right sidebar (always visible when open) */}
      {isAiOpen && <AiPanel />}
    </div>
  )
}
