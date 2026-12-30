import { Rule } from '@/components/editorial/Rule'
import { Reveal } from '@/components/editorial/Reveal'
import { work } from '@/content/work'

export function NowWorkingOn() {
  const featured = work[0]
  const href = `/apps/${featured.slug}`

  return (
    <section className="px-[var(--gutter)] pb-[var(--rhythm-sm)]">
      <Rule />
      <Reveal y={0} amount={0.15}>
        <a href={href} className="group block relative py-14 md:py-20">

          {/* Live status dot + label */}
          <div className="mb-10 md:mb-16 flex items-center gap-3">
            <span className="relative flex h-1.5 w-1.5 shrink-0">
              <span className="animate-ping absolute inset-0 rounded-full bg-ink opacity-30" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-ink" />
            </span>
            <span className="font-mono text-xs tracking-[0.12em] text-mute uppercase">
              Now working on
            </span>
          </div>

          {/* App name — big display mono, two lines */}
          <h2
            className="font-mono font-medium tracking-tighter text-ink leading-[0.88] transition-opacity duration-500 group-hover:opacity-70"
            style={{ fontSize: 'clamp(3.5rem, 10vw, 11rem)' }}
          >
            {featured.title.split(' ').map((word, i) => (
              <span key={i} className="block">{word}</span>
            ))}
          </h2>

          {/* Footer row */}
          <div className="mt-10 md:mt-16 flex items-end justify-between gap-6 border-t border-line pt-6">
            <div className="flex flex-col gap-1">
              <p className="font-mono text-xs tracking-[0.1em] text-mute uppercase">
                {featured.category} · {featured.year}
              </p>
              <p className="font-mono text-xs tracking-[0.06em] text-ink/50">
                {featured.tagline}
              </p>
            </div>
            <span className="shrink-0 font-mono text-xs tracking-[0.08em] uppercase text-mute translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
              View app →
            </span>
          </div>

          {/* Corner marks */}
          <span className="absolute top-6 left-0 h-4 w-4 border-t border-l border-line-strong" />
          <span className="absolute top-6 right-0 h-4 w-4 border-t border-r border-line-strong" />
          <span className="absolute bottom-6 left-0 h-4 w-4 border-b border-l border-line-strong" />
          <span className="absolute bottom-6 right-0 h-4 w-4 border-b border-r border-line-strong" />

        </a>
      </Reveal>
    </section>
  )
}
