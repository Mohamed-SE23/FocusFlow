import { useState, useCallback } from 'react'
import type { AiMessage } from '../types/ai'

/**
 * Stub hook for AI guidance requests.
 * Replace the `sendMessage` body with a real API call when the backend is ready.
 */
export function useAi() {
  const [messages, setMessages] = useState<AiMessage[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const sendMessage = useCallback(async (content: string) => {
    const userMsg: AiMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content,
      timestamp: new Date().toISOString(),
    }
    setMessages((prev) => [...prev, userMsg])
    setIsLoading(true)

    // TODO: replace with real AI API call
    await new Promise((r) => setTimeout(r, 800))

    const aiMsg: AiMessage = {
      id: crypto.randomUUID(),
      role: 'assistant',
      content: '✨ Stay focused! Break your task into small, concrete steps and tackle one at a time.',
      timestamp: new Date().toISOString(),
    }
    setMessages((prev) => [...prev, aiMsg])
    setIsLoading(false)
  }, [])

  const clearMessages = useCallback(() => setMessages([]), [])

  return { messages, isLoading, sendMessage, clearMessages }
}
