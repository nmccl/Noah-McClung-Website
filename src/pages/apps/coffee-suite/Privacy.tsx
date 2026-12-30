import { CoffeeLayout } from './Layout'

const sections = [
  {
    num: '01',
    heading: 'What we collect.',
    body: 'Nothing. Coffee Suite does not collect, store, or transmit any personal data. There are no accounts, no analytics, no advertising, and no tracking.',
  },
  {
    num: '02',
    heading: 'What stays on your device.',
    body: "The drinks, logs, café visits, bean notes and settings you create are stored only on your iPhone using Apple's on-device storage. We can't see them.",
  },
  {
    num: '03',
    heading: 'Third parties.',
    body: "Coffee Suite doesn't include third-party SDKs and doesn't share data with anyone.",
  },
  {
    num: '04',
    heading: 'Deleting your data.',
    body: 'Deleting the app removes everything it stored.',
  },
  {
    num: '05',
    heading: 'Children.',
    body: "Coffee Suite doesn't collect data from anyone, including children.",
  },
  {
    num: '06',
    heading: 'Changes.',
    body: 'If this policy changes, the new version will be posted here with a new date.',
  },
  {
    num: '07',
    heading: 'Contact.',
    body: null,
  },
]

export function CoffeeSuitePrivacy() {
  return (
    <CoffeeLayout title="Privacy Policy — Coffee Suite">
      <div
        style={{ maxWidth: 1200, margin: '0 auto', padding: '4rem 24px' }}
      >
        <div className="mb-12">
          <div className="h-0.5 mb-4" style={{ background: 'var(--ink)' }} />
          <h1
            className="font-sans font-semibold tracking-tight mb-2"
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              lineHeight: 0.96,
              color: 'var(--ink)',
              letterSpacing: '-0.025em',
            }}
          >
            Privacy Policy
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
            Last Updated&nbsp;&nbsp;&nbsp;12.29.2026
          </span>
        </div>

        <div style={{ maxWidth: 680 }}>
          <p
            className="mb-10"
            style={{
              fontFamily: "'Archivo Variable', 'Archivo', sans-serif",
              fontSize: 17,
              lineHeight: 1.6,
              color: 'var(--ink)',
            }}
          >
            Coffee Suite is made by Noah McClung. This policy covers the Coffee
            Suite iPhone app.
          </p>

          {sections.map((s) => (
            <div key={s.num}>
              <div
                style={{ height: 1, background: 'var(--line)', margin: '20px 0' }}
              />
              <div className="flex gap-5 items-baseline mb-2">
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 11,
                    letterSpacing: '0.1em',
                    color: 'var(--mute)',
                    flexShrink: 0,
                  }}
                >
                  {s.num}
                </span>
                <h2
                  style={{
                    fontFamily: "'Archivo Variable', 'Archivo', sans-serif",
                    fontSize: 17,
                    fontWeight: 600,
                    color: 'var(--ink)',
                    margin: 0,
                  }}
                >
                  {s.heading}
                </h2>
              </div>
              {s.body ? (
                <p
                  className="pl-10"
                  style={{
                    fontFamily: "'Archivo Variable', 'Archivo', sans-serif",
                    fontSize: 17,
                    lineHeight: 1.6,
                    color: 'var(--ink)',
                    opacity: 0.75,
                  }}
                >
                  {s.body}
                </p>
              ) : (
                <p
                  className="pl-10"
                  style={{
                    fontFamily: "'Archivo Variable', 'Archivo', sans-serif",
                    fontSize: 17,
                    lineHeight: 1.6,
                    color: 'var(--ink)',
                    opacity: 0.75,
                  }}
                >
                  Questions:{' '}
                  <a
                    href="/contact"
                    style={{ color: 'var(--ink)', textDecoration: 'underline' }}
                  >
                    noahmcclung.com/contact
                  </a>
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </CoffeeLayout>
  )
}
