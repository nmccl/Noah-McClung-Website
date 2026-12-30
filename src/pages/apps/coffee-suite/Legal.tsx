import type { ReactNode } from 'react'
import { LineTitle } from '@/components/lines/LineTitle'
import { site } from '@/content/site'
import { useDocumentTitle } from '@/lib/title'

export type Clause = { num: string; heading: string; body: string | null }

/** Privacy and Terms: a drawn title, then numbered clauses. A clause with no body is the contact line. */
export function LegalPage({
  title,
  docTitle,
  updated,
  intro,
  clauses,
}: {
  title: string
  docTitle: string
  updated: string
  intro?: ReactNode
  clauses: Clause[]
}) {
  useDocumentTitle(`${docTitle} — Coffee Suite`)
  return (
    <div className="page">
      <div className="label">
        <span>Coffee Suite</span>
        <span className="dim">Last updated {updated}</span>
      </div>
      <LineTitle text={docTitle} rows={[title]} />
      {intro && <p className="lead mt-8 max-w-[40ch]">{intro}</p>}
      <ol className="clauses sec">
        {clauses.map((c) => (
          <li key={c.num}>
            <span className="dim">{c.num}</span>
            <h2>{c.heading}</h2>
            <p>
              {c.body ?? (
                <>
                  Questions: <a href={`mailto:${site.email}?subject=Coffee%20Suite`}>{site.email}</a>
                </>
              )}
            </p>
          </li>
        ))}
      </ol>
    </div>
  )
}
