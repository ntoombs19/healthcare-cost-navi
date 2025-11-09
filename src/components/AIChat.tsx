import { useState, useRef, useEffect } from 'react'
import { PaperPlaneRight, Sparkle } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Skeleton } from '@/components/ui/skeleton'
import { Badge } from '@/components/ui/badge'
import { MarkdownContent } from '@/components/MarkdownContent'
import type { ChatMessage } from '@/lib/types'

interface AIChatProps {
  messages: ChatMessage[]
  onSendMessage: (message: string) => Promise<void>
  isLoading?: boolean
}

export function AIChat({ messages, onSendMessage, isLoading }: AIChatProps) {
  const [input, setInput] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const message = input.trim()
    setInput('')
    await onSendMessage(message)
  }

  const quickQuestions = [
    "What's the cheapest MRI in my area?",
    "Compare knee surgery costs",
    "Explain negotiated rates",
    "What data sources do we have?"
  ]

  return (
    <div className="flex h-full flex-col gap-4">
      <ScrollArea className="flex-1">
        <div className="flex flex-col gap-4 pr-4">
          {messages.length === 0 && (
            <Card className="p-6 border-accent/20 bg-accent/5">
              <div className="flex items-start gap-3">
                <Sparkle size={24} className="text-accent shrink-0 mt-1" />
                <div className="flex flex-col gap-3">
                  <div>
                    <h3 className="font-semibold mb-1">AI Cost Assistant</h3>
                    <p className="text-sm text-muted-foreground">
                      Ask me anything about healthcare costs in your imported data.
                      I can help you compare prices, explain procedures, and find savings.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {quickQuestions.map((question) => (
                      <Button
                        key={question}
                        variant="secondary"
                        size="sm"
                        onClick={() => setInput(question)}
                        className="text-xs"
                      >
                        {question}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          )}

          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${
                message.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {message.role === 'user' ? (
                <Card className="max-w-[80%] p-4 bg-primary text-primary-foreground">
                  <p className="text-sm">{message.content}</p>
                </Card>
              ) : (
                <div className="max-w-[90%] flex flex-col gap-2">
                  <Card className="p-4">
                    <div className="flex items-start gap-2">
                      <Sparkle size={16} className="text-accent shrink-0 mt-1" weight="fill" />
                      <MarkdownContent content={message.content} />
                    </div>
                  </Card>
                  {message.citations && message.citations.length > 0 && (
                    <div className="flex flex-wrap gap-1 px-2">
                      {message.citations.map((citation, idx) => (
                        <Badge
                          key={idx}
                          variant="secondary"
                          className="text-xs"
                        >
                          {citation}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <Card className="max-w-[80%] p-4">
                <div className="flex items-start gap-2">
                  <Sparkle size={16} className="text-accent shrink-0 mt-1 animate-pulse" weight="fill" />
                  <div className="flex flex-col gap-2 flex-1">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                  </div>
                </div>
              </Card>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about healthcare costs..."
          disabled={isLoading}
          className="flex-1"
        />
        <Button
          type="submit"
          disabled={!input.trim() || isLoading}
          size="icon"
        >
          <PaperPlaneRight size={20} />
        </Button>
      </form>
    </div>
  )
}
