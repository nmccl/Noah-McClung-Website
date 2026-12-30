import type { ReactNode } from 'react'
import { LineTitle } from '@/components/lines/LineTitle'
import { useDocumentTitle } from '@/lib/title'

/** A drawn title, a line of description, then the archive's rows (or a note that it is empty). */
export function ArchivePage<T>({
  title,
  description,
  items,
  renderItem,
  emptyMessage,
  externalCta,
}: {
  title: string
  description: string
  items: T[]
  renderItem: (item: T, index: number) => ReactNode
  emptyMessage: string
  externalCta?: { label: string; href: string }
}) {
  useDocumentTitle(`${title} — Noah McClung`)
  return (
    <div className="page">
      <div className="label">
        <span>{title}</span>
        <span className="dim">
          {items.length} {items.length === 1 ? 'entry' : 'entries'}
        </span>
      </div>
      <LineTitle text={title} />
      <div className="split mt-8">
        <p className="lead max-w-[36ch]">{description}</p>
        {externalCta && (
          <a className="btn on md:justify-self-end" href={externalCta.href} target="_blank" rel="noreferrer">
            {externalCta.label} <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
      {items.length === 0 ? (
        <p className="sec dim">{emptyMessage}</p>
      ) : (
        <ul className="rows sec">{items.map(renderItem)}</ul>
      )}
    </div>
  )
}
