declare module '/apps/coffee-suite/assets/cup.js' {
  import type { DrinkData } from './types'

  export class LayeredCup {
    constructor(element: HTMLElement, options?: { duration?: number })
    set(drink: DrinkData): void
    reveal(drink: DrinkData, options?: { onComplete?: () => void }): void
  }

  export function layout(drink: DrinkData): object
  export function svg(drink: DrinkData, uid?: string): string
}
