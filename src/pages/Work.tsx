import { LineTitle } from '@/components/lines/LineTitle'
import { NavLink } from '@/components/layout/Masthead'
import { work } from '@/content/work'
import { useDocumentTitle } from '@/lib/title'

export function Work() {
  useDocumentTitle('Work — Noah McClung')

  return (
    <div className="page">
      <div className="label">
        <span>Work</span>
        <span className="dim">{work.length} projects</span>
      </div>
      <LineTitle text="Work" />
      <p className="lead mt-8 max-w-[34ch]">Software for Apple platforms and the web, built independently.</p>

      <ul className="rows sec">
        {work.map((p) => (
          <li key={p.slug}>
            <NavLink item={p.href ? { to: p.href, external: true } : { to: `/work/${p.slug}` }} className="row">
              <span className="dim small">{p.number}</span>
              <b>{p.title}</b>
              <span className="dim">
                {p.category}, {p.year}
              </span>
              <p className="dim">{p.tagline}</p>
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  )
}
