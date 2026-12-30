import { Link, Navigate, useParams } from 'react-router-dom'
import { writing } from '@/content/writing'
import { site } from '@/content/site'
import { ArticleBody } from '@/lib/markdown'
import { formatDate, readingTime } from '@/lib/reading-time'
import { useDocumentTitle } from '@/lib/title'

export function WritingArticle() {
  const { slug } = useParams()
  const index = writing.findIndex((entry) => entry.slug === slug)
  const article = writing[index]
  useDocumentTitle(article ? `${article.title} — Noah McClung` : 'Writing — Noah McClung')

  if (!article) return <Navigate to="/writing" replace />
  const older = writing[index + 1]

  return (
    <article className="page">
      <div className="label">
        <Link to="/writing" className="no-underline hover:font-bold">
          {article.number} — Writing
        </Link>
        <span className="dim">{readingTime(article.body)}</span>
      </div>

      <h1 className="big max-w-[16ch] text-[clamp(40px,6.4vw,120px)]">{article.title}</h1>

      <div className="split mt-8 items-start">
        <p className="lead max-w-[36ch]">{article.dek}</p>
        <p className="dim small md:justify-self-end md:text-right">
          {site.name}
          <br />
          {formatDate(article.date, 'long')}
        </p>
      </div>

      <div className="sec grid gap-[var(--g)] md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <div aria-hidden="true" className="hidden md:block" />
        <ArticleBody content={article.body} className="prose" />
      </div>

      <nav aria-label="More writing" className="sec">
        <ul className="rows">
          <li>
            {older ? (
              <Link to={`/writing/${older.slug}`} className="row">
                <span className="dim small">Next</span>
                <b>{older.title}</b>
                <span className="dim">{formatDate(older.date)}</span>
              </Link>
            ) : (
              <Link to="/writing" className="row">
                <span className="dim small">←</span>
                <b>All writing</b>
                <span className="dim">
                  {writing.length} {writing.length === 1 ? 'entry' : 'entries'}
                </span>
              </Link>
            )}
          </li>
        </ul>
      </nav>
    </article>
  )
}
