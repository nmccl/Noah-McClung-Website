import { useEffect, useState } from 'react'

const GLYPHS = '—|/\\-+=:'

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** Letters flip through dashes and slashes before settling, as on the home page. */
export function useScramble(text: string) {
  const [out, setOut] = useState(text)
  useEffect(() => {
    if (calm()) return
    let f = 0
    let raf = 0
    const go = () => {
      f++
      setOut(
        [...text]
          .map((c, i) => (f > i * 1.6 + 5 || c === ' ' ? c : GLYPHS[(f + i * 3) % 8]))
          .join(''),
      )
      if (f < text.length * 1.6 + 6) raf = requestAnimationFrame(go)
    }
    go()
    return () => cancelAnimationFrame(raf)
  }, [text])
  return calm() ? text : out
}
