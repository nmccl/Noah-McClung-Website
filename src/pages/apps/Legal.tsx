import type { ReactNode } from 'react'
import { LineTitle } from '@/components/lines/LineTitle'
import { site } from '@/content/site'
import { apps, type AppKey } from '@/content/apps'
import { useDocumentTitle } from '@/lib/title'

/** A clause with no body is the contact line. A body may be plain text or blocks (paragraphs, lists, tables). */
export type Clause = { num: string; heading: string; body: ReactNode | null }

/** Privacy and Terms for an app: a drawn title, then numbered clauses. */
export function LegalPage({
  app: key = 'coffeeSuite',
  title,
  docTitle,
  updated,
  intro,
  clauses,
}: {
  app?: AppKey
  title: string
  docTitle: string
  updated: string
  intro?: ReactNode
  clauses: Clause[]
}) {
  const app = apps[key]
  useDocumentTitle(`${docTitle} — ${app.name}`)
  const mail = `mailto:${site.email}?subject=${encodeURIComponent(app.subject)}`
  return (
    <div className="page">
      <div className="label">
        <span>{app.name}</span>
        <span className="dim">Last updated {updated}</span>
      </div>
      <LineTitle text={docTitle} rows={[title]} />
      {intro && <div className="lead legal-intro mt-8 max-w-[52ch]">{typeof intro === 'string' ? <p>{intro}</p> : intro}</div>}
      <ol className="clauses sec">
        {clauses.map((c) => (
          <li key={c.num}>
            <span className="dim">{c.num}</span>
            <h2>{c.heading}</h2>
            <div className="legal-body">
              {c.body === null ? (
                <p>
                  Questions: <a href={mail}>{site.email}</a>
                </p>
              ) : typeof c.body === 'string' ? (
                <p>{c.body}</p>
              ) : (
                c.body
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
