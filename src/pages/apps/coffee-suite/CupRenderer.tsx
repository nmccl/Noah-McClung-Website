import { useEffect, useRef } from 'react'
import type { DrinkData } from './types'

type CupInstance = {
  set: (d: DrinkData) => void
  reveal: (d: DrinkData, opts?: { onComplete?: () => void }) => void
}
type CupClass = new (el: HTMLElement, opts?: { duration?: number }) => CupInstance

// cup.js sets window.CoffeeSuiteCup when it loads as a module script.
// We inject it as <script type="module"> to stay inside /public without
// triggering Vite's bundler (which blocks dynamic import() on public/ JS).
let _load: Promise<CupClass> | null = null

function loadCupClass(): Promise<CupClass> {
  if (_load) return _load
  _load = new Promise<CupClass>((resolve, reject) => {
    const script = document.createElement('script')
    script.type = 'module'
    script.src = '/apps/coffee-suite/assets/cup.js'
    script.onload = () => {
      type Win = typeof window & { CoffeeSuiteCup?: { LayeredCup: CupClass } }
      const cls = (window as Win).CoffeeSuiteCup?.LayeredCup
      cls ? resolve(cls) : reject(new Error('CoffeeSuiteCup not found on window'))
    }
    script.onerror = () => reject(new Error('Failed to load cup.js'))
    document.head.appendChild(script)
  })
  return _load
}

interface Props {
  drink: DrinkData
  className?: string
  duration?: number
  revealMode?: boolean
  onRevealComplete?: () => void
}

export function CupRenderer({ drink, className, duration = 600, revealMode, onRevealComplete }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const instanceRef = useRef<CupInstance | null>(null)
  const drinkRef = useRef<DrinkData>(drink)
  const onRevealCompleteRef = useRef(onRevealComplete)

  drinkRef.current = drink
  onRevealCompleteRef.current = onRevealComplete

  useEffect(() => {
    let cancelled = false

    loadCupClass()
      .then((CupClass) => {
        if (cancelled || !containerRef.current) return
        if (!instanceRef.current) {
          instanceRef.current = new CupClass(containerRef.current, { duration })
        }
        if (revealMode) {
          instanceRef.current.reveal(drinkRef.current, {
            onComplete: () => onRevealCompleteRef.current?.(),
          })
        } else {
          instanceRef.current.set(drinkRef.current)
        }
      })
      .catch(() => {
        // cup failed to load — container stays empty, not a hard error
      })

    return () => {
      cancelled = true
    }
    // duration only matters on first construction; omit from deps intentionally.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [drink, revealMode])

  return <div ref={containerRef} className={className} />
}
