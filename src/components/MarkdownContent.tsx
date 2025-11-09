import { marked } from 'marked'
import { useEffect, useState } from 'react'

interface MarkdownContentProps {
  content: string
  className?: string
}

export function MarkdownContent({ content, className = '' }: MarkdownContentProps) {
  const [html, setHtml] = useState('')

  useEffect(() => {
    const parseMarkdown = async () => {
      marked.setOptions({
        breaks: true,
        gfm: true,
      })

      const parsed = await marked.parse(content)
      setHtml(parsed)
    }

    parseMarkdown()
  }, [content])

  return (
    <div
      className={`prose prose-sm max-w-none whitespace-pre-wrap prose-headings:font-semibold prose-headings:text-foreground prose-p:text-foreground prose-p:leading-relaxed prose-p:whitespace-pre-wrap prose-strong:text-foreground prose-strong:font-semibold prose-ul:text-foreground prose-li:text-foreground prose-ol:text-foreground prose-h1:text-base prose-h2:text-base prose-h3:text-sm prose-h1:mb-2 prose-h2:mb-2 prose-h3:mb-1 prose-p:mb-3 prose-ul:my-2 prose-ol:my-2 prose-li:my-0.5 ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
