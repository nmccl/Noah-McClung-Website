export type WorkItem = {
  number: string
  slug: string
  category: string
  title: string
  tagline: string
  description: string
  year: number
  url: string
  /** What the outbound link is called on the project page. */
  linkLabel: string
  /** Set when the project has its own page outside /work, e.g. a static app site. */
  href?: string
  /** Shown on the project page: tall phone screens, wide screenshots, or a single icon. */
  gallery: { kind: 'phone' | 'wide' | 'icon'; images: { src: string; alt: string }[] }
  pillars: { title: string; description: string }[]
}

export const work: WorkItem[] = [
  {
    number: '01',
    slug: 'dynamic-stats',
    // a static page (public/work/dynamic-stats/index.html), so links to it are full page loads
    href: '/work/dynamic-stats',
    linkLabel: 'Landing page',
    gallery: {
      kind: 'phone',
      images: [1, 2, 3, 4, 5].map((n) => ({
        src: `/images/dynamic-stats/screenshot-${n}.png`,
        alt: `Dynamic Stats screen ${n}`,
      })),
    },
    category: 'iOS',
    title: 'Dynamic Stats',
    tagline: 'Analytics, right in your Island.',
    url: '/work/dynamic-stats',
    description:
      'Dynamic Stats puts live numbers on your phone the moment you ship. YouTube views, App Store downloads, Instagram and TikTok metrics, and more, tracked automatically in the Dynamic Island, Lock Screen, and StandBy without ever opening the app.',
    year: 2026,
    pillars: [
      {
        title: 'Live',
        description:
          'Your metrics in the Dynamic Island, Lock Screen, and StandBy — updated every five minutes without touching the app.',
      },
      {
        title: 'Automatic',
        description:
          'Tracking starts the moment you publish. No dashboard to configure, no session to start.',
      },
      {
        title: 'Integrated',
        description:
          'Four platforms out of the box: YouTube, App Store Connect, Hacker News, and GitHub.',
      },
    ],
  },
  {
    number: '02',
    slug: 'coffee-suite',
    category: 'iOS',
    title: 'Coffee Suite',
    tagline: 'Brewed to order.',
    url: 'https://apps.apple.com/app/id_COFFEE_SUITE_APP_ID',
    linkLabel: 'App Store',
    href: '/apps/coffee-suite',
    gallery: { kind: 'icon', images: [] },
    description:
      'Coffee Suite picks your drink, shows you exactly what is in the cup, and walks you through making it. Seventeen classic drinks, five brew methods, a café journal and a bean log. No account, no ads, no tracking.',
    year: 2026,
    pillars: [
      { title: 'Today', description: 'A drink printed every morning, as a café ticket.' },
      { title: 'Menu', description: 'Seventeen drinks, each with a recipe that fills layer by layer.' },
      { title: 'Brew', description: 'Pour over, French press, AeroPress, moka pot, espresso.' },
    ],
  },
  {
    number: '03',
    slug: 'preflight',
    linkLabel: 'pre-flight.info',
    gallery: {
      kind: 'wide',
      images: [1, 2, 3, 4, 5].map((n) => ({
        src: `/images/preflight/screenshot-${n}.jpg`,
        alt: `PreFlight screenshot ${n}`,
      })),
    },
    category: 'Software',
    title: 'PreFlight',
    tagline: 'Know before you submit.',
    url: 'https://www.pre-flight.info',
    description:
      "PreFlight is a virtual App Review engineer. It reads a macOS or iOS project the way Apple's own reviewers would, and answers one question before you do: if this were reviewed today, what would get flagged?",
    year: 2026,
    pillars: [
      {
        title: 'Configuration',
        description:
          'Deterministic checks against build settings, bundle configuration, the privacy manifest, and App Store Connect metadata.',
      },
      {
        title: 'Experience',
        description:
          'Whether the app behaves like a polished Apple application — navigation, accessibility, device support, onboarding.',
      },
      {
        title: 'Compliance',
        description:
          'The patterns App Review actually flags: subscription disclosures, demo accounts, broken links, permission timing.',
      },
    ],
  },
  {
    number: '04',
    slug: 'onefocus',
    linkLabel: 'onefocus.info',
    gallery: { kind: 'icon', images: [{ src: '/images/onefocus/icon.png', alt: 'OneFocus app icon' }] },
    category: 'iOS · macOS',
    title: 'OneFocus',
    tagline: 'A cleaner way to get things done.',
    url: 'https://www.onefocus.info',
    description:
      'OneFocus brings tasks, focus sessions, clipboard history, and quick notes into one minimal app. A generous free tier is included; Pro unlocks unlimited everything, streak tracking, custom themes, and seamless sync across Mac and iPhone.',
    year: 2026,
    pillars: [
      {
        title: 'Tasks',
        description:
          'Capture, prioritize, and track what matters — with reminders, drag-and-drop ordering, and recurring tasks.',
      },
      {
        title: 'Focus',
        description:
          'Stay in flow with a customizable timer. Track streaks and see your productivity trends over time.',
      },
      {
        title: 'Sync',
        description:
          'Tasks, notes, and clipboard history stay perfectly in sync across your Mac and iPhone — automatically.',
      },
    ],
  },
  {
    number: '05',
    slug: 'haze',
    linkLabel: 'hazeos.info',
    gallery: { kind: 'icon', images: [{ src: '/images/haze/icon.png', alt: 'Haze app icon' }] },
    category: 'iOS',
    title: 'Haze',
    tagline: 'Immersive Weather',
    url: 'https://hazeos.info',
    description:
      'Haze is a minimalistic weather app that trades data overload for a calm, visually immersive experience. Real-time conditions, thoughtfully presented.',
    year: 2025,
    pillars: [
      {
        title: 'Calm',
        description:
          'A relaxing interface that surfaces what you need and hides the rest — no clutter, no noise.',
      },
      {
        title: 'Elegant',
        description:
          'Refined aesthetics with purposeful visual choices at every detail.',
      },
      {
        title: 'Immersive',
        description:
          'An engaging experience that draws you into the current conditions rather than just reporting them.',
      },
    ],
  },
  {
    number: '06',
    slug: 'pomodorofocus',
    linkLabel: 'Open the timer',
    gallery: {
      kind: 'wide',
      images: [
        {
          src: '/images/Pomodoro/screenshot.png',
          alt: 'PomodoroFocus, a browser-based Pomodoro timer with ambient music and task tracking',
        },
      ],
    },
    category: 'Web',
    title: 'PomodoroFocus',
    tagline: 'Stay in the zone.',
    url: 'https://web-pomodorofocus.netlify.app',
    description:
      'PomodoroFocus is a browser-based Pomodoro timer built for deep work. Customizable intervals, ambient music from lo-fi beats to nature sounds, and lightweight task tracking — all without leaving the tab.',
    year: 2025,
    pillars: [
      {
        title: 'Timer',
        description:
          'Flexible Pomodoro, short break, and long break durations you can tune to your own rhythm.',
      },
      {
        title: 'Ambiance',
        description:
          'Background music — lo-fi, classical, jazz, nature sounds — keeps distraction at bay without switching off your brain.',
      },
      {
        title: 'Tasks',
        description:
          'Lightweight task list so every session has a clear purpose.',
      },
    ],
  },
]
