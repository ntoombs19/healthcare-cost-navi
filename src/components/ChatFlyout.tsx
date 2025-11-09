import { useState, useEffect, useRef } from 'react'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { ChatCircle, CircleNotch, PaperPlaneRight } from '@phosphor-icons/react'
import { MarkdownContent } from '@/components/MarkdownContent'
import type { ChatMessage } from '@/lib/types'

interface ChatFlyoutProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  messages: ChatMessage[]
  onSendMessage: (content: string) => Promise<void>
  isLoading: boolean
}

export function ChatFlyout({
  open,
  onOpenChange,
  messages,
  onSendMessage,
  isLoading,
}: ChatFlyoutProps) {
  const [input, setInput] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const messageContent = input.trim()
    setInput('')
    await onSendMessage(messageContent)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-lg flex flex-col p-0 h-full">
        <SheetHeader className="p-6 pb-4 border-b shrink-0">
          <SheetTitle className="flex items-center gap-2">
            <ChatCircle size={24} className="text-primary" />
            AI Healthcare Assistant
          </SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-6" ref={scrollRef}>
          <div className="flex flex-col gap-4 py-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex flex-col gap-2 ${
                  message.role === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div className="text-xs font-medium text-muted-foreground">
                  {message.role === 'user' ? 'You' : 'AI Assistant'}
                </div>
                <div
                  className={`rounded-lg p-4 max-w-[85%] break-words overflow-hidden ${
                    message.role === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-card border'
                  }`}
                >
                  {message.role === 'user' ? (
                    <p className="text-sm whitespace-pre-wrap leading-relaxed break-words">
                      {message.content}
                    </p>
                  ) : (
                    <div className="overflow-auto max-h-[60vh]">
                      <MarkdownContent content={message.content} className="text-sm" />
                    </div>
                  )}
                  {message.citations && message.citations.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-3 pt-3 border-t border-border/50">
                      {message.citations.map((citation, idx) => (
                        <span
                          key={idx}
                          className="text-xs px-2 py-1 rounded-md bg-secondary text-secondary-foreground"
                        >
                          {citation}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex flex-col gap-2 items-start">
                <div className="text-xs font-medium text-muted-foreground">
                  AI Assistant
                </div>
                <div className="flex items-center gap-2 rounded-lg bg-card border p-4">
                  <CircleNotch size={16} className="text-primary animate-spin" />
                  <p className="text-sm text-muted-foreground">Thinking...</p>
                </div>
              </div>
            )}

            {messages.length === 0 && !isLoading && (
              <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
                <ChatCircle size={48} className="text-muted-foreground" />
                <div>
                  <h3 className="text-sm font-semibold mb-2">Ask me anything!</h3>
                  <p className="text-xs text-muted-foreground max-w-xs">
                    I can help explain healthcare costs, insurance coverage, what to expect at
                    appointments, and more.
                  </p>
                </div>
                <div className="flex flex-col gap-2 w-full max-w-xs text-left">
                  <button
                    onClick={() => setInput('What should I expect at this appointment?')}
                    className="text-xs text-left p-3 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
                  >
                    What should I expect at this appointment?
                  </button>
                  <button
                    onClick={() => setInput('Does my insurance cover this service?')}
                    className="text-xs text-left p-3 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
                  >
                    Does my insurance cover this service?
                  </button>
                  <button
                    onClick={() =>
                      setInput('What is the difference between in-network and out-of-network providers?')
                    }
                    className="text-xs text-left p-3 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
                  >
                    What is the difference between in-network and out-of-network?
                  </button>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>

        <div className="p-4 border-t bg-background shrink-0">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <Textarea
              id="chat-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about costs, insurance, appointments..."
              className="resize-none min-h-[60px] max-h-[120px]"
              disabled={isLoading}
            />
            <Button
              type="submit"
              size="icon"
              disabled={!input.trim() || isLoading}
              className="h-[60px] w-[60px] shrink-0"
            >
              <PaperPlaneRight size={20} />
            </Button>
          </form>
        </div>
      </SheetContent>
    </Sheet>
  )
}
