import { useEffect, useRef, useState } from 'react'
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

function csSubtext(text: string, className?: string) {
  return (
    <span
      className={`font-mono text-xs tracking-[0.12em] uppercase ${className ?? ''}`}
      style={{ color: 'var(--mute)', fontFamily: "'JetBrains Mono', monospace" }}
    >
      {text}
    </span>
  )
}

function SectionRule({ index, label }: { index: string; label: string }) {
  return (
    <div className="mb-10 md:mb-14">
      <div className="h-0.5 w-full mb-4" style={{ background: 'var(--ink)' }} />
      {csSubtext(`${index} / ${label}`)}
    </div>
  )
}

function Screenshot({
  src,
  alt,
  className = '',
}: {
  src: string
  alt: string
  className?: string
}) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={className}
      style={{
        borderRadius: 22,
        border: '2px solid var(--ink)',
        display: 'block',
        maxWidth: '100%',
        height: 'auto',
      }}
    />
  )
}

function PrimaryButton({
  href,
  onClick,
  children,
}: {
  href?: string
  onClick?: () => void
  children: React.ReactNode
}) {
  const style: React.CSSProperties = {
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
    transition: 'background 0.15s, color 0.15s',
  }
  if (href)
    return (
      <a href={href} target="_blank" rel="noreferrer" style={style}>
        {children}
      </a>
    )
  return (
    <button type="button" onClick={onClick} style={style}>
      {children}
    </button>
  )
}

function OutlineButton({
  onClick,
  children,
}: {
  onClick?: () => void
  children: React.ReactNode
}) {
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
        transition: 'background 0.15s, color 0.15s',
      }}
    >
      {children}
    </button>
  )
}

// ── Hero cup cycler ───────────────────────────────────────────────────────────

function HeroCup({ cupClassName }: { cupClassName?: string }) {
  const [idx, setIdx] = useState(0)
  const [paused, setPaused] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || paused) return
    const id = setInterval(() => setIdx((i) => (i + 1) % drinks.length), 2600)
    return () => clearInterval(id)
  }, [paused])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => setPaused(!entry.isIntersecting),
      { threshold: 0.1 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const d = drinks[idx]
  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <CupRenderer drink={d} className={cupClassName ?? 'w-full max-w-xs mx-auto md:mx-0'} />
      <div className="mt-4 flex flex-col gap-1 text-center">
        <span
          className="font-mono text-sm tracking-[0.12em] uppercase"
          style={{ color: 'var(--ink)', fontFamily: "'JetBrains Mono', monospace" }}
        >
          {d.name}
        </span>
        {csSubtext(`${d.vesselTitle} · ≈ ${d.calories} kcal · ${d.caffeine} mg`)}
      </div>
    </div>
  )
}

// ── Order ticket ──────────────────────────────────────────────────────────────

type TicketState = 'idle' | 'tearing' | 'printing'

function OrderTicket({
  drink,
  orderNum,
  onAnother,
}: {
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
        className="w-full rounded-sm mb-0"
        style={{ height: 24, background: 'var(--ink)', maxWidth: 400 }}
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
        {/* Header */}
        <div className="flex justify-between items-baseline mb-5">
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 12,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--mute)',
            }}
          >
            Order {String(orderNum).padStart(3, '0')}-1
          </span>
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 12,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--mute)',
            }}
          >
            {today()}
          </span>
        </div>

        {/* Drink name */}
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 17,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            color: 'var(--ink)',
            marginBottom: 14,
          }}
        >
          {drink.name}
        </div>

        {/* Line items */}
        <div style={{ marginBottom: 14 }}>
          {drink.ticket.map(([qty, name], i) => (
            <div
              key={i}
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 14,
                color: 'var(--ink)',
                display: 'flex',
                gap: 12,
                lineHeight: 1.9,
              }}
            >
              <span style={{ minWidth: 36, color: 'var(--mute)' }}>{qty}</span>
              <span>{name}</span>
            </div>
          ))}
        </div>

        {/* Dashed rule */}
        <div
          style={{
            borderTop: '1px dashed var(--mute)',
            margin: '12px 0',
          }}
        />

        {/* Total */}
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 12,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--mute)',
            marginBottom: 14,
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <span>Total</span>
          <span>≈ {drink.calories} kcal · {drink.caffeine} mg</span>
        </div>

        {/* Zigzag tear bottom */}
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

      <div className="mt-4">
        <OutlineButton onClick={handleAnother}>Another →</OutlineButton>
      </div>
    </div>
  )
}

// ── Scroll dial ───────────────────────────────────────────────────────────────

const DIAL_PAGES = ['TODAY', 'MENU', 'BREW', 'JOURNAL', 'BEANS', 'SETTINGS']

function ScrollDial({ rotation }: { rotation: number }) {
  const r = 90
  const toXY = (deg: number) => ({
    x: Math.cos((deg * Math.PI) / 180) * r,
    y: Math.sin((deg * Math.PI) / 180) * r,
  })
  return (
    <svg
      viewBox="0 -105 115 215"
      width={115}
      height={215}
      aria-label="Navigation dial"
      role="img"
      className="hidden md:block"
    >
      <g transform={`rotate(${rotation})`}>
        {/* Full circle rim */}
        <circle cx={0} cy={0} r={r} fill="none" stroke="var(--ink)" strokeWidth={2} />
        {/* Minor ticks every 6° */}
        {Array.from({ length: 60 }, (_, i) => i * 6).map((deg) => {
          const inner = toXY(deg)
          const outer = {
            x: (inner.x / r) * r,
            y: (inner.y / r) * r,
          }
          const isMajor = deg % 30 === 0
          const innerR = r - (isMajor ? 10 : 5)
          const ix = (inner.x / r) * innerR
          const iy = (inner.y / r) * innerR
          return (
            <line
              key={deg}
              x1={ix}
              y1={iy}
              x2={outer.x}
              y2={outer.y}
              stroke="var(--ink)"
              strokeWidth={isMajor ? 1.5 : 0.75}
              strokeOpacity={isMajor ? 0.8 : 0.4}
            />
          )
        })}
        {/* Page labels at every 30° */}
        {DIAL_PAGES.map((label, i) => {
          const deg = i * 30
          const { x, y } = toXY(deg)
          const scale = (r - 20) / r
          return (
            <text
              key={label}
              x={x * scale}
              y={y * scale}
              textAnchor="middle"
              dominantBaseline="middle"
              style={{
                font: "400 7.5px 'JetBrains Mono', monospace",
                letterSpacing: '0.08em',
                fill: 'var(--mute)',
                textTransform: 'uppercase',
              } as React.CSSProperties}
            >
              {label}
            </text>
          )
        })}
      </g>
      {/* Fixed ▶ notch at 3 o'clock */}
      <text
        x={r + 7}
        y={4}
        style={{
          font: "bold 10px sans-serif",
          fill: 'var(--ink)',
        } as React.CSSProperties}
        aria-hidden="true"
      >
        ▶
      </text>
    </svg>
  )
}

// ── Brew tick ring ────────────────────────────────────────────────────────────

function BrewRing({ progress }: { progress: number }) {
  const r = 48
  const circumference = 2 * Math.PI * r
  const totalTicks = 60
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: 128, height: 128 }}>
      <svg viewBox="0 0 128 128" width={128} height={128} aria-label="Brew timer ring" role="img">
        {/* Background ticks */}
        {Array.from({ length: totalTicks }, (_, i) => {
          const angle = (i / totalTicks) * 360 - 90
          const rad = (angle * Math.PI) / 180
          const isMajor = i % 5 === 0
          const inner = isMajor ? r - 8 : r - 5
          return (
            <line
              key={i}
              x1={64 + Math.cos(rad) * inner}
              y1={64 + Math.sin(rad) * inner}
              x2={64 + Math.cos(rad) * r}
              y2={64 + Math.sin(rad) * r}
              stroke={i < Math.round(progress * totalTicks) ? 'var(--ink)' : 'var(--line)'}
              strokeWidth={isMajor ? 2 : 1}
              strokeLinecap="round"
            />
          )
        })}
        {/* Center circle */}
        <circle
          cx={64}
          cy={64}
          r={circumference / (2 * Math.PI) - 14}
          fill="none"
          stroke="var(--ink)"
          strokeWidth={1.5}
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={circumference * (1 - progress)}
          strokeLinecap="round"
          transform="rotate(-90 64 64)"
        />
      </svg>
      {csSubtext(`${Math.round(progress * 100)}%`, 'absolute')}
    </div>
  )
}

// ── Main page ─────────────────────────────────────────────────────────────────

export function CoffeeSuiteHome() {
  // Ticket state
  const [drinkIdx, setDrinkIdx] = useState(() =>
    Math.floor(Math.random() * drinks.length),
  )
  const [orderNum, setOrderNum] = useState(363)
  const [ticketCupDrink, setTicketCupDrink] = useState<DrinkData>(drinks[0])

  const handleAnother = () => {
    const next = (drinkIdx + 1) % drinks.length
    setDrinkIdx(next)
    setOrderNum((n) => n + 1)
    setTicketCupDrink(drinks[next])
  }

  // Scroll dial
  const dialSectionRef = useRef<HTMLDivElement>(null)
  const [dialRotation, setDialRotation] = useState(0)

  // Brew ring
  const brewSectionRef = useRef<HTMLDivElement>(null)
  const [brewProgress, setBrewProgress] = useState(0)

  // Menu hover cup
  const [menuHoverDrink, setMenuHoverDrink] = useState<DrinkData>(drinks[0])

  // Scroll-to ref for hero CTA
  const section01Ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => {
      const viewH = window.innerHeight

      if (dialSectionRef.current) {
        const rect = dialSectionRef.current.getBoundingClientRect()
        const prog = Math.max(0, Math.min(1, (viewH - rect.top) / (viewH + rect.height)))
        setDialRotation(-prog * 150)
      }

      if (brewSectionRef.current) {
        const rect = brewSectionRef.current.getBoundingClientRect()
        const prog = Math.max(0, Math.min(1, (viewH - rect.top) / (viewH * 0.8)))
        setBrewProgress(prog)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToSection = () => {
    section01Ref.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const drink = drinks[drinkIdx]

  return (
    <CoffeeLayout title="Coffee Suite: coffee, the way it was meant to be made">
      <div
        style={{ maxWidth: 1200, margin: '0 auto', padding: '6rem 24px 0' }}
      >
        {/* ── Hero ──────────────────────────────────────────────── */}
        <section className="mb-24">
          <div className="flex flex-col md:flex-row md:items-stretch gap-12 md:gap-0">
            {/* Left half: icon + text + buttons, centered */}
            <div className="flex-1 flex flex-col items-center gap-6 py-6 md:py-12 md:pr-12">
              <picture>
                <source
                  srcSet="/apps/coffee-suite/assets/icon/icon-dark-1024.png"
                  media="(prefers-color-scheme: dark)"
                />
                <img
                  src="/apps/coffee-suite/assets/icon/icon-light-1024.png"
                  alt="Coffee Suite app icon"
                  width={100}
                  height={100}
                  style={{ borderRadius: '22.37%' }}
                />
              </picture>

              <div className="text-center">
                <h1
                  className="font-sans font-semibold tracking-tight"
                  style={{
                    fontSize: 'clamp(1.5rem, 2.5vw, 2.25rem)',
                    lineHeight: 1.15,
                    color: 'var(--ink)',
                    letterSpacing: '-0.02em',
                  }}
                >
                  Coffee, the way it was meant to be made.
                </h1>
                <p
                  className="mt-3 mx-auto"
                  style={{
                    fontFamily: "'Archivo Variable', 'Archivo', sans-serif",
                    fontSize: 15,
                    lineHeight: 1.6,
                    color: 'var(--ink)',
                    opacity: 0.6,
                    maxWidth: 340,
                  }}
                >
                  A minimalist companion that picks your drink, shows you exactly
                  what's in the cup, and walks you through making it.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 justify-center">
                <PrimaryButton href={APP_STORE_URL}>
                  <svg viewBox="0 0 14 14" fill="currentColor" width={14} height={14} aria-hidden="true">
                    <path d="M7.17 1.56C7.56.9 8.3.5 9.07.5c.07.76-.23 1.5-.67 2.04-.43.52-1.12.93-1.83.88-.08-.73.2-1.45.6-1.86zM9.6 3.07c.86 0 1.73.46 2.3 1.26-.07.04-1.37.8-1.35 2.37.02 1.88 1.65 2.5 1.67 2.52-.02.05-.26.9-.87 1.78-.52.76-1.07 1.52-1.93 1.53-.83.02-1.1-.49-2.05-.49-.95 0-1.26.48-2.05.5-.83.02-1.44-.82-1.97-1.57C2.2 8.9 1.5 6.74 2.3 5.3c.4-.7 1.1-1.14 1.88-1.15.8-.01 1.55.54 2.04.54.49 0 1.4-.67 2.35-.62.4.02.76.11 1.03.26z" />
                  </svg>
                  Download on the App Store
                </PrimaryButton>
                <OutlineButton onClick={scrollToSection}>See how it works ↓</OutlineButton>
              </div>
            </div>

            {/* Thin vertical divider (desktop only) */}
            <div className="hidden md:flex flex-col py-10 flex-shrink-0" style={{ width: 1 }}>
              <div style={{ flex: 1, background: 'var(--ink)' }} />
            </div>

            {/* Right half: cycling cup, larger */}
            <div className="flex-1 flex items-center justify-center py-6 md:py-12 md:pl-12">
              <HeroCup cupClassName="w-full max-w-[300px] mx-auto" />
            </div>
          </div>
        </section>

        {/* ── 01 / TODAY ────────────────────────────────────────── */}
        <section ref={section01Ref} className="mb-24">
          <SectionRule index="01" label="Today" />
          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Left: ticket, full column */}
            <div>
              <OrderTicket
                drink={drink}
                orderNum={orderNum}
                onAnother={handleAnother}
              />
            </div>
            {/* Right: cup + screenshot + copy */}
            <div className="flex flex-col gap-6">
              <CupRenderer
                drink={ticketCupDrink}
                className="w-32 md:w-36"
                duration={500}
              />
              <div style={{ maxWidth: 220 }}>
                <Screenshot
                  src="/apps/coffee-suite/assets/screenshots/01-today-web.png"
                  alt="Today screen showing a cup cross-section and café order ticket"
                />
              </div>
              <p
                style={{
                  fontFamily: "'Archivo Variable', 'Archivo', sans-serif",
                  fontSize: 15,
                  lineHeight: 1.6,
                  color: 'var(--ink)',
                  opacity: 0.65,
                  maxWidth: 340,
                }}
              >
                Every morning, a drink printed as a café ticket. Tear it off for
                another.
              </p>
            </div>
          </div>
        </section>

        {/* ── 02 / THE DIAL ─────────────────────────────────────── */}
        <section ref={dialSectionRef} className="mb-24">
          <SectionRule index="02" label="The Dial" />
          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Screenshots */}
            <div className="flex gap-4 items-start">
              <div style={{ maxWidth: 220 }}>
                <Screenshot
                  src="/apps/coffee-suite/assets/screenshots/02-dial-web.png"
                  alt="The navigation dial pulled out, light mode"
                />
              </div>
              <div style={{ maxWidth: 220 }}>
                <Screenshot
                  src="/apps/coffee-suite/assets/screenshots/08-dial-dark-web.png"
                  alt="The navigation dial in dark mode"
                />
              </div>
            </div>
            {/* Copy + dial */}
            <div>
              <p
                className="mb-8"
                style={{
                  fontFamily: "'Archivo Variable', 'Archivo', sans-serif",
                  fontSize: 17,
                  lineHeight: 1.6,
                  color: 'var(--ink)',
                  opacity: 0.75,
                  maxWidth: 400,
                }}
              >
                Pull from the left edge and a dial rolls out. Keep your thumb
                down and turn it. Every page clicks into place.
              </p>

              {/* Scroll-driven dial (desktop) */}
              <ScrollDial rotation={dialRotation} />

              {/* Mobile chip row */}
              <div className="md:hidden flex gap-2 overflow-x-auto pb-2">
                {DIAL_PAGES.map((p) => (
                  <span
                    key={p}
                    style={{
                      flexShrink: 0,
                      padding: '5px 12px',
                      border: '1.5px solid var(--ink)',
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 10,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: 'var(--ink)',
                      borderRadius: 999,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── 03 / MENU & RECIPE ────────────────────────────────── */}
        <section className="mb-24">
          <SectionRule index="03" label="Menu & Show Recipe" />

          {/* Intro copy */}
          <p
            className="mb-8"
            style={{
              fontFamily: "'Archivo Variable', 'Archivo', sans-serif",
              fontSize: 15,
              lineHeight: 1.6,
              color: 'var(--ink)',
              opacity: 0.65,
              maxWidth: 500,
            }}
          >
            A classic menu built the traditional way. A macchiato is one shot
            marked with foam. Open any drink for a step-by-step recipe as the
            cup fills, layer by layer.
          </p>

          {/* 2-col: menu | cup animation */}
          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Left: menu rows */}
            <div>
              <div className="h-0.5 mb-0" style={{ background: 'var(--ink)' }} />
              {drinks.map((d, i) => (
                <div
                  key={d.name}
                  onMouseEnter={() => setMenuHoverDrink(d)}
                  style={{
                    display: 'flex',
                    alignItems: 'baseline',
                    gap: 10,
                    padding: '9px 0',
                    borderBottom: '1px solid var(--line)',
                    cursor: 'default',
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 11,
                      color: 'var(--mute)',
                      minWidth: 24,
                    }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span
                    style={{
                      fontFamily: "'Archivo Variable', sans-serif",
                      fontSize: 14,
                      fontWeight: 600,
                      color: 'var(--ink)',
                      flex: 1,
                    }}
                  >
                    {d.name}
                  </span>
                  <span
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 10,
                      color: 'var(--mute)',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      textAlign: 'right',
                    }}
                  >
                    {d.vesselTitle} · ≈ {d.caffeine} mg
                  </span>
                </div>
              ))}
            </div>

            {/* Right: cup animation — prominent */}
            <div className="flex flex-col items-center gap-4">
              <CupRenderer
                drink={menuHoverDrink}
                className="w-full max-w-[220px] mx-auto"
                duration={400}
              />
              <div className="text-center">
                <span
                  className="font-mono text-sm tracking-[0.12em] uppercase block"
                  style={{ color: 'var(--ink)', fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {menuHoverDrink.name}
                </span>
                {csSubtext(`${menuHoverDrink.vesselTitle} · ≈ ${menuHoverDrink.caffeine} mg`)}
              </div>
            </div>
          </div>

          {/* Screenshots below, centered */}
          <div className="mt-12 flex gap-6 justify-center flex-wrap">
            <div style={{ maxWidth: 220 }}>
              <Screenshot
                src="/apps/coffee-suite/assets/screenshots/03-menu-web.png"
                alt="Classic menu showing 17 drinks"
              />
            </div>
            <div style={{ maxWidth: 220 }}>
              <Screenshot
                src="/apps/coffee-suite/assets/screenshots/04-recipe-web.png"
                alt="Step-by-step recipe for a cappuccino, step 4"
              />
            </div>
          </div>
        </section>

        {/* ── 04 / BREW ─────────────────────────────────────────── */}
        <section ref={brewSectionRef} className="mb-24">
          <SectionRule index="04" label="Brew" />
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div style={{ maxWidth: 220 }}>
              <Screenshot
                src="/apps/coffee-suite/assets/screenshots/05-brew-web.png"
                alt="Brew timer with tick-ring progress for a pour over"
              />
            </div>
            <div>
              <p
                className="mb-10"
                style={{
                  fontFamily: "'Archivo Variable', 'Archivo', sans-serif",
                  fontSize: 17,
                  lineHeight: 1.6,
                  color: 'var(--ink)',
                  opacity: 0.75,
                  maxWidth: 400,
                }}
              >
                Pour over, French press, AeroPress, moka pot, espresso. Set your
                dose and ratio, and the ring walks you from bloom to drawdown.
              </p>
              <BrewRing progress={brewProgress} />
            </div>
          </div>
        </section>

        {/* ── 05 / JOURNAL & BEANS ──────────────────────────────── */}
        <section className="mb-24">
          <SectionRule index="05" label="Journal & Beans" />
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="flex gap-4 items-start">
              <div style={{ maxWidth: 220 }}>
                <Screenshot
                  src="/apps/coffee-suite/assets/screenshots/06-journal-web.png"
                  alt="Café journal with star tick ratings"
                />
              </div>
              <div style={{ maxWidth: 220 }}>
                <Screenshot
                  src="/apps/coffee-suite/assets/screenshots/07-beans-web.png"
                  alt="Bean log showing days off roast"
                />
              </div>
            </div>
            <div>
              <p
                style={{
                  fontFamily: "'Archivo Variable', 'Archivo', sans-serif",
                  fontSize: 17,
                  lineHeight: 1.6,
                  color: 'var(--ink)',
                  opacity: 0.75,
                  maxWidth: 400,
                }}
              >
                Rate cafés with five ticks, and the drinks you love come up
                more. Track every bag and how many days it is off roast.
              </p>
            </div>
          </div>
        </section>

        {/* ── 06 / PRIVATE BY DESIGN ────────────────────────────── */}
        <section className="mb-24">
          <SectionRule index="06" label="Private by Design" />
          <div
            className="py-12"
            style={{ borderTop: '1px solid var(--line)' }}
          >
            <h2
              className="font-sans font-semibold tracking-tight mb-4"
              style={{
                fontSize: 'clamp(2rem, 5vw, 4rem)',
                lineHeight: 1.1,
                color: 'var(--ink)',
                letterSpacing: '-0.025em',
                maxWidth: 700,
              }}
            >
              No account. No ads. No tracking. Everything stays on your iPhone.
            </h2>
            {csSubtext('Data not collected')}
          </div>
        </section>

        {/* ── Closing CTA ───────────────────────────────────────── */}
        <section className="mb-0 pb-16">
          <div className="h-0.5 mb-10" style={{ background: 'var(--ink)' }} />
          <div className="flex flex-col gap-6 items-start">
            <div className="flex items-center gap-4">
              <picture>
                <source
                  srcSet="/apps/coffee-suite/assets/icon/icon-dark-1024.png"
                  media="(prefers-color-scheme: dark)"
                />
                <img
                  src="/apps/coffee-suite/assets/icon/icon-light-1024.png"
                  alt="Coffee Suite"
                  width={64}
                  height={64}
                  style={{ borderRadius: '22.37%' }}
                />
              </picture>
              <h2
                className="font-sans font-semibold tracking-tight"
                style={{
                  fontSize: 'clamp(1.75rem, 4vw, 3rem)',
                  lineHeight: 1.1,
                  color: 'var(--ink)',
                  letterSpacing: '-0.025em',
                }}
              >
                Free on the App Store.
              </h2>
            </div>
            <PrimaryButton href={APP_STORE_URL}>
              <svg viewBox="0 0 14 14" fill="currentColor" width={14} height={14} aria-hidden="true">
                <path d="M7.17 1.56C7.56.9 8.3.5 9.07.5c.07.76-.23 1.5-.67 2.04-.43.52-1.12.93-1.83.88-.08-.73.2-1.45.6-1.86zM9.6 3.07c.86 0 1.73.46 2.3 1.26-.07.04-1.37.8-1.35 2.37.02 1.88 1.65 2.5 1.67 2.52-.02.05-.26.9-.87 1.78-.52.76-1.07 1.52-1.93 1.53-.83.02-1.1-.49-2.05-.49-.95 0-1.26.48-2.05.5-.83.02-1.44-.82-1.97-1.57C2.2 8.9 1.5 6.74 2.3 5.3c.4-.7 1.1-1.14 1.88-1.15.8-.01 1.55.54 2.04.54.49 0 1.4-.67 2.35-.62.4.02.76.11 1.03.26z" />
              </svg>
              Download on the App Store
            </PrimaryButton>
            <p
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 10,
                letterSpacing: '0.08em',
                color: 'var(--mute)',
                maxWidth: 480,
                lineHeight: 1.6,
              }}
            >
              Calories and caffeine are estimates based on USDA FoodData
              Central. Not medical advice.
            </p>
          </div>
        </section>
      </div>
    </CoffeeLayout>
  )
}
