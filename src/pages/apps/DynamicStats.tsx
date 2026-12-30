import { useEffect, useState } from 'react'
import { Kicker } from '@/components/editorial/Kicker'
import { Rule } from '@/components/editorial/Rule'
import { Meta } from '@/components/editorial/Meta'
import { Reveal, RevealLines } from '@/components/editorial/Reveal'

const APP_STORE_URL = 'https://apps.apple.com/app/idXXXXXXXXX'

const platforms = [
  'YouTube', 'Instagram', 'TikTok', 'X', 'RevenueCat',
  'Shopify', 'Stripe', 'Mailchimp', 'Loops', 'Product Hunt',
  'PostHog', 'App Store Connect', 'GitHub', 'Hacker News',
]

const features = [
  {
    label: 'Dynamic Island',
    heading: 'Always in motion.',
    body: 'A Live Activity shows your latest numbers in the Dynamic Island. Compact or expanded — it\'s there whenever you glance at your phone, updated every 5 minutes without opening the app.',
    image: '/images/apps/dynamic-stats/mockups/device-dynamic-island.png',
  },
  {
    label: 'Lock Screen',
    heading: 'No unlock required.',
    body: 'A permanent widget sits on your Lock Screen. During a session, a Live Activity replaces it with the full picture — metrics, sparkline, elapsed time — for up to 8 hours.',
    image: '/images/apps/dynamic-stats/mockups/device-lock-screen.png',
  },
  {
    label: 'StandBy',
    heading: 'Readable from across the room.',
    body: 'While your iPhone charges sideways, StandBy fills the screen with your live numbers in large, glanceable text. No configuration needed.',
    image: '/images/apps/dynamic-stats/mockups/device-insights.png',
  },
]

const screenshots = [
  { src: '/images/apps/dynamic-stats/screens/home-dark.png', label: 'Home' },
  { src: '/images/apps/dynamic-stats/screens/track.png', label: 'Track' },
  { src: '/images/apps/dynamic-stats/screens/insights.png', label: 'Insights' },
  { src: '/images/apps/dynamic-stats/screens/setup-instagram.png', label: 'Setup' },
  { src: '/images/apps/dynamic-stats/screens/home-light.png', label: 'Home — Light' },
  { src: '/images/apps/dynamic-stats/screens/review.png', label: 'Review Status' },
]

function ScreenshotCarousel() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setCurrent((c) => (c + 1) % screenshots.length)
    }, 3800)
    return () => clearInterval(id)
  }, [current])

  const prev = () => setCurrent((c) => (c - 1 + screenshots.length) % screenshots.length)
  const next = () => setCurrent((c) => (c + 1) % screenshots.length)

  return (
    <div className="relative">
      <div className="relative mx-auto w-full max-w-xs overflow-hidden" style={{ aspectRatio: '9/19.5' }}>
        {screenshots.map((s, i) => (
          <img
            key={s.src}
            src={s.src}
            alt={s.label}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${i === current ? 'opacity-100' : 'opacity-0'}`}
          />
        ))}
        <button
          onClick={prev}
          aria-label="Previous screenshot"
          className="absolute left-0 top-1/2 z-10 -translate-y-1/2 px-3 py-4 font-mono text-xs text-ink/30 transition-colors hover:text-ink"
        >
          ←
        </button>
        <button
          onClick={next}
          aria-label="Next screenshot"
          className="absolute right-0 top-1/2 z-10 -translate-y-1/2 px-3 py-4 font-mono text-xs text-ink/30 transition-colors hover:text-ink"
        >
          →
        </button>
      </div>
      <div className="mt-4 flex justify-center gap-1.5">
        {screenshots.map((s, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Go to ${s.label}`}
            className={`h-px w-6 transition-colors duration-300 ${i === current ? 'bg-ink' : 'bg-ink/20'}`}
          />
        ))}
      </div>
      <p className="mt-3 text-center font-mono text-xs tracking-[0.04em] text-mute uppercase">
        {screenshots[current].label}
      </p>
    </div>
  )
}

export function DynamicStatsApp() {
  useEffect(() => {
    const prev = document.title
    document.title = 'Dynamic Stats | Live Analytics'
    return () => { document.title = prev }
  }, [])

  return (
    <div
      className="pb-[var(--rhythm)]"
      style={{ '--color-paper': '#ffffff', '--color-ink': '#000000' } as React.CSSProperties}
    >

      {/* ── Hero ── */}
      <div className="px-[var(--gutter)] pt-32 md:pt-40">
        <Reveal className="flex items-center gap-3 mb-8">
          <img
            src="/images/dynamic-stats/icon.png"
            alt="Dynamic Stats app icon"
            className="h-10 w-10 rounded-xl"
          />
          <Meta items={['iOS', '2026']} />
        </Reveal>

        <h1 className="font-sans text-display font-medium tracking-tight text-ink">
          <RevealLines lines={['Dynamic Stats']} />
        </h1>

        <div className="mt-6 grid grid-cols-4 gap-x-[var(--gutter)] md:grid-cols-12">
          <Reveal delay={0.15} className="col-span-4 md:col-span-7">
            <p className="font-sans text-2xl leading-[1.2] text-ink font-medium tracking-tight">
              Analytics, right in your Island.
            </p>
          </Reveal>
        </div>

        <div className="mt-6 grid grid-cols-4 gap-x-[var(--gutter)] md:grid-cols-12">
          <Reveal delay={0.25} className="col-span-4 md:col-span-6">
            <p className="font-sans text-base leading-[1.6] text-ink/70">
              Dynamic Stats puts live numbers on your phone the moment you ship. YouTube views, App Store downloads, Instagram and TikTok metrics, and more — tracked automatically in the Dynamic Island, Lock Screen, and StandBy without ever opening the app.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.35} className="mt-8">
          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 border border-ink bg-ink px-5 py-3 font-mono text-xs tracking-[0.08em] uppercase text-paper transition-colors hover:bg-transparent hover:text-ink"
          >
            <svg viewBox="0 0 14 14" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
              <path d="M7.17 1.56C7.56.9 8.3.5 9.07.5c.07.76-.23 1.5-.67 2.04-.43.52-1.12.93-1.83.88-.08-.73.2-1.45.6-1.86zM9.6 3.07c.86 0 1.73.46 2.3 1.26-.07.04-1.37.8-1.35 2.37.02 1.88 1.65 2.5 1.67 2.52-.02.05-.26.9-.87 1.78-.52.76-1.07 1.52-1.93 1.53-.83.02-1.1-.49-2.05-.49-.95 0-1.26.48-2.05.5-.83.02-1.44-.82-1.97-1.57C2.2 8.9 1.5 6.74 2.3 5.3c.4-.7 1.1-1.14 1.88-1.15.8-.01 1.55.54 2.04.54.49 0 1.4-.67 2.35-.62.4.02.76.11 1.03.26z"/>
            </svg>
            Download on the App Store
          </a>
        </Reveal>
      </div>

      {/* ── Hero device showcase ── */}
      <div className="mt-16 px-[var(--gutter)] md:mt-24">
        <Reveal y={30}>
          <div className="flex items-end gap-6 md:gap-10">
            <img
              src="/images/apps/dynamic-stats/mockups/device-home-dark.png"
              alt="Dynamic Stats home screen"
              className="w-40 md:w-56"
            />
            <img
              src="/images/apps/dynamic-stats/mockups/device-lock-screen.png"
              alt="Dynamic Stats Lock Screen widget"
              className="w-40 md:w-56 mb-10"
            />
          </div>
        </Reveal>
      </div>

      {/* ── Features ── */}
      <div className="mt-16 px-[var(--gutter)] md:mt-24">
        <Rule className="mb-14" />
        <div className="grid grid-cols-4 gap-x-[var(--gutter)] gap-y-8 md:grid-cols-12">
          <Kicker label="Everywhere you look" className="col-span-4 md:col-span-3" />
          <Reveal delay={0.1} className="col-span-4 md:col-span-7 md:col-start-5">
            <p className="font-sans text-xl leading-[1.25] tracking-tight text-ink">
              Your stats don't stay inside the app. They follow you to the Dynamic Island, Lock Screen, and StandBy — all day, automatically.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-4 gap-x-[var(--gutter)] gap-y-12 md:grid-cols-12 md:gap-y-20">
          {features.map((f, i) => (
            <Reveal key={f.label} delay={i * 0.1} className="col-span-4 md:col-span-4">
              <div className="mb-6 overflow-hidden">
                <img
                  src={f.image}
                  alt={f.label}
                  className="w-full max-h-[380px] object-contain object-top"
                />
              </div>
              <span className="font-mono text-xs tracking-[0.08em] text-mute uppercase">
                0{i + 1} — {f.label}
              </span>
              <h3 className="mt-3 font-sans text-lg font-medium tracking-tight text-ink">
                {f.heading}
              </h3>
              <p className="mt-2 font-sans text-sm leading-[1.6] text-ink/70">
                {f.body}
              </p>
            </Reveal>
          ))}
        </div>
      </div>

      {/* ── Live Activity ── */}
      <div className="mt-16 px-[var(--gutter)] md:mt-24">
        <Rule className="mb-14" />
        <div className="grid grid-cols-4 gap-x-[var(--gutter)] gap-y-10 md:grid-cols-12">
          <Kicker label="Live Activity" className="col-span-4 md:col-span-3" />
          <div className="col-span-4 md:col-span-9">
            <Reveal>
              <p className="font-sans text-xl leading-[1.25] tracking-tight text-ink mb-10">
                The island shows up on its own. Compact when you're busy. Expanded when you need the full picture.
              </p>
            </Reveal>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
              {[
                { src: '/images/apps/dynamic-stats/live-activity/island-minimal.png', label: 'Minimal' },
                { src: '/images/apps/dynamic-stats/live-activity/island-compact.png', label: 'Compact' },
                { src: '/images/apps/dynamic-stats/live-activity/island-expanded.png', label: 'Expanded' },
                { src: '/images/apps/dynamic-stats/live-activity/island-expanded-hackernews.png', label: 'Hacker News' },
              ].map((img, i) => (
                <Reveal key={img.label} delay={i * 0.08}>
                  <div className="border border-line bg-ink" style={{ aspectRatio: '4/3' }}>
                    <img
                      src={img.src}
                      alt={img.label}
                      className="h-full w-full object-contain p-3"
                    />
                  </div>
                  <p className="mt-2 font-mono text-xs tracking-[0.04em] text-mute uppercase">{img.label}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Platforms ── */}
      <div className="mt-16 px-[var(--gutter)] md:mt-24">
        <Rule className="mb-14" />
        <div className="grid grid-cols-4 gap-x-[var(--gutter)] gap-y-8 md:grid-cols-12">
          <Kicker label="Platforms" className="col-span-4 md:col-span-3" />
          <div className="col-span-4 md:col-span-9">
            <Reveal>
              <p className="font-sans text-xl leading-[1.25] tracking-tight text-ink mb-8">
                14 platforms. Zero configuration. Connect once and walk away.
              </p>
            </Reveal>
            <div className="grid grid-cols-2 gap-x-[var(--gutter)] gap-y-4 sm:grid-cols-3 md:grid-cols-4">
              {platforms.map((name, i) => (
                <Reveal key={name} delay={i * 0.04}>
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs text-mute">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="font-sans text-sm text-ink">{name}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Pricing ── */}
      <div className="mt-16 px-[var(--gutter)] md:mt-24">
        <Rule className="mb-14" />
        <div className="grid grid-cols-4 gap-x-[var(--gutter)] gap-y-8 md:grid-cols-12">
          <Kicker label="Pricing" className="col-span-4 md:col-span-3" />
          <div className="col-span-4 md:col-span-9">
            <Reveal>
              <p className="font-sans text-xl leading-[1.25] tracking-tight text-ink mb-10">
                Free forever. Pro when you're ready.
              </p>
            </Reveal>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <Reveal delay={0.05}>
                <div className="border border-line p-8">
                  <p className="font-mono text-xs tracking-[0.08em] text-mute uppercase mb-4">Always Free</p>
                  <p className="font-sans text-3xl font-medium tracking-tight text-ink mb-1">$0</p>
                  <p className="font-sans text-sm text-ink/50 mb-6">No account needed. No time limit.</p>
                  <ul className="space-y-2.5">
                    {['Live count in the app', 'Home Screen widget', 'Lock Screen widget', 'One platform'].map((item) => (
                      <li key={item} className="flex items-start gap-2.5 font-sans text-sm text-ink/70">
                        <span className="mt-0.5 font-mono text-xs text-mute">—</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="border border-ink p-8 bg-ink text-paper">
                  <p className="font-mono text-xs tracking-[0.08em] text-mute-on-ink uppercase mb-4">Dynamic Stats Pro</p>
                  <div className="mb-1">
                    <span className="font-sans text-3xl font-medium tracking-tight">$4.99</span>
                    <span className="font-sans text-sm text-paper/50"> / month</span>
                  </div>
                  <p className="font-sans text-sm text-paper/40 mb-1">$39.99 / year — save 33%</p>
                  <p className="font-sans text-sm text-paper/50 mb-6">7-day free trial. No payment needed.</p>
                  <ul className="space-y-2.5">
                    {[
                      'Everything free, plus:',
                      'Live Lock Screen tracking',
                      'Automatic starts when you publish',
                      'Every platform and account',
                      'Insights',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5 font-sans text-sm text-paper/80">
                        <span className="mt-0.5 font-mono text-xs text-paper/40">—</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>

      {/* ── Screenshots ── */}
      <div className="mt-16 px-[var(--gutter)] md:mt-24">
        <Rule className="mb-14" />
        <div className="grid grid-cols-4 gap-x-[var(--gutter)] gap-y-8 md:grid-cols-12">
          <Kicker label="Screenshots" className="col-span-4 md:col-span-3" />
          <Reveal delay={0.1} className="col-span-4 md:col-span-9">
            <p className="font-sans text-xl leading-[1.25] tracking-tight text-ink mb-10">
              Connect. Track. Done. Three steps. That's the whole app.
            </p>
            <ScreenshotCarousel />
          </Reveal>
        </div>
      </div>

      {/* ── CTA ── */}
      <div className="mt-16 px-[var(--gutter)] md:mt-24">
        <Rule className="mb-14" />
        <Reveal className="flex flex-col items-start gap-6">
          <Kicker label="Get the app" />
          <p className="font-sans text-xl leading-[1.25] tracking-tight text-ink max-w-lg">
            Start for free. No account required.
          </p>
          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 border border-ink bg-ink px-5 py-3 font-mono text-xs tracking-[0.08em] uppercase text-paper transition-colors hover:bg-transparent hover:text-ink"
          >
            <svg viewBox="0 0 14 14" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
              <path d="M7.17 1.56C7.56.9 8.3.5 9.07.5c.07.76-.23 1.5-.67 2.04-.43.52-1.12.93-1.83.88-.08-.73.2-1.45.6-1.86zM9.6 3.07c.86 0 1.73.46 2.3 1.26-.07.04-1.37.8-1.35 2.37.02 1.88 1.65 2.5 1.67 2.52-.02.05-.26.9-.87 1.78-.52.76-1.07 1.52-1.93 1.53-.83.02-1.1-.49-2.05-.49-.95 0-1.26.48-2.05.5-.83.02-1.44-.82-1.97-1.57C2.2 8.9 1.5 6.74 2.3 5.3c.4-.7 1.1-1.14 1.88-1.15.8-.01 1.55.54 2.04.54.49 0 1.4-.67 2.35-.62.4.02.76.11 1.03.26z"/>
            </svg>
            Download on the App Store
          </a>
        </Reveal>
      </div>

    </div>
  )
}
