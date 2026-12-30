import { Rule } from '@/components/editorial/Rule'
import { Reveal } from '@/components/editorial/Reveal'
import { site } from '@/content/site'

export function AboutTeaser() {
  return (
    <section className="px-[var(--gutter)] py-[var(--rhythm-sm)]">
      <Rule className="mb-8" />

      {/* Section label */}
      <div className="mb-10 flex items-baseline justify-between">
        <span className="font-mono text-xs tracking-[0.12em] text-mute uppercase">About</span>
        <span className="font-mono text-xs text-mute">03</span>
      </div>

      {/* Display name */}
      <Reveal y={16} amount={0.15}>
        <div
          className="font-mono font-medium tracking-tighter text-ink leading-[0.88] mb-14 md:mb-18"
          style={{ fontSize: 'clamp(3rem, 8vw, 9rem)' }}
        >
          <span className="block">Noah</span>
          <span className="block">McClung</span>
        </div>
      </Reveal>

      {/* Mono facts row */}
      <Reveal delay={0.1} y={12}>
        <div className="mb-14 flex flex-wrap gap-x-10 gap-y-5 border-t border-b border-line py-6">
          {[
            { label: 'Role', value: 'Indie Developer' },
            { label: 'Platform', value: 'Apple Platforms' },
            { label: 'Based', value: site.location },
            { label: 'Also', value: 'Photography · Barista · Content' },
          ].map(({ label, value }) => (
            <div key={label}>
              <p className="font-mono text-xs tracking-[0.1em] text-mute uppercase mb-1">{label}</p>
              <p className="font-mono text-xs text-ink">{value}</p>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Bio */}
      <div className="grid grid-cols-4 gap-x-[var(--gutter)] gap-y-8 md:grid-cols-12">
        <Reveal className="col-span-4 md:col-span-6" delay={0.15} y={16}>
          <p className="font-serif text-lg leading-[1.45] text-ink/80 italic">
            Self-taught developer building for Apple platforms — with a standing interest in
            photography, video, music, and writing on the side.
          </p>
        </Reveal>

        <div className="col-span-4 md:col-span-5 md:col-start-8 space-y-5">
          <Reveal delay={0.2} y={16}>
            <p className="font-sans text-sm leading-[1.65] text-ink/70">
              I got into coding because I wanted to create things. What started as curiosity became
              years in Xcode — learning Swift, SwiftUI, designing interfaces, and turning ideas into
              real products people can download.
            </p>
          </Reveal>
          <Reveal delay={0.25} y={16}>
            <p className="font-sans text-sm leading-[1.65] text-ink/70">
              These days I build for the Apple ecosystem, but I'm just as interested in everything
              around the code — product, marketing, branding, and why someone chooses one thing over
              another. I'm a part-time barista too, so there's a reasonable chance I'm making
              coffee when I'm not writing code.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
