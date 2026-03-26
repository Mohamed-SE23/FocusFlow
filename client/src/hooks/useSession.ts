import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSessionStore } from '../store/sessionStore'
import type { Task } from '../types/session'
import { DEFAULT_SESSION_DURATION } from '../lib/constants'

/**
 * Convenience hook that wraps session store actions with navigation.
 */
export function useSession() {
  const navigate = useNavigate()

  const status             = useSessionStore((s) => s.status)
  const taskName           = useSessionStore((s) => s.taskName)
  const tasks              = useSessionStore((s) => s.tasks)
  const completedPomodoros = useSessionStore((s) => s.completedPomodoros)

  const _startSession  = useSessionStore((s) => s.startSession)
  const pauseSession   = useSessionStore((s) => s.pauseSession)
  const resumeSession  = useSessionStore((s) => s.resumeSession)
  const _endSession    = useSessionStore((s) => s.endSession)
  const resetSession   = useSessionStore((s) => s.resetSession)
  const toggleTask     = useSessionStore((s) => s.toggleTask)

  const startSession = useCallback(
    (name: string, durationSeconds = DEFAULT_SESSION_DURATION, tasks: Task[] = []) => {
      _startSession(name, durationSeconds, tasks)
      navigate('/session')
    },
    [_startSession, navigate]
  )

  const endSession = useCallback(() => {
    _endSession()
    navigate('/summary')
  }, [_endSession, navigate])

  const newSession = useCallback(() => {
    resetSession()
    navigate('/')
  }, [resetSession, navigate])

  return {
    status,
    taskName,
    tasks,
    completedPomodoros,
    startSession,
    pauseSession,
    resumeSession,
    endSession,
    newSession,
    toggleTask,
  }
}
