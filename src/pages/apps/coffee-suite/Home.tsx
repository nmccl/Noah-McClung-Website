import { useRef, useState } from 'react'
import { CoffeeLayout } from './Layout'
import { CupRenderer } from './CupRenderer'
import { drinks } from './drinks'
import type { DrinkData } from './types'

const APP_STORE_URL = 'https://apps.apple.com/app/id_COFFEE_SUITE_APP_ID'

// ── Helpers ──────────────────────────────────────────────────────────────────

function today() {
  const d = new Date()
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  const yyyy = d.getFullYear()
  return `${mm}.${dd}.${yyyy}`
}

const MONO: React.CSSProperties = {
  fontFamily: "'JetBrains Mono', monospace",
  fontSize: 13,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  color: '#666',
}

function csSubtext(text: string, style?: React.CSSProperties) {
  return <span style={{ ...MONO, ...style }}>{text}</span>
}

function SectionRule({ index, label, heading }: { index: string; label: string; heading?: string }) {
  return (
    <div style={{ marginBottom: heading ? 40 : 64 }}>
      <div style={{ height: 2, background: 'var(--ink)', marginBottom: 20 }} />
      <span style={MONO}>{index} / {label}</span>
      {heading && (
        <h2 style={{ fontSize: 40, lineHeight: 1.1, color: 'var(--ink)', letterSpacing: '-0.02em', fontWeight: 600, marginTop: 16, marginBottom: 0 }}>
          {heading}
        </h2>
      )}
    </div>
  )
}

function Screenshot({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={className}
      style={{ borderRadius: 22, border: '2px solid var(--ink)', display: 'block', maxWidth: '100%', height: 'auto' }}
    />
  )
}

function DownloadButton() {
  return (
    <a
      href={APP_STORE_URL}
      target="_blank"
      rel="noreferrer"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        padding: '12px 20px',
        border: '2px solid var(--ink)',
        background: 'var(--ink)',
        color: 'var(--paper)',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 11,
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        cursor: 'pointer',
        textDecoration: 'none',
      }}
    >
      <svg viewBox="0 0 14 14" fill="currentColor" width={14} height={14} aria-hidden="true">
        <path d="M7.17 1.56C7.56.9 8.3.5 9.07.5c.07.76-.23 1.5-.67 2.04-.43.52-1.12.93-1.83.88-.08-.73.2-1.45.6-1.86zM9.6 3.07c.86 0 1.73.46 2.3 1.26-.07.04-1.37.8-1.35 2.37.02 1.88 1.65 2.5 1.67 2.52-.02.05-.26.9-.87 1.78-.52.76-1.07 1.52-1.93 1.53-.83.02-1.1-.49-2.05-.49-.95 0-1.26.48-2.05.5-.83.02-1.44-.82-1.97-1.57C2.2 8.9 1.5 6.74 2.3 5.3c.4-.7 1.1-1.14 1.88-1.15.8-.01 1.55.54 2.04.54.49 0 1.4-.67 2.35-.62.4.02.76.11 1.03.26z" />
      </svg>
      Download on the App Store
    </a>
  )
}

function OutlineButton({ onClick, children }: { onClick?: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        padding: '10px 18px',
        border: '2px solid var(--ink)',
        background: 'transparent',
        color: 'var(--ink)',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 11,
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        cursor: 'pointer',
      }}
    >
      {children}
    </button>
  )
}

// Phone pair: 260px each on desktop, horizontal snap-scroll at 240px on mobile
function PhonePair({ srcs, alts }: { srcs: [string, string]; alts: [string, string] }) {
  return (
    <>
      <div
        className="md:hidden overflow-x-auto pb-2"
        style={{ display: 'flex', gap: 16, scrollSnapType: 'x mandatory' }}
      >
        {srcs.map((src, i) => (
          <div key={src} style={{ width: 240, flexShrink: 0, scrollSnapAlign: 'start' }}>
            <Screenshot src={src} alt={alts[i]} />
          </div>
        ))}
      </div>
      <div className="hidden md:flex items-start" style={{ gap: 24 }}>
        {srcs.map((src, i) => (
          <div key={src} style={{ maxWidth: 260 }}>
            <Screenshot src={src} alt={alts[i]} />
          </div>
        ))}
      </div>
    </>
  )
}

// ── Order ticket ──────────────────────────────────────────────────────────────

type TicketState = 'idle' | 'tearing' | 'printing'

function OrderTicket({ drink, orderNum, onAnother }: {
  drink: DrinkData
  orderNum: number
  onAnother: () => void
}) {
  const [status, setStatus] = useState<TicketState>('idle')

  const handleAnother = () => {
    if (status !== 'idle') return
    setStatus('tearing')
    setTimeout(() => {
      onAnother()
      setStatus('printing')
      setTimeout(() => setStatus('idle'), 700)
    }, 500)
  }

  return (
    <div className="flex flex-col items-start">
      {/* Printer slot */}
      <div
        style={{ height: 24, background: 'var(--ink)', maxWidth: 400, width: '100%', borderRadius: 2 }}
        aria-hidden="true"
      />

      {/* Ticket */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: 400,
          background: 'var(--raised)',
          padding: '20px 20px 0',
          boxSizing: 'border-box',
          animation:
            status === 'tearing'
              ? 'cs-tear 0.5s ease-in forwards'
              : status === 'printing'
                ? 'cs-print 0.5s cubic-bezier(0.16,1,0.3,1) forwards'
                : 'none',
        }}
        aria-live="polite"
        aria-atomic="true"
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 20 }}>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--mute)' }}>
            Order {String(orderNum).padStart(3, '0')}-1
          </span>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--mute)' }}>
            {today()}
          </span>
        </div>

        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 17, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--ink)', marginBottom: 14 }}>
          {drink.name}
        </div>

        <div style={{ marginBottom: 14 }}>
          {drink.ticket.map(([qty, name], i) => (
            <div key={i} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 14, color: 'var(--ink)', display: 'flex', gap: 12, lineHeight: 1.9 }}>
              {/* minWidth: 60 fits "3.5oz" (5 chars × ~11px at 14px mono) */}
              <span style={{ minWidth: 60, color: 'var(--mute)', flexShrink: 0 }}>{qty}</span>
              <span>{name}</span>
            </div>
          ))}
        </div>

        <div style={{ borderTop: '1px dashed var(--mute)', margin: '12px 0' }} />

        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--mute)', marginBottom: 14, display: 'flex', justifyContent: 'space-between' }}>
          <span>Total</span>
          <span>≈ {drink.calories} kcal · {drink.caffeine} mg</span>
        </div>

        <div
          aria-hidden="true"
          style={{
            height: 10,
            backgroundImage: `linear-gradient(135deg, var(--raised) 33%, transparent 33%), linear-gradient(225deg, var(--raised) 33%, transparent 33%)`,
            backgroundSize: '20px 10px',
            backgroundRepeat: 'repeat-x',
            backgroundPosition: '0 0, 10px 0',
          }}
        />
      </div>

      <div style={{ marginTop: 16 }}>
        <OutlineButton onClick={handleAnother}>Another →</OutlineButton>
      </div>
    </div>
  )
}

// ── Main page ─────────────────────────────────────────────────────────────────

const cappuccinoDefault = drinks.find((d) => d.name === 'Cappuccino') ?? drinks[0]

export function CoffeeSuiteHome() {
  const [drinkIdx, setDrinkIdx] = useState(() => Math.floor(Math.random() * drinks.length))
  const [orderNum, setOrderNum] = useState(363)
  const [menuHoverDrink, setMenuHoverDrink] = useState<DrinkData>(cappuccinoDefault)
  const section01Ref = useRef<HTMLDivElement>(null)

  const handleAnother = () => {
    const next = (drinkIdx + 1) % drinks.length
    setDrinkIdx(next)
    setOrderNum((n) => n + 1)
  }

  const scrollToSection = () => section01Ref.current?.scrollIntoView({ behavior: 'smooth' })

  const drink = drinks[drinkIdx]

  return (
    <CoffeeLayout title="Coffee Suite: coffee, the way it was meant to be made">
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '5.5rem 24px 0' }}>

        {/* ── Hero ──────────────────────────────────────────────── */}
        <section style={{ marginBottom: 128 }}>
          <div className="grid grid-cols-12 gap-6 items-start">

            {/* Text: cols 1–5 */}
            <div className="col-span-12 md:col-span-5 flex flex-col gap-6 py-6 md:py-12">
              <picture>
                <source srcSet="/apps/coffee-suite/assets/icon/icon-dark-1024.png" media="(prefers-color-scheme: dark)" />
                <img src="/apps/coffee-suite/assets/icon/icon-light-1024.png" alt="Coffee Suite app icon"
                  width={100} height={100} style={{ borderRadius: '22.37%' }} />
              </picture>

              <h1 style={{ fontSize: 56, lineHeight: 1.05, color: 'var(--ink)', letterSpacing: '-0.02em', fontWeight: 600, margin: 0 }}>
                Coffee, the way it was meant to be made.
              </h1>

              <p style={{ fontFamily: "'Archivo Variable', 'Archivo', sans-serif", fontSize: 18, lineHeight: 1.55, color: 'var(--ink)', opacity: 0.65, maxWidth: '42ch', margin: 0 }}>
                A minimalist companion that picks your drink, shows you exactly what's in the cup, and walks you through making it.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <DownloadButton />
                <OutlineButton onClick={scrollToSection}>See how it works ↓</OutlineButton>
              </div>
            </div>

            {/* Visual: today screenshot, cols 7–12 */}
            <div className="col-span-12 md:col-span-6 md:col-start-7 flex items-start py-6 md:py-12">
              <div style={{ maxWidth: 300 }}>
                <Screenshot
                  src="/apps/coffee-suite/assets/screenshots/01-today-web.png"
                  alt="Today screen showing a cup cross-section and café order ticket"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── 01 / TODAY ────────────────────────────────────────── */}
        <section ref={section01Ref} style={{ marginBottom: 128 }}>
          <SectionRule index="01" label="Today" heading="A drink, printed every morning." />
          <div className="grid grid-cols-12 gap-6">

            {/* Right col: 400px unit with cup + ticket. Left cols 1-5 are intentional white space. */}
            <div className="col-span-12 md:col-span-6 md:col-start-7">
              <div style={{ maxWidth: 400 }}>
                <CupRenderer drink={drink} className="w-full" duration={500} />
                <OrderTicket drink={drink} orderNum={orderNum} onAnother={handleAnother} />
              </div>
            </div>
          </div>
        </section>

        {/* ── 02 / THE DIAL ─────────────────────────────────────── */}
        <section style={{ marginBottom: 128 }}>
          <SectionRule index="02" label="The Dial" heading="Pull. Turn. Click." />
          <div className="grid grid-cols-12 gap-6 items-start">

            {/* Text: cols 1–5 */}
            <div className="col-span-12 md:col-span-5">
              <p style={{ fontFamily: "'Archivo Variable', 'Archivo', sans-serif", fontSize: 18, lineHeight: 1.55, color: 'var(--ink)', opacity: 0.75, maxWidth: '42ch', margin: 0 }}>
                Pull from the left edge and a dial rolls out. Keep your thumb down and turn it. Every page clicks into place.
              </p>
            </div>

            {/* Visual: screenshot pair cols 7–12 */}
            <div className="col-span-12 md:col-span-6 md:col-start-7">
              <PhonePair
                srcs={[
                  '/apps/coffee-suite/assets/screenshots/02-dial-web.png',
                  '/apps/coffee-suite/assets/screenshots/08-dial-dark-web.png',
                ]}
                alts={[
                  'The navigation dial pulled out, light mode',
                  'The navigation dial in dark mode',
                ]}
              />
            </div>
          </div>
        </section>

        {/* ── 03 / MENU ─────────────────────────────────────────── */}
        <section style={{ marginBottom: 128 }}>
          <SectionRule index="03" label="Menu" heading="Seventeen drinks, built the traditional way." />

          {/* Mobile: cup above list */}
          <div className="md:hidden" style={{ marginBottom: 24 }}>
            <div style={{ maxWidth: 266 }}>
              <CupRenderer drink={menuHoverDrink} className="w-full" duration={400} />
            </div>
            <div style={{ marginTop: 8 }}>
              <span style={{ ...MONO, color: 'var(--ink)' }}>{menuHoverDrink.name}</span>
            </div>
          </div>

          {/* Desktop: list left (cols 1-6), sticky cup right (cols 8-12) */}
          <div className="grid grid-cols-12 gap-6 items-start">

            {/* Left: copy + drink list, cols 1–6 */}
            <div className="col-span-12 md:col-span-6">
              <p style={{ fontFamily: "'Archivo Variable', 'Archivo', sans-serif", fontSize: 18, lineHeight: 1.55, color: 'var(--ink)', opacity: 0.65, maxWidth: '42ch', margin: '0 0 24px' }}>
                A classic menu built the traditional way. A macchiato is one shot marked with foam.
              </p>
              <div>
                <div style={{ height: 2, background: 'var(--ink)' }} />
                {drinks.map((d, i) => (
                  <div
                    key={d.name}
                    tabIndex={0}
                    onMouseEnter={() => setMenuHoverDrink(d)}
                    onFocus={() => setMenuHoverDrink(d)}
                    onClick={() => setMenuHoverDrink(d)}
                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setMenuHoverDrink(d) }}
                    style={{
                      display: 'flex',
                      alignItems: 'baseline',
                      gap: 10,
                      padding: '9px 8px',
                      borderBottom: '1px solid var(--line)',
                      cursor: 'default',
                      outline: 'none',
                      background: d.name === menuHoverDrink.name ? 'var(--raised)' : 'transparent',
                      transition: 'background 0.1s',
                    }}
                  >
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: 'var(--mute)', minWidth: 24 }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span style={{ fontFamily: "'Archivo Variable', sans-serif", fontSize: 14, fontWeight: 600, color: 'var(--ink)', flex: 1 }}>
                      {d.name}
                    </span>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: 'var(--mute)', letterSpacing: '0.08em', textTransform: 'uppercase', textAlign: 'right', flexShrink: 0 }}>
                      {d.vesselTitle} · ≈ {d.caffeine} mg
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: sticky cup, cols 8–12 (desktop only) */}
            <div
              className="hidden md:block md:col-span-5 md:col-start-8"
              style={{ position: 'sticky', top: 80, alignSelf: 'start' }}
            >
              <CupRenderer drink={menuHoverDrink} className="w-[266px] md:w-[375px] max-w-full" duration={400} />
              <div style={{ marginTop: 12 }}>
                <span style={{ ...MONO, color: 'var(--ink)' }}>{menuHoverDrink.name}</span>
                <div style={{ marginTop: 4 }}>
                  {csSubtext(`${menuHoverDrink.vesselTitle} · ≈ ${menuHoverDrink.caffeine} mg`)}
                </div>
              </div>
            </div>
          </div>

          {/* Recipe row: below the list */}
          <div className="grid grid-cols-12 gap-6 items-start" style={{ marginTop: 64 }}>
            <div className="col-span-12 md:col-span-5">
              <p style={{ fontFamily: "'Archivo Variable', 'Archivo', sans-serif", fontSize: 18, lineHeight: 1.55, color: 'var(--ink)', opacity: 0.75, maxWidth: '42ch', margin: 0 }}>
                Open any drink for a step-by-step recipe. The cup fills layer by layer as you go.
              </p>
            </div>
            <div className="col-span-12 md:col-span-6 md:col-start-7">
              <div style={{ maxWidth: 300 }}>
                <Screenshot
                  src="/apps/coffee-suite/assets/screenshots/04-recipe-web.png"
                  alt="Step-by-step recipe for a cappuccino, step 4"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── 04 / BREW ─────────────────────────────────────────── */}
        <section style={{ marginBottom: 128 }}>
          <SectionRule index="04" label="Brew" heading="From bloom to drawdown." />
          <div className="grid grid-cols-12 gap-6 items-start">

            {/* Text: cols 1–5 */}
            <div className="col-span-12 md:col-span-5">
              <p style={{ fontFamily: "'Archivo Variable', 'Archivo', sans-serif", fontSize: 18, lineHeight: 1.55, color: 'var(--ink)', opacity: 0.75, maxWidth: '42ch', margin: 0 }}>
                Pour over, French press, AeroPress, moka pot, espresso. Set your dose and ratio, and the ring walks you from bloom to drawdown.
              </p>
            </div>

            {/* Visual: single phone, cols 7–12 */}
            <div className="col-span-12 md:col-span-6 md:col-start-7">
              <div style={{ maxWidth: 300 }}>
                <Screenshot
                  src="/apps/coffee-suite/assets/screenshots/05-brew-web.png"
                  alt="Brew timer with tick-ring progress for a pour over"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── 05 / JOURNAL & BEANS ──────────────────────────────── */}
        <section style={{ marginBottom: 128 }}>
          <SectionRule index="05" label="Journal & Beans" heading="Remember the good ones." />
          <div className="grid grid-cols-12 gap-6 items-start">

            {/* Text: cols 1–5 */}
            <div className="col-span-12 md:col-span-5">
              <p style={{ fontFamily: "'Archivo Variable', 'Archivo', sans-serif", fontSize: 18, lineHeight: 1.55, color: 'var(--ink)', opacity: 0.75, maxWidth: '42ch', margin: 0 }}>
                Rate cafés with five ticks, and the drinks you love come up more. Track every bag and how many days it is off roast.
              </p>
            </div>

            {/* Visual: screenshot pair, cols 7–12 */}
            <div className="col-span-12 md:col-span-6 md:col-start-7">
              <PhonePair
                srcs={[
                  '/apps/coffee-suite/assets/screenshots/06-journal-web.png',
                  '/apps/coffee-suite/assets/screenshots/07-beans-web.png',
                ]}
                alts={[
                  'Café journal with star tick ratings',
                  'Bean log showing days off roast',
                ]}
              />
            </div>
          </div>
        </section>

        {/* ── 06 / PRIVATE BY DESIGN ────────────────────────────── */}
        <section style={{ marginBottom: 128 }}>
          <SectionRule index="06" label="Private by Design" />
          <h2 style={{ fontSize: 40, lineHeight: 1.1, color: 'var(--ink)', letterSpacing: '-0.02em', fontWeight: 600, maxWidth: 700, margin: '0 0 16px' }}>
            No account. No ads. No tracking. Everything stays on your iPhone.
          </h2>
          {csSubtext('Data not collected')}
        </section>

        {/* ── Closing CTA ───────────────────────────────────────── */}
        <section style={{ marginBottom: 0, paddingBottom: 64 }}>
          <div style={{ height: 2, background: 'var(--ink)', marginBottom: 40 }} />
          <div className="grid grid-cols-12 gap-6 items-start">
            <div className="col-span-12 md:col-span-5 flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <picture>
                  <source srcSet="/apps/coffee-suite/assets/icon/icon-dark-1024.png" media="(prefers-color-scheme: dark)" />
                  <img src="/apps/coffee-suite/assets/icon/icon-light-1024.png" alt="Coffee Suite" width={64} height={64} style={{ borderRadius: '22.37%' }} />
                </picture>
                <h2 style={{ fontSize: 40, lineHeight: 1.1, color: 'var(--ink)', letterSpacing: '-0.02em', fontWeight: 600, margin: 0 }}>
                  Free on the App Store.
                </h2>
              </div>
              <DownloadButton />
              <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: '0.08em', color: 'var(--mute)', maxWidth: 480, lineHeight: 1.6, margin: 0 }}>
                Calories and caffeine are estimates based on USDA FoodData Central. Not medical advice.
              </p>
            </div>
          </div>
        </section>

      </div>
    </CoffeeLayout>
  )
}
