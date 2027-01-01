import { useLocation } from 'react-router-dom'
import { site } from '@/content/site'
import { appFor } from '@/content/apps'
import { NavLink } from '@/components/layout/Masthead'

const socials = [
  ['GitHub', site.links.github],
  ['X', site.links.x],
  ['Instagram', site.links.instagram],
  ['YouTube', site.links.youtube],
] as const

/** The home page's closing contact section, repeated at the foot of every page. */
export function Footer() {
  const { pathname } = useLocation()

  const app = appFor(pathname)
  if (app) {
    return (
      <footer className="mt-[clamp(72px,12vw,180px)] flex flex-wrap justify-between gap-4 border-t border-black px-[var(--g)] pt-5 pb-[max(28px,env(safe-area-inset-bottom))] text-[13px]">
        <span>
          Made by <a href="/">Noah McClung</a>, Las Vegas, NV
        </span>
        <span className="-my-2.5 flex flex-wrap gap-x-6">
          <a href={app.home} className="py-2.5 no-underline hover:font-bold">
            {app.name}
          </a>
          {app.links.map((l) => (
            <NavLink key={l.to} item={l} className="py-2.5 no-underline hover:font-bold">
              {l.label}
            </NavLink>
          ))}
          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent(app.subject)}`}
            className="py-2.5 no-underline hover:font-bold"
          >
            Support
          </a>
        </span>
      </footer>
    )
  }

  return (
    <footer className="mt-[clamp(96px,16vw,240px)] px-[var(--g)] pb-[max(28px,env(safe-area-inset-bottom))]">
      {/* the Writing index ends on its own list, without the closing line */}
      {pathname !== '/writing' && (
        <h2 className="mb-[30px] max-w-[17ch] text-[clamp(32px,4.4vw,80px)] leading-[0.98] font-light tracking-[-0.055em] text-balance">
          Building in Las Vegas. Open to working with&nbsp;you.
        </h2>
      )}
      <div className="flex flex-wrap items-end justify-between gap-x-[30px] gap-y-[18px]">
        <a
          href={`mailto:${site.email}`}
          className="py-2 text-[clamp(17px,1.7vw,26px)] decoration-1 underline-offset-[6px] hover:font-bold"
        >
          {site.email}
        </a>
        <div className="flex flex-wrap gap-x-[26px] gap-y-1">
          {socials.map(([label, href]) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" className="py-2.5 no-underline hover:font-bold">
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
