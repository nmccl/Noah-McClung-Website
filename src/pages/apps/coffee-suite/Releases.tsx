import { CoffeeLayout } from './Layout'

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

function TicketCard({ release }: { release: ReleaseEntry }) {
  return (
    <div style={{ maxWidth: 480 }}>
      {/* Printer slot */}
      <div
        style={{ height: 20, background: 'var(--ink)', borderRadius: 2, marginBottom: 0 }}
        aria-hidden="true"
      />
      {/* Ticket */}
      <div
        style={{
          background: 'var(--raised)',
          padding: '20px 24px 0',
          position: 'relative',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: 12,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 11,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--mute)',
          }}
        >
          <span>{release.version}</span>
          <span>{release.date}</span>
        </div>

        {/* Dashed rule */}
        <div style={{ borderTop: '1px dashed var(--mute)', marginBottom: 12 }} />

        {/* Change list */}
        <div style={{ marginBottom: 12 }}>
          {release.changes.map((c, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                gap: 12,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 12,
                lineHeight: 1.8,
                color: 'var(--ink)',
              }}
            >
              <span style={{ minWidth: 14, color: 'var(--mute)', flexShrink: 0 }}>
                {c.type}
              </span>
              <span>{c.text}</span>
            </div>
          ))}
        </div>

        {/* Zigzag tear */}
        <div
          aria-hidden="true"
          style={{
            height: 10,
            backgroundImage: `
              linear-gradient(135deg, var(--raised) 33%, transparent 33%),
              linear-gradient(225deg, var(--raised) 33%, transparent 33%)
            `,
            backgroundSize: '20px 10px',
            backgroundRepeat: 'repeat-x',
            backgroundPosition: '0 0, 10px 0',
          }}
        />
      </div>
    </div>
  )
}

export function CoffeeSuiteReleases() {
  return (
    <CoffeeLayout title="Release Logs — Coffee Suite">
      <div
        style={{ maxWidth: 1200, margin: '0 auto', padding: '4rem 24px' }}
      >
        <div className="mb-10">
          <div className="h-0.5 mb-4" style={{ background: 'var(--ink)' }} />
          <div className="flex flex-col gap-1 mb-8">
            <h1
              className="font-sans font-semibold tracking-tight"
              style={{
                fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                lineHeight: 0.96,
                color: 'var(--ink)',
                letterSpacing: '-0.025em',
              }}
            >
              Release Logs
            </h1>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--mute)',
              }}
            >
              Coffee Suite&nbsp;&nbsp;&nbsp;Version History
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-16">
          {releases.map((r) => (
            <TicketCard key={r.version} release={r} />
          ))}
        </div>
      </div>
    </CoffeeLayout>
  )
}
