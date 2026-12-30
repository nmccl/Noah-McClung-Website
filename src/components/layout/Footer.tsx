import { Link, useLocation } from 'react-router-dom'
import { site } from '@/content/site'

const socials = [
  ['GitHub', site.links.github],
  ['X', site.links.x],
  ['Instagram', site.links.instagram],
  ['YouTube', site.links.youtube],
] as const

/** The home page's closing contact section, repeated at the foot of every page. */
export function Footer() {
  const { pathname } = useLocation()

  if (pathname.startsWith('/apps/coffee-suite')) {
    return (
      <footer className="mt-[clamp(72px,12vw,180px)] flex flex-wrap justify-between gap-4 border-t border-black px-[var(--g)] pt-5 pb-7 text-[13px]">
        <span>
          Made by <a href="/">Noah McClung</a>, Las Vegas, NV
        </span>
        <span className="flex flex-wrap gap-x-6 gap-y-1">
          <a href="/apps/coffee-suite" className="no-underline hover:font-bold">
            Coffee Suite
          </a>
          <Link to="/apps/coffee-suite/releases" className="no-underline hover:font-bold">
            Releases
          </Link>
          <Link to="/apps/coffee-suite/privacy" className="no-underline hover:font-bold">
            Privacy
          </Link>
          <Link to="/apps/coffee-suite/terms" className="no-underline hover:font-bold">
            Terms
          </Link>
          <a href={`mailto:${site.email}?subject=Coffee%20Suite`} className="no-underline hover:font-bold">
            Support
          </a>
        </span>
      </footer>
    )
  }

  return (
    <footer className="mt-[clamp(96px,16vw,240px)] px-[var(--g)] pb-7">
      <h2 className="max-w-[17ch] text-[clamp(38px,5.6vw,104px)] leading-[0.98] font-light tracking-[-0.055em] text-balance">
        Building in Las Vegas. Open to working with&nbsp;you.
      </h2>
      <div className="mt-[30px] flex flex-wrap items-end justify-between gap-x-[30px] gap-y-[18px]">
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
