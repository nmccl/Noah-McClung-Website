import { Link } from 'react-router-dom'
import { LineTitle } from '@/components/lines/LineTitle'
import { writing } from '@/content/writing'
import { formatDate, readingTime } from '@/lib/reading-time'
import { useDocumentTitle } from '@/lib/title'

export function Writing() {
  useDocumentTitle('Writing — Noah McClung')

  return (
    <div className="page">
      <div className="label">
        <span>Writing</span>
        <span className="dim">
          {writing.length} {writing.length === 1 ? 'entry' : 'entries'}
        </span>
      </div>
      <LineTitle text="Writing" />
      <p className="lead mt-8 max-w-[34ch]">Technical essays and lessons from the process.</p>

      {writing.length === 0 ? (
        <p className="sec dim">First entry pending.</p>
      ) : (
        <ul className="rows sec">
          {writing.map((a) => (
            <li key={a.slug}>
              <Link to={`/writing/${a.slug}`} className="row">
                <span className="dim small">{a.number}</span>
                <b>{a.title}</b>
                <span className="dim">
                  {formatDate(a.date)}, {readingTime(a.body)}
                </span>
                <p className="dim">{a.dek}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
