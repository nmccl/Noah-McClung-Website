import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { coffeeNav, nav } from '@/content/site'
import { useNav } from '@/lib/nav-context'
import { NavLink } from '@/components/layout/Masthead'

/** Full-screen index. On the home page the lines close over the page like a blind; here the paper simply turns black. */
export function IndexOverlay() {
  const { isOpen, close } = useNav()
  const { pathname } = useLocation()
  const items = pathname.startsWith('/apps/coffee-suite') ? coffeeNav : nav

  useEffect(() => {
    close()
  }, [pathname, close])

  useEffect(() => {
    if (!isOpen) return
    document.documentElement.style.overflow = 'hidden'
    const main = document.querySelector('main')
    if (main) main.inert = true
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.style.overflow = ''
      if (main) main.inert = false
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, close])

  return (
    <nav
      id="index"
      aria-label="Index"
      className="fixed inset-0 z-40 flex flex-col justify-center overflow-y-auto overscroll-contain bg-black px-[var(--g)] pt-[70px] pb-[max(28px,env(safe-area-inset-bottom))] text-white transition-[opacity,visibility] duration-300"
      style={{ opacity: isOpen ? 1 : 0, visibility: isOpen ? 'visible' : 'hidden' }}
    >
      {items.map((item) => (
        <NavLink
          key={item.to}
          item={item}
          onClick={close}
          className="flex items-baseline justify-between gap-5 text-[clamp(34px,min(6.6vw,11.5vh),112px)] leading-[1.12] font-light tracking-[-0.055em] no-underline hover:font-bold focus-visible:font-bold"
        >
          {item.label}
          <span className="hidden text-right text-sm font-normal tracking-normal text-[#999] md:inline">
            {item.note}
          </span>
        </NavLink>
      ))}
    </nav>
  )
}
