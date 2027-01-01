import { useEffect, useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import type { NavItem } from '@/content/site'
import { useNav } from '@/lib/nav-context'
import { useScramble } from '@/lib/scramble'

/** A nav target: a client-side route, or a full page load for the static pages. */
export function NavLink({
  item,
  className,
  children,
  onClick,
}: {
  item: Pick<NavItem, 'to' | 'external'>
  className?: string
  children: ReactNode
  onClick?: () => void
}) {
  return item.external ? (
    <a href={item.to} className={className} onClick={onClick}>
      {children}
    </a>
  ) : (
    <Link to={item.to} className={className} onClick={onClick}>
      {children}
    </Link>
  )
}

function useLasVegasTime() {
  const fmt = () =>
    new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Los_Angeles',
      hour: 'numeric',
      minute: '2-digit',
    }).format(new Date())
  const [t, setT] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 15_000)
    return () => clearInterval(id)
  }, [])
  return t
}

export function Masthead() {
  const { isOpen, toggle, close } = useNav()
  const { pathname } = useLocation()
  const time = useLasVegasTime()
  const label = useScramble(isOpen ? 'Close' : 'Index')
  const coffee = pathname.startsWith('/apps/coffee-suite')

  return (
    // Desktop: difference blend, so white type reads black on paper and white over the index.
    // Phones: a solid paper bar, so text scrolling up under it never collides with the nav.
    <header
      className={`fixed inset-x-0 top-0 z-50 grid grid-cols-2 items-center px-[var(--g)] pt-[max(12px,env(safe-area-inset-top))] pb-3 text-[13px] text-white mix-blend-difference transition-colors duration-300 md:grid-cols-[1fr_auto_1fr] phone:mix-blend-normal ${
        isOpen ? 'phone:bg-transparent' : 'phone:bg-white phone:text-black'
      }`}
    >
      <a
        href={coffee ? '/apps/coffee-suite' : '/'}
        onClick={close}
        className="justify-self-start py-2.5 no-underline"
      >
        {coffee ? 'Coffee Suite' : 'Noah McClung'}
      </a>
      <span className="hidden text-[#999] md:block">Las Vegas, NV&nbsp;&nbsp;{time}</span>
      <button
        type="button"
        onClick={toggle}
        aria-expanded={isOpen}
        aria-controls="index"
        className="flex min-h-11 cursor-pointer items-center gap-3 justify-self-end border-0 bg-transparent py-2.5 font-[inherit] text-inherit"
      >
        <span>{label}</span>
        <i
          aria-hidden="true"
          className="block w-[22px] border-x-0 border-solid border-current transition-[height] duration-300"
          style={
            isOpen
              ? { height: 1.5, borderTopWidth: 1.5, borderBottomWidth: 0 }
              : { height: 9, borderTopWidth: 1.5, borderBottomWidth: 1.5 }
          }
        />
      </button>
    </header>
  )
}
