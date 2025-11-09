import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { ChatCircle, CircleNotch } from '@phosphor-icons/react'
import type { ChatMessage } from '@/lib/types'

interface ChatFlyoutProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  userMessage?: ChatMessage
  assistantMessage?: ChatMessage
  isLoading: boolean
}

export function ChatFlyout({
  open,
  onOpenChange,
  userMessage,
  assistantMessage,
  isLoading,
}: ChatFlyoutProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-lg">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <ChatCircle size={24} className="text-primary" />
            AI Explanation
          </SheetTitle>
        </SheetHeader>

        <div className="flex flex-col gap-4 overflow-y-auto pr-2 mt-4" style={{ height: 'calc(100vh - 120px)' }}>
          {userMessage && (
            <div className="flex flex-col gap-2">
              <div className="text-sm font-medium text-muted-foreground">
                Your Question:
              </div>
              <div className="rounded-lg bg-muted p-4">
                <p className="text-sm">{userMessage.content}</p>
              </div>
            </div>
          )}

          {isLoading ? (
            <div className="flex flex-col items-center justify-center gap-3 py-12">
              <CircleNotch size={32} className="text-primary animate-spin" />
              <p className="text-sm text-muted-foreground">Generating explanation...</p>
            </div>
          ) : assistantMessage ? (
            <div className="flex flex-col gap-2">
              <div className="text-sm font-medium text-accent">
                AI Financial Guidance:
              </div>
              <div className="rounded-lg bg-card border p-4">
                <p className="text-sm whitespace-pre-wrap leading-relaxed">{assistantMessage.content}</p>
                {assistantMessage.citations && assistantMessage.citations.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-4 pt-4 border-t">
                    {assistantMessage.citations.map((citation, idx) => (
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
          ) : null}
        </div>
      </SheetContent>
    </Sheet>
  )
}
