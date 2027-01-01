import { useEffect, useRef } from 'react'

/**
 * A heading drawn the way the home page draws the name: the text is sliced
 * into 702 thin horizontal strokes (the Las Vegas area code), which settle
 * in from full-width rules and ripple under the pointer.
 *
 * The real text is kept in a visually hidden <h1> for screen readers and search.
 */

const N = 702
const PI = Math.PI
const FF = '"JetBrains Mono Variable", monospace'
const cl = (x: number, a = 0, b = 1) => (x < a ? a : x > b ? b : x)
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const hash = (j: number) => {
  const s = Math.sin(j * 127.1 + 11.7) * 43758.5453
  return s - Math.floor(s)
}

type Stroke = [x1: number, x2: number, y: number, pitch: number]

/** Slice whatever `draw` paints into at most N horizontal strokes, then split the longest until there are exactly N. */
function scan(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void): Stroke[] {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const x = c.getContext('2d', { willReadFrequently: true })!
  draw(x)
  const d = x.getImageData(0, 0, w, h).data
  let out: Stroke[] = []
  for (let step = 1.4; step < 30; step *= 1.05) {
    out = []
    for (let y = step / 2; y < h && out.length <= N; y += step) {
      let s = -1
      const b = (y | 0) * w
      for (let i = 0; i <= w; i++) {
        const on = i < w && d[(b + i) * 4 + 3] > 127
        if (on && s < 0) s = i
        if (!on && s >= 0) {
          if (i - s > 1) out.push([s, i, y, step])
          s = -1
        }
      }
    }
    if (out.length <= N) break
  }
  if (!out.length) out = [[0, w, h / 2, 2]]
  while (out.length < N) {
    let k = 0
    for (let i = 1; i < out.length; i++) if (out[i][1] - out[i][0] > out[k][1] - out[k][0]) k = i
    const o = out[k]
    const m = (o[0] + o[1]) / 2
    out.splice(k, 1, [o[0], m + 0.4, o[2], o[3]], [m - 0.4, o[1], o[2], o[3]])
  }
  return out
}

export function LineTitle({
  text,
  rows,
  maxSize = 0.36,
  className,
}: {
  /** Accessible heading text. */
  text: string
  /** How the text breaks into lines when drawn. Defaults to `text` on one line. */
  rows?: string[]
  /** Largest glyph size as a share of the viewport height. */
  maxSize?: number
  className?: string
}) {
  const box = useRef<HTMLDivElement>(null)
  const cv = useRef<HTMLCanvasElement>(null)
  const key = (rows ?? [text]).join('\n')

  useEffect(() => {
    const el = box.current!
    const canvas = cv.current!
    const g = canvas.getContext('2d')!
    const lines = key.split('\n')
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    let W = 0
    let H = 0
    let S: Stroke[] = []
    let raf = 0
    let T = 0
    let last = 0
    let intro = calm ? 1 : 0
    let visible = true
    let alive = true
    const mouse = { x: -999, y: -999, v: 0 }

    function size() {
      W = el.clientWidth
      // fit the longest row to the width, capped by the viewport height
      g.font = `600 100px ${FF}`
      const widest = Math.max(...lines.map((t) => g.measureText(t).width * 0.965))
      // the small viewport height: it does not change as the iPhone toolbars collapse
      const vh = Math.min(innerHeight, document.documentElement.clientHeight || innerHeight)
      const fs = Math.min((W / widest) * 100, vh * maxSize)
      const lh = fs * 0.89
      H = Math.ceil(fs * 0.8 + lh * (lines.length - 1) + fs * 0.24)
      el.style.height = H + 'px'
      const d = Math.min(devicePixelRatio || 1, 2)
      canvas.width = W * d
      canvas.height = H * d
      canvas.style.width = W + 'px'
      canvas.style.height = H + 'px'
      g.setTransform(d, 0, 0, d, 0, 0)
      S = scan(W, H, (c) => {
        c.font = `600 ${fs}px ${FF}`
        c.letterSpacing = -fs * 0.035 + 'px'
        lines.forEach((t, i) => c.fillText(t, -fs * 0.07, fs * 0.74 + i * lh))
      })
    }

    function frame(now: number) {
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016)
      last = now
      T += dt
      mouse.v *= Math.exp(-dt * 2.2)
      if (intro < 1) intro = Math.min(1, intro + dt / 1.8)
      g.clearRect(0, 0, W, H)
      g.strokeStyle = '#000'
      for (let j = 0; j < N; j++) {
        const [a, b, y, st] = S[j]
        let x = (a + b) / 2
        let w = 0.76
        let len = b - a
        if (!calm) {
          const f = Math.exp(
            -(Math.pow(Math.max(0, Math.abs(x - mouse.x) - len / 2), 2) + Math.pow(y - mouse.y, 2)) /
              (2 * 110 * 110),
          )
          x += f * Math.sin(y * 0.07 - T * 7) * 34 * (0.25 + mouse.v)
          w *= 1 - f * 0.45
        }
        let yy = y
        let al = 1
        let lw = Math.max(0.7, st * w)
        if (intro < 1) {
          // every stroke starts as a faint full-width rule and lands in place
          const lag = 0.6 * (j / N) + 0.4 * hash(j)
          const t = ease(cl(intro * 1.55 - lag * 0.55))
          const bend = (hash(j + 50) - 0.5) * 2 * Math.sin(t * PI)
          yy = mix((H * (j + 0.5)) / N, y, t) + bend * H * 0.07
          x = mix(W / 2, x, t) + bend * W * 0.05
          len = mix(W * 1.1, len, t)
          lw = mix(0.4, lw, t)
          al = mix(0.4, 1, t)
        }
        g.globalAlpha = al
        g.lineWidth = lw
        g.beginPath()
        g.moveTo(x - len / 2, yy)
        g.lineTo(x + len / 2, yy)
        g.stroke()
      }
      g.globalAlpha = 1
      // keep drawing while something moves; idle otherwise
      if (alive && visible && (intro < 1 || mouse.v > 0.01 || mouse.y > -500)) raf = requestAnimationFrame(frame)
      else raf = 0
    }
    const kick = () => {
      if (!raf && alive && visible) {
        last = performance.now()
        raf = requestAnimationFrame(frame)
      }
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const r = canvas.getBoundingClientRect()
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      const inside = y > -140 && y < H + 140
      if (!inside) {
        mouse.x = mouse.y = -999
        return
      }
      const d = Math.hypot(x - mouse.x, y - mouse.y)
      if (d < 400) mouse.v = Math.min(1.4, mouse.v + d * 0.006)
      mouse.x = x
      mouse.y = y
      kick()
    }
    const onLeave = () => {
      mouse.x = mouse.y = -999
    }
    const onResize = () => {
      // iOS fires resize whenever the address bar collapses or returns while scrolling;
      // only a change of width (rotation, window resize) should redraw the title
      if (el.clientWidth === W) return
      size()
      kick()
      if (calm) frame(performance.now())
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      kick()
    })

    document.fonts
      .load(`600 40px ${FF}`)
      .catch(() => {})
      .then(() => {
        if (!alive) return
        size()
        io.observe(el)
        addEventListener('resize', onResize)
        addEventListener('pointermove', onMove)
        document.addEventListener('pointerleave', onLeave)
        kick()
      })

    return () => {
      alive = false
      cancelAnimationFrame(raf)
      io.disconnect()
      removeEventListener('resize', onResize)
      removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [key, maxSize])

  return (
    <div ref={box} className={className} style={{ position: 'relative', minHeight: 40 }}>
      <h1 className="sr">{text}</h1>
      <canvas ref={cv} aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0 }} />
    </div>
  )
}

