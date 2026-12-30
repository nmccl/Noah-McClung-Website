import { type ReactNode, useEffect } from 'react'
import { Link } from 'react-router-dom'

const BASE = '/apps/coffee-suite'
const APP_STORE_URL = 'https://apps.apple.com/app/id_COFFEE_SUITE_APP_ID'

interface LayoutProps {
  children: ReactNode
  title?: string
}

export function CoffeeLayout({ children, title }: LayoutProps) {
  useEffect(() => {
    const prev = document.title
    if (title) document.title = title
    return () => {
      document.title = prev
    }
  }, [title])

  return (
    <div className="cs-page min-h-screen">
      <main>{children}</main>

      <footer
        className="border-t-2 mt-24"
        style={{ borderColor: 'var(--ink)' }}
      >
        <div
          className="px-6 py-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
          style={{ maxWidth: 1200, margin: '0 auto' }}
        >
          <span
            className="font-mono text-xs tracking-[0.1em] uppercase"
            style={{ color: 'var(--mute)', fontFamily: "'JetBrains Mono', monospace" }}
          >
            Made by Noah McClung&nbsp;&nbsp;&nbsp;Las Vegas, NV
          </span>
          <div className="flex flex-col gap-2 md:items-end">
            <span
              className="font-mono text-xs tracking-[0.1em] uppercase"
              style={{ color: 'var(--mute)', fontFamily: "'JetBrains Mono', monospace" }}
            >
              © 2026 Noah McClung
            </span>
            <div className="flex gap-5">
              {[
                { label: 'Privacy', to: `${BASE}/privacy` },
                { label: 'Terms', to: `${BASE}/terms` },
                { label: 'Support', to: '/contact' },
                { label: 'App Store', href: APP_STORE_URL },
              ].map((l) =>
                'href' in l ? (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-xs tracking-[0.1em] uppercase hover:opacity-100 opacity-50 transition-opacity"
                    style={{ color: 'var(--ink)', fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {l.label}
                  </a>
                ) : (
                  <Link
                    key={l.label}
                    to={l.to}
                    className="font-mono text-xs tracking-[0.1em] uppercase hover:opacity-100 opacity-50 transition-opacity"
                    style={{ color: 'var(--ink)', fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {l.label}
                  </Link>
                ),
              )}
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
