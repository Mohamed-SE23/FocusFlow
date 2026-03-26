import { useSessionStore } from '../../store/sessionStore'
import { cn } from '../../lib/cn'
import type { Task } from '../../types/session'

interface SessionCardProps {
  taskName: string
  tasks: Task[]
  className?: string
}

/**
 * Displays the active session's task name and checklist.
 */
export function SessionCard({ taskName, tasks, className }: SessionCardProps) {
  const toggleTask = useSessionStore((s) => s.toggleTask)
  const completedCount = tasks.filter((t) => t.done).length

  return (
    <div className={cn('bg-surface-container rounded-2xl p-6 space-y-4', className)}>
      {/* Task title */}
      <div>
        <p className="text-xs font-label tracking-widest uppercase text-on-surface-variant mb-1">
          Current Task
        </p>
        <h3 className="font-headline font-semibold text-lg text-on-surface">{taskName || 'No task defined'}</h3>
      </div>

      {/* Progress bar */}
      {tasks.length > 0 && (
        <>
          <div className="h-1 bg-surface-high rounded-pill overflow-hidden">
            <div
              className="h-full rounded-pill bg-primary transition-all duration-500 ease-premium"
              style={{ width: `${(completedCount / tasks.length) * 100}%` }}
            />
          </div>
          <p className="text-xs text-on-surface-variant">
            {completedCount} / {tasks.length} done
          </p>

          {/* Task list */}
          <ul className="space-y-2">
            {tasks.map((task) => (
              <li key={task.id}>
                <button
                  onClick={() => toggleTask(task.id)}
                  className={cn(
                    'flex items-center gap-3 w-full text-left rounded-xl px-3 py-2.5',
                    'transition-all duration-200 ease-premium hover:bg-surface-high group',
                    task.done && 'opacity-60'
                  )}
                >
                  {/* Checkbox */}
                  <span className={cn(
                    'w-5 h-5 rounded-md border flex-shrink-0 flex items-center justify-center text-xs transition-all duration-200',
                    task.done
                      ? 'bg-primary border-primary text-on-primary'
                      : 'border-outline-variant/50 group-hover:border-primary/40'
                  )}>
                    {task.done && '✓'}
                  </span>
                  <span className={cn('text-sm text-on-surface', task.done && 'line-through text-on-surface-variant')}>
                    {task.label}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
