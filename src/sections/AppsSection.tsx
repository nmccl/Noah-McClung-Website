import { Link } from 'react-router-dom'
import { Rule } from '@/components/editorial/Rule'
import { Kicker } from '@/components/editorial/Kicker'
import { Reveal } from '@/components/editorial/Reveal'

const apps = [
  {
    id: 'coffee-suite',
    name: 'Coffee Suite',
    tagline: 'Brewed to order.',
    platform: 'iOS',
    year: '2025',
    href: '/apps/coffee-suite',
    fullLoad: true,
  },
  {
    id: 'dynamic-stats',
    name: 'Dynamic Stats',
    tagline: 'Analytics, right in your Island.',
    platform: 'iOS',
    year: '2026',
    href: '/apps/dynamic-stats',
    fullLoad: false,
  },
]

function AppTile({ app, delay }: { app: (typeof apps)[number]; delay: number }) {
  const inner = (
    <div className="group relative flex h-full flex-col justify-between p-8 md:p-10 transition-colors duration-300 hover:bg-ink hover:text-paper min-h-[260px]">
      <span className="absolute top-4 left-4 h-3 w-3 border-t border-l border-line-strong transition-colors duration-300 group-hover:border-paper/20" />
      <span className="absolute top-4 right-4 h-3 w-3 border-t border-r border-line-strong transition-colors duration-300 group-hover:border-paper/20" />
      <span className="absolute bottom-4 left-4 h-3 w-3 border-b border-l border-line-strong transition-colors duration-300 group-hover:border-paper/20" />
      <span className="absolute bottom-4 right-4 h-3 w-3 border-b border-r border-line-strong transition-colors duration-300 group-hover:border-paper/20" />

      <span className="font-mono text-xs tracking-[0.1em] text-mute uppercase transition-colors duration-300 group-hover:text-paper/40">
        {app.platform} · {app.year}
      </span>

      <div>
        <h3 className="font-mono text-3xl md:text-4xl font-medium tracking-tighter text-ink leading-none mb-3 transition-colors duration-300 group-hover:text-paper">
          {app.name}
        </h3>
        <p className="font-mono text-xs tracking-[0.06em] text-mute transition-colors duration-300 group-hover:text-paper/40">
          {app.tagline}
        </p>
      </div>

      <span className="font-mono text-xs tracking-[0.08em] uppercase text-paper opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
        View app →
      </span>
    </div>
  )

  return (
    <Reveal delay={delay} y={16}>
      {app.fullLoad ? (
        <a href={app.href} className="block h-full">{inner}</a>
      ) : (
        <Link to={app.href} className="block h-full">{inner}</Link>
      )}
    </Reveal>
  )
}

export function AppsSection() {
  return (
    <section className="px-[var(--gutter)] py-[var(--rhythm-sm)]">
      <Rule className="mb-8" />
      <Kicker number="01" label="Apps" className="mb-10" />

      <div className="grid grid-cols-1 gap-px border border-line bg-line md:grid-cols-2">
        {apps.map((app, i) => (
          <div key={app.id} className="bg-paper">
            <AppTile app={app} delay={i * 0.08} />
          </div>
        ))}
      </div>
    </section>
  )
}
