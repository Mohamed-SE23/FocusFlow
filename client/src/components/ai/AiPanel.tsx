import { useUiStore } from '../../store/uiStore'
import { useAi } from '../../hooks/useAi'
import { Button } from '../ui/Button'
import { cn } from '../../lib/cn'
import { useState } from 'react'

/**
 * Slide-in AI Guidance Panel.
 * Desktop: fixed right sidebar
 * Mobile: anchored bottom sheet
 */
export function AiPanel() {
  const isOpen   = useUiStore((s) => s.isAiPanelOpen)
  const close    = useUiStore((s) => s.closeAiPanel)
  const { messages, isLoading, sendMessage } = useAi()
  const [input, setInput] = useState('')

  const handleSend = () => {
    if (!input.trim()) return
    sendMessage(input.trim())
    setInput('')
  }

  return (
    <>
      {/* Backdrop (mobile) */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-surface/60 backdrop-blur-sm md:hidden"
          onClick={close}
          aria-hidden
        />
      )}

      {/* Panel */}
      <aside
        id="ai-panel"
        className={cn(
          // Base
          'fixed z-50 flex flex-col glass-heavy transition-all duration-500 ease-premium',
          // Desktop — right sidebar
          'top-0 right-0 h-full w-80 xl:w-96',
          'rounded-l-2xl',
          // Mobile — bottom sheet
          'md:translate-x-0',
          isOpen ? 'translate-x-0' : 'translate-x-full'
        )}
        aria-label="AI Guidance Panel"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-outline-variant/10">
          <div>
            <h2 className="font-headline font-semibold text-on-surface">AI Guidance</h2>
            <p className="text-xs text-on-surface-variant mt-0.5">Powered by Gemini</p>
          </div>
          <button
            onClick={close}
            className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-high transition-colors duration-200"
            aria-label="Close AI panel"
          >
            ✕
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full gap-3 text-center">
              <span className="text-4xl">✦</span>
              <p className="text-sm text-on-surface-variant">
                Ask for guidance, tips, or a quick focus check-in.
              </p>
            </div>
          )}
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                'rounded-xl px-4 py-3 text-sm leading-relaxed max-w-[90%]',
                msg.role === 'user'
                  ? 'ml-auto bg-primary/10 text-primary'
                  : 'bg-surface-high text-on-surface'
              )}
            >
              {msg.content}
            </div>
          ))}
          {isLoading && (
            <div className="flex gap-1.5 px-4 py-3">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="w-2 h-2 rounded-full bg-primary animate-pulse"
                  style={{ animationDelay: `${i * 150}ms` }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Input */}
        <div className="px-6 py-4 border-t border-outline-variant/10 flex gap-3">
          <input
            className="input-base flex-1 text-sm"
            placeholder="Ask AI for help…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
          <Button size="sm" onClick={handleSend} disabled={!input.trim() || isLoading}>
            ↑
          </Button>
        </div>
      </aside>
    </>
  )
}
