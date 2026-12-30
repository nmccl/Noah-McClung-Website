export const site = {
  name: 'Noah McClung',
  role: 'Indie Developer',
  location: 'Las Vegas, NV',
  founded: 2026,
  email: 'noah_mcclung@icloud.com',
  links: {
    github: 'https://github.com/nmccl',
    x: 'https://x.com/imnoahmcclung',
    instagram: 'https://instagram.com/imnoahmcclung',
    youtube: 'https://youtube.com/@imnoah-mcclung',
  },
} as const

export type NavItem = {
  label: string
  note: string
  to: string
  /** Leaves the React app: the home page and Coffee Suite are static pages. */
  external?: boolean
}

/** The full-screen index, matching the one on the home page. */
export const nav: NavItem[] = [
  { label: 'Work', note: 'Apps', to: '/work' },
  { label: 'Writing', note: 'Notes on building software', to: '/writing' },
  { label: 'About', note: 'Noah', to: '/about' },
  { label: 'Contact', note: 'An email away', to: '/#contact', external: true },
]

export const coffeeNav: NavItem[] = [
  { label: 'Noah McClung', note: 'Home', to: '/', external: true },
  { label: 'Releases', note: 'What’s new', to: '/apps/coffee-suite/releases' },
  { label: 'Privacy', note: 'Nothing collected', to: '/apps/coffee-suite/privacy' },
  { label: 'Terms', note: 'Terms of use', to: '/apps/coffee-suite/terms' },
]
