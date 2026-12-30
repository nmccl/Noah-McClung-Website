import { CoffeeLayout } from './Layout'

const sections = [
  {
    num: '01',
    heading: 'The app.',
    body: "Coffee Suite is provided free, as is, by Noah McClung. Your use of it is also governed by Apple's Standard Licensed Application End User License Agreement.",
  },
  {
    num: '02',
    heading: 'Estimates, not advice.',
    body: "Calories, caffeine and recipe details are estimates based on USDA FoodData Central and common café recipes. They aren't medical, dietary or health advice. Talk to a professional about caffeine limits that are right for you.",
  },
  {
    num: '03',
    heading: 'Your content.',
    body: 'What you enter stays on your device and belongs to you.',
  },
  {
    num: '04',
    heading: 'Brewing safely.',
    body: "Brewing involves hot water, steam and pressure. Follow your equipment's instructions.",
  },
  {
    num: '05',
    heading: 'Liability.',
    body: "To the extent permitted by law, Coffee Suite is provided without warranties, and Noah McClung isn't liable for damages arising from its use.",
  },
  {
    num: '06',
    heading: 'Changes.',
    body: 'These terms may be updated. The current version and date will always be posted here.',
  },
  {
    num: '07',
    heading: 'Contact.',
    body: null,
  },
]

export function CoffeeSuiteTerms() {
  return (
    <CoffeeLayout title="Terms of Use — Coffee Suite">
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
            Terms of Use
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
