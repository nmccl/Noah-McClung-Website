import { LineTitle } from '@/components/lines/LineTitle'
import { useDocumentTitle } from '@/lib/title'

interface Update {
  version: string
  date: string
  title: string
  body: string
  bullets: string[]
}

/** Newest first. */
const updates: Update[] = [
  {
    version: '1.0',
    date: '10.30.2026',
    title: 'First release',
    body: 'Dynamic Stats is here. Live analytics from YouTube, App Store Connect, Hacker News and GitHub, right in your Dynamic Island.',
    bullets: [
      'YouTube: views, likes and comments, updated every 5 minutes from the moment you publish',
      'App Store Connect: downloads, proceeds, purchases and review status',
      'Hacker News: rank, points and comments on any post',
      'GitHub: stars, forks and release downloads',
      'Lock Screen Live Activity with sparkline',
      'StandBy, Apple Watch and Mac menu bar support',
    ],
  },
]

/** The changelog, laid out like the Privacy and Terms pages: one numbered row per version. */
export function DynamicStatsUpdates() {
  useDocumentTitle('Updates — Dynamic Stats')
  return (
    <div className="page">
      <div className="label">
        <span>Dynamic Stats</span>
        <span className="dim">Latest {updates[0].version}</span>
      </div>
      <LineTitle text="Updates" />
      <p className="lead mt-8 max-w-[40ch]">What changed, version by version.</p>
      <ol className="clauses sec">
        {updates.map((u) => (
          <li key={u.version}>
            <span className="dim">{u.version}</span>
            <h2>
              {u.title}.<span className="dim block font-normal">{u.date}</span>
            </h2>
            <div className="legal-body">
              <p>{u.body}</p>
              {u.bullets.length > 0 && (
                <ul>
                  {u.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
