import { LineTitle } from '@/components/lines/LineTitle'
import { useDocumentTitle } from '@/lib/title'

interface ReleaseEntry {
  version: string
  date: string
  changes: { type: '+' | '~' | '−'; text: string }[]
}

const releases: ReleaseEntry[] = [
  {
    version: 'V1.0',
    date: '12.29.2026',
    changes: [
      { type: '+', text: 'Today: a daily pick printed as a café order ticket, with tear-off "Another" and a "Had It" stamp' },
      { type: '+', text: 'Layered cup cross-sections in six real vessels, drawn to scale' },
      { type: '+', text: 'The dial: edge-pull navigation with haptic detents' },
      { type: '+', text: 'A classic menu of 17 drinks, editable layer by layer' },
      { type: '+', text: 'Show Recipe: step-by-step guides with doses, ratios and temperatures' },
      { type: '+', text: 'Brew: guided recipes and a tick-ring timer' },
      { type: '+', text: 'Journal and Beans' },
      { type: '+', text: 'Caffeine total with your own daily limit, Light/Dark/System appearance' },
    ],
  },
]

const KIND = { '+': 'New', '~': 'Changed', '−': 'Removed' } as const

/** Each release printed as a café order ticket, like the one on the Coffee Suite page. */
export function CoffeeSuiteReleases() {
  useDocumentTitle('Releases — Coffee Suite')
  return (
    <div className="page">
      <div className="label">
        <span>Coffee Suite</span>
        <span className="dim">Latest {releases[0].version}</span>
      </div>
      <LineTitle text="Releases" />
      <p className="lead mt-8 max-w-[40ch]">What changed, version by version.</p>

      <ol className="sec grid gap-[clamp(48px,7vw,96px)]">
        {releases.map((r) => (
          <li key={r.version} className="split items-start">
            <h2 className="big">{r.version.replace(/^V/, '')}</h2>
            <div className="tk">
              <div className="dim">
                <span>Release {r.version}</span>
                <span>{r.date}</span>
              </div>
              <hr />
              {r.changes.map((c) => (
                <div key={c.text}>
                  <span>{c.text}</span>
                  <span className="dim flex-none" title={KIND[c.type]}>
                    {c.type}
                  </span>
                </div>
              ))}
              <hr />
              <div className="t">
                <span>Total</span>
                <span>Free</span>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
