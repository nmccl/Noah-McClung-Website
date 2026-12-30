import { work } from '@/content/work'
import { ProjectPage } from '@/pages/work/Project'

const surfaces = [
  {
    label: 'Dynamic Island',
    heading: 'Always in motion.',
    body: 'A Live Activity shows your latest numbers in the Dynamic Island, compact or expanded, updated every five minutes without opening the app.',
    image: '/images/apps/dynamic-stats/mockups/device-dynamic-island.png',
  },
  {
    label: 'Lock Screen',
    heading: 'No unlock required.',
    body: 'A permanent widget sits on your Lock Screen. During a session a Live Activity replaces it with the full picture: metrics, sparkline and elapsed time, for up to eight hours.',
    image: '/images/apps/dynamic-stats/mockups/device-lock-screen.png',
  },
  {
    label: 'StandBy',
    heading: 'Readable from across the room.',
    body: 'While your iPhone charges sideways, StandBy fills the screen with your live numbers in large, glanceable type.',
    image: '/images/apps/dynamic-stats/mockups/device-insights.png',
  },
]

const islands = [
  { src: '/images/apps/dynamic-stats/live-activity/island-minimal.png', label: 'Minimal', w: '14%' },
  { src: '/images/apps/dynamic-stats/live-activity/island-compact.png', label: 'Compact', w: '62%' },
  { src: '/images/apps/dynamic-stats/live-activity/island-expanded.png', label: 'Expanded', w: '100%' },
  { src: '/images/apps/dynamic-stats/live-activity/island-expanded-hackernews.png', label: 'Hacker News', w: '100%' },
]

const platforms = [
  'YouTube', 'Instagram', 'TikTok', 'X', 'RevenueCat', 'Shopify', 'Stripe',
  'Mailchimp', 'Loops', 'Product Hunt', 'PostHog', 'App Store Connect', 'GitHub', 'Hacker News',
]

const plans = [
  { name: 'Free', total: 'Free', items: ['Live count in the app', 'Home Screen widget', 'Lock Screen widget', 'One platform'] },
  {
    name: 'Pro',
    total: 'In-app',
    items: ['Everything in Free', 'Live Lock Screen tracking', 'Starts when you publish', 'Every platform and account', 'Insights'],
  },
]

/** /work/dynamic-stats and /apps/dynamic-stats: the project page, with the app's full story. */
export function DynamicStats() {
  const project = work.find((p) => p.slug === 'dynamic-stats')!

  return (
    <ProjectPage project={project}>
      <section className="sec">
        <div className="split items-start">
          <h2 className="h2">Everywhere you look.</h2>
          <p className="lead">
            Your stats don’t stay inside the app. They follow you to the Dynamic Island, Lock Screen and StandBy, all
            day, automatically.
          </p>
        </div>
        <ol className="mt-[clamp(40px,6vw,88px)] grid gap-x-[var(--g)] gap-y-14 md:grid-cols-3">
          {surfaces.map((s, i) => (
            <li key={s.label}>
              <img src={s.image} alt={`Dynamic Stats on the ${s.label}`} loading="lazy" className="mx-auto block w-[78%]" />
              <div className="label mt-6 border-b border-black">
                <span>{String(i + 1).padStart(2, '0')}</span>
                <span className="dim">{s.label}</span>
              </div>
              <h3 className="mt-3 text-[clamp(22px,2vw,30px)] leading-[1.15] font-light tracking-[-0.04em]">{s.heading}</h3>
              <p className="mt-2">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="sec">
        <div className="split items-start">
          <h2 className="h2">Live Activity.</h2>
          <p className="lead">The island shows up on its own. Compact when you’re busy, expanded when you need the full picture.</p>
        </div>
        <ul className="mt-[clamp(40px,6vw,88px)] grid gap-px bg-black p-px md:grid-cols-2">
          {islands.map((img) => (
            <li key={img.label} className="flex flex-col justify-between gap-6 bg-black p-[clamp(18px,3vw,40px)] text-white">
              <span className="small text-[#999]">{img.label}</span>
              <img src={img.src} alt={`Dynamic Island, ${img.label.toLowerCase()}`} loading="lazy" className="block self-center" style={{ width: img.w }} />
            </li>
          ))}
        </ul>
      </section>

      <section className="sec">
        <div className="label border-b border-black">
          <span>Platforms</span>
          <span className="dim">{platforms.length} and counting</span>
        </div>
        <p className="mt-6 text-[clamp(28px,4.2vw,68px)] leading-[1.08] font-light tracking-[-0.05em] text-balance">
          {platforms.map((p, i) => (
            <span key={p}>
              {p}
              {i < platforms.length - 1 && <span className="dim"> / </span>}
            </span>
          ))}
        </p>
        <p className="dim mt-6">Connect once and walk away.</p>
      </section>

      <section className="sec split items-start">
        <div>
          <h2 className="h2">Free forever. Pro when you’re ready.</h2>
          <p className="mt-6 max-w-[40ch]">Start for free. No account required.</p>
          <a className="btn on mt-8" href={project.url} target="_blank" rel="noreferrer">
            {project.linkLabel} <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="grid gap-10 sm:grid-cols-2">
          {plans.map((plan) => (
            <div key={plan.name} className="tk">
              <div className="dim">
                <span>Dynamic Stats</span>
                <span>{plan.name}</span>
              </div>
              <hr />
              {plan.items.map((item) => (
                <div key={item}>
                  <span>{item}</span>
                  <span aria-hidden="true">✓</span>
                </div>
              ))}
              <hr />
              <div className="t">
                <span>{plan.name}</span>
                <span>{plan.total}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </ProjectPage>
  )
}
