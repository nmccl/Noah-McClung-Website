import type { ReactNode } from 'react'

type Block =
  | { type: 'paragraph'; text: string }
  | { type: 'quote'; text: string }
  | { type: 'heading'; text: string }

function parseBlocks(source: string): Block[] {
  return source
    .trim()
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean)
    .map((block): Block => {
      if (block.startsWith('> ')) {
        return {
          type: 'quote',
          text: block
            .split('\n')
            .map((line) => line.replace(/^>\s?/, ''))
            .join(' ')
            .trim(),
        }
      }
      if (block.startsWith('## ')) return { type: 'heading', text: block.slice(3).trim() }
      return { type: 'paragraph', text: block.replace(/\n/g, ' ') }
    })
}

/** Parses `**bold**` and `*italic*` into React nodes. */
function parseInline(text: string): ReactNode[] {
  return text
    .split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g)
    .filter((p) => p !== '')
    .map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>
      if (part.startsWith('*') && part.endsWith('*')) return <em key={i}>{part.slice(1, -1)}</em>
      return part
    })
}

/** Renders the small markdown dialect used in src/content/writing.ts. Style comes from `.prose`. */
export function ArticleBody({ content, className }: { content: string; className?: string }) {
  return (
    <div className={className}>
      {parseBlocks(content).map((block, i) =>
        block.type === 'quote' ? (
          <blockquote key={i}>{parseInline(block.text)}</blockquote>
        ) : block.type === 'heading' ? (
          <h2 key={i}>{parseInline(block.text)}</h2>
        ) : (
          <p key={i}>{parseInline(block.text)}</p>
        ),
      )}
    </div>
  )
}
