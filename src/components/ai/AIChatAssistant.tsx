import { Button } from '@/components/common/Button'
import { executeGeminiGenerate } from '@/services/gemini.service'
import type { GeminiContent } from '@/types/gemini.types'
import { mergeClassNames } from '@/utils/classNames'
import { useMutation } from '@tanstack/react-query'
import { useEffect, useRef, useState } from 'react'
import { FiMessageCircle, FiSend, FiX } from 'react-icons/fi'

interface ChatMessage {
  readonly id: string
  readonly role: 'user' | 'assistant'
  readonly text: string
}

const SUGGESTED_PROMPTS: string[] = [
  "Summarize today's system activity",
  'Which organization has highest usage?',
  'Any suspicious activity?',
]

export function AIChatAssistant(): React.ReactElement {
  const [isOpen, setIsOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Hi — I can answer questions about this mock monitoring dataset. Ask anything, or try a suggested prompt.',
    },
  ])
  const endRef = useRef<HTMLDivElement | null>(null)
  const messageIdRef = useRef(0)

  const mutation = useMutation({
    mutationFn: async (history: GeminiContent[]): Promise<string> => {
      return executeGeminiGenerate({
        contents: history,
        generationConfig: { temperature: 0.4, maxOutputTokens: 700 },
      })
    },
  })

  useEffect(() => {
    if (!isOpen) {
      return
    }
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isOpen, mutation.isPending])

  async function sendText(text: string): Promise<void> {
    const trimmed = text.trim()
    if (trimmed.length === 0 || mutation.isPending) {
      return
    }
    messageIdRef.current += 1
    const userMessage: ChatMessage = {
      id: `u_${messageIdRef.current}`,
      role: 'user',
      text: trimmed,
    }
    const combined = [...messages, userMessage]
    setMessages(combined)
    setDraft('')
    const nextHistory: GeminiContent[] = combined
      .filter((message) => message.id !== 'welcome')
      .map((message) => ({
        role: message.role === 'user' ? 'user' : 'model',
        parts: [{ text: message.text }],
      }))
    try {
      const answer = await mutation.mutateAsync(nextHistory)
      messageIdRef.current += 1
      setMessages((previous) => [
        ...previous,
        { id: `a_${messageIdRef.current}`, role: 'assistant', text: answer },
      ])
    } catch {
      messageIdRef.current += 1
      setMessages((previous) => [
        ...previous,
        {
          id: `a_${messageIdRef.current}`,
          role: 'assistant',
          text: 'Sorry — I could not reach the model. Check your Gemini configuration and try again.',
        },
      ])
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3">
      {isOpen ? (
        <div className="flex w-[min(92vw,380px)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-400/30">
          <div className="flex items-center justify-between border-b border-slate-100 bg-slate-950 px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <FiMessageCircle aria-hidden />
              <div>
                <p className="text-sm font-semibold">Assistant</p>
                <p className="text-[11px] text-slate-300">Powered by Gemini</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="inline-flex size-9 items-center justify-center rounded-lg bg-white/10 ring-1 ring-white/10 hover:bg-white/15"
              aria-label="Close assistant"
            >
              <FiX aria-hidden />
            </button>
          </div>

          <div className="max-h-[46vh] space-y-3 overflow-y-auto px-4 py-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={mergeClassNames(
                  'max-w-[92%] rounded-2xl px-3 py-2 text-sm leading-relaxed',
                  message.role === 'user'
                    ? 'ml-auto bg-indigo-600 text-white'
                    : 'mr-auto border border-slate-200 bg-slate-50 text-slate-800',
                )}
              >
                {message.text}
              </div>
            ))}
            {mutation.isPending ? (
              <div className="mr-auto flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600">
                <span className="inline-block size-3 animate-spin rounded-full border-2 border-slate-300 border-t-indigo-600" />
                Thinking…
              </div>
            ) : null}
            <div ref={endRef} />
          </div>

          <div className="border-t border-slate-100 bg-slate-50 px-3 py-3">
            <div className="flex flex-wrap gap-2 pb-3">
              {SUGGESTED_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => void sendText(prompt)}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
                >
                  {prompt}
                </button>
              ))}
            </div>
            <div className="flex items-end gap-2">
              <textarea
                className="min-h-[44px] flex-1 resize-none rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-indigo-200"
                placeholder="Ask a question…"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' && !event.shiftKey) {
                    event.preventDefault()
                    void sendText(draft)
                  }
                }}
              />
              <Button
                type="button"
                variant="primary"
                className="shrink-0"
                aria-label="Send message"
                isLoading={mutation.isPending}
                onClick={() => void sendText(draft)}
                leftIcon={<FiSend aria-hidden />}
              />
            </div>
          </div>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 ring-1 ring-indigo-500/30 hover:bg-indigo-700"
      >
        <FiMessageCircle className="text-lg" aria-hidden />
        Ask AI
      </button>
    </div>
  )
}
