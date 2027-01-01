import type { NavItem } from '@/content/site'

/** An app with its own pages on the site: they carry the app's name in the masthead, index and footer. */
export type AppSite = {
  name: string
  /** The app's static landing page; links to it are full page loads. */
  home: string
  /** Subject line for support and contact email. */
  subject: string
  /** The full-screen index. */
  nav: NavItem[]
  /** The footer's links, after the app's own name. */
  links: NavItem[]
}

export const apps = {
  coffeeSuite: {
    name: 'Coffee Suite',
    home: '/apps/coffee-suite',
    subject: 'Coffee Suite',
    nav: [
      { label: 'Noah McClung', note: 'Home', to: '/', external: true },
      { label: 'Releases', note: 'What’s new', to: '/apps/coffee-suite/releases' },
      { label: 'Privacy', note: 'Nothing collected', to: '/apps/coffee-suite/privacy' },
      { label: 'Terms', note: 'Terms of use', to: '/apps/coffee-suite/terms' },
    ],
    links: [
      { label: 'Releases', note: '', to: '/apps/coffee-suite/releases' },
      { label: 'Privacy', note: '', to: '/apps/coffee-suite/privacy' },
      { label: 'Terms', note: '', to: '/apps/coffee-suite/terms' },
    ],
  },
  dynamicStats: {
    name: 'Dynamic Stats',
    home: '/work/dynamic-stats',
    subject: 'Dynamic Stats',
    nav: [
      { label: 'Noah McClung', note: 'Home', to: '/', external: true },
      { label: 'Updates', note: 'What’s new', to: '/work/dynamic-stats/updates' },
      { label: 'Privacy', note: 'No accounts, no tracking', to: '/work/dynamic-stats/privacy' },
      { label: 'Terms', note: 'Terms of use', to: '/work/dynamic-stats/terms' },
    ],
    links: [
      { label: 'Updates', note: '', to: '/work/dynamic-stats/updates' },
      { label: 'Privacy', note: '', to: '/work/dynamic-stats/privacy' },
      { label: 'Terms', note: '', to: '/work/dynamic-stats/terms' },
    ],
  },
} satisfies Record<string, AppSite>

export type AppKey = keyof typeof apps

/** The app whose pages this path belongs to, if any. */
export function appFor(pathname: string): AppSite | null {
  for (const app of Object.values(apps)) {
    if (pathname.startsWith(app.home + '/')) return app
  }
  return null
}
