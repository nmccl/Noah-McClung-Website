// Coffee Suite: the layered cup, for the web.
// A dependency-free port of LayeredCup.swift. Draws a drink's vessel, layers (to scale),
// line-art fills and labeled callouts as SVG, and morphs between drinks.
//
//   <div id="cup"></div>
//   <script type="module">
//     import { LayeredCup } from "./assets/cup.js";
//     const drinks = await (await fetch("./assets/drinks.json")).json();
//     const cup = new LayeredCup(document.querySelector("#cup"));
//     cup.set(drinks.find(d => d.name === "Latte"));          // later: cup.set(otherDrink) to morph
//   </script>
//
// Colors come from CSS custom properties, so light and dark mode work automatically:
//   --ink (#0D0D0C), --paper (#F8F7F4), --mute (#6F6E69), --raised (#FFFFFF)

const PROFILES = {
  demitasse: { w: 80, h: 60, taper: 0.6, belly: 0.9, base: 0, handle: 1, saucer: 1, reach: 0.3 },
  gibraltar: { w: 78, h: 94, taper: 0.88, belly: 0.1, base: 10, handle: 0, saucer: 0, reach: 0.25 },
  smallCup: { w: 120, h: 82, taper: 0.58, belly: 0.85, base: 0, handle: 1, saucer: 1, reach: 0.3 },
  cup: { w: 148, h: 106, taper: 0.56, belly: 0.85, base: 0, handle: 1, saucer: 1, reach: 0.27 },
  mug: { w: 112, h: 132, taper: 0.96, belly: 0.12, base: 0, handle: 1, saucer: 0, reach: 0.26 },
  tallGlass: { w: 96, h: 196, taper: 0.8, belly: 0.1, base: 12, handle: 0, saucer: 0, reach: 0.25 },
};

const WIDTH = 320;
const HEIGHT = 266; // tall enough for the tall glass and its straw; every vessel sits on the same baseline
const BOTTOM = HEIGHT - 22;
const WALL = 3;
const LABEL_X = 200;
const GAP = 19;
const PAD = 34; // room on the left for handles and saucers, which reach past the canvas edge

// MARK: Geometry

function curve(rect, taper, belly) {
  const inset = (rect.w * (1 - taper)) / 2;
  const start = { x: rect.x, y: rect.y };
  const end = { x: rect.x + inset, y: rect.y + rect.h };
  const mix = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
  const s1 = mix(start, end, 1 / 3), s2 = mix(start, end, 2 / 3);
  const b1 = { x: rect.x, y: rect.y + rect.h * 0.6 };
  const b2 = { x: end.x - inset * 0.7, y: rect.y + rect.h };
  return { rect, start, end, c1: mix(s1, b1, belly), c2: mix(s2, b2, belly) };
}

function point(c, t) {
  const u = 1 - t, a = u * u * u, b = 3 * u * u * t, d = 3 * u * t * t, e = t * t * t;
  return {
    x: a * c.start.x + b * c.c1.x + d * c.c2.x + e * c.end.x,
    y: a * c.start.y + b * c.c1.y + d * c.c2.y + e * c.end.y,
  };
}

function leftX(c, y) {
  let prev = point(c, 0);
  for (let i = 1; i <= 32; i++) {
    const next = point(c, i / 32);
    if (next.y >= y) {
      const span = next.y - prev.y;
      return prev.x + (next.x - prev.x) * (span > 0 ? (y - prev.y) / span : 0);
    }
    prev = next;
  }
  return c.end.x;
}

const rightX = (c, y) => c.rect.x + c.rect.w - (leftX(c, y) - c.rect.x);

function cupPath(rect, taper, belly, closed) {
  const c = curve(rect, taper, belly);
  const m = (p) => ({ x: rect.x + rect.w - (p.x - rect.x), y: p.y });
  const P = (p) => `${p.x.toFixed(2)} ${p.y.toFixed(2)}`;
  let d = closed ? `M${P(c.start)}` : `M${rect.x - 5} ${rect.y}L${P(c.start)}`;
  d += `C${P(c.c1)} ${P(c.c2)} ${P(c.end)}L${P(m(c.end))}C${P(m(c.c2))} ${P(m(c.c1))} ${P(m(c.start))}`;
  d += closed ? "Z" : `L${rect.x + rect.w + 5} ${rect.y}`;
  return d;
}

/** Every measurement for one drink, as plain numbers so two layouts can be blended. */
export function layout(drink) {
  const p = PROFILES[drink.vessel] ?? PROFILES.cup;
  const rect = { x: 96 - p.w / 2, y: BOTTOM - p.h, w: p.w, h: p.h };
  const interiorBottom = rect.y + rect.h - WALL - p.base;
  const interiorHeight = interiorBottom - rect.y;
  const total = drink.layers.reduce((s, l) => s + l.ounces, 0);
  const fill = total > 0 ? Math.min(total / drink.capacity + (drink.iced ? 0.25 : 0), 0.9) : 0;
  const liquid = interiorHeight * fill;
  const c = curve(rect, p.taper, p.belly);

  const seen = {};
  let y = interiorBottom;
  const layers = drink.layers.map((l) => {
    const h = Math.max((l.ounces / total) * liquid, 6);
    const n = (seen[l.kind] = (seen[l.kind] ?? -1) + 1);
    const layer = { id: l.kind + n, kind: l.kind, name: l.name, y: y - h, h, o: 1 };
    y -= h;
    return layer;
  });
  const liquidTop = y;

  const cubes = [[0.3, 0.08, 12], [0.62, 0.04, -18], [0.46, 0.3, 28], [0.32, 0.55, -8]].map(([fx, fy, angle]) => {
    const cy = Math.min(liquidTop + fy * (interiorBottom - liquidTop) + 10, interiorBottom - 10);
    const left = leftX(c, cy) + 4, right = rightX(c, cy) - 24;
    return { x: left + fx * Math.max(right - left, 0) + 10, y: cy, a: angle };
  });

  const isMug = drink.vessel === "mug";
  const hh = p.h * (isMug ? 0.52 : 0.42), ht = rect.y + p.h * (isMug ? 0.18 : 0.14), hw = p.h * p.reach + 8;
  const handle = { x: leftX(c, ht) - hw + 3, y: ht, w: hw, h: hh };
  const sw = p.w * 1.4;
  const saucer = { x: rect.x + rect.w / 2 - sw / 2, y: rect.y + rect.h - 2, w: sw, h: 8 };
  const straw = { x1: rect.x + p.w * 0.1, y1: rect.y - 22, x2: rect.x + p.w / 2 + p.w * 0.14, y2: rect.y + rect.h - p.h * 0.2 };

  let callouts = layers.map((l) => {
    const mid = l.y + l.h / 2;
    return { id: l.id, text: l.name, ax: rightX(c, mid) + 6, ay: mid, ly: mid, o: 1 };
  });
  if (drink.iced) callouts.push({ id: "ice", text: "ice", ax: cubes[1].x + 12, ay: cubes[1].y, ly: cubes[1].y, o: 1 });
  callouts.sort((a, b) => a.ay - b.ay);
  for (let i = 1; i < callouts.length; i++) callouts[i].ly = Math.max(callouts[i].ly, callouts[i - 1].ly + GAP);
  const last = callouts.length - 1;
  if (last >= 0 && callouts[last].ly > HEIGHT - 8) {
    callouts[last].ly = HEIGHT - 8;
    for (let i = last - 1; i >= 0; i--) callouts[i].ly = Math.min(callouts[i].ly, callouts[i + 1].ly - GAP);
  }

  return {
    rect, taper: p.taper, belly: p.belly, base: p.base, handleO: p.handle, saucerO: p.saucer, iceO: drink.iced ? 1 : 0,
    handle, saucer, straw, cubes, layers, callouts, interiorBottom,
    label: `${drink.vesselTitle ?? drink.vessel}, bottom to top: ${drink.layers.map((l) => l.name).join(", ")}${drink.iced ? ", over ice" : ""}`,
  };
}

// MARK: Blending

const lerp = (a, b, t) => a + (b - a) * t;

function blendObject(a, b, t) {
  const out = {};
  for (const k in b) out[k] = typeof b[k] === "number" && typeof a[k] === "number" ? lerp(a[k], b[k], t) : b[k];
  return out;
}

/** Layers and callouts are matched by id: shared ones morph, new ones fade in, old ones fade out. */
function blendList(a, b, t) {
  const from = new Map(a.map((x) => [x.id, x]));
  const to = new Map(b.map((x) => [x.id, x]));
  const out = b.map((x) => (from.has(x.id) ? blendObject(from.get(x.id), x, t) : { ...x, o: t }));
  for (const x of a) if (!to.has(x.id)) out.push({ ...x, o: 1 - t });
  return out;
}

function blend(a, b, t) {
  return {
    ...blendObject(a, b, t),
    rect: blendObject(a.rect, b.rect, t), handle: blendObject(a.handle, b.handle, t),
    saucer: blendObject(a.saucer, b.saucer, t), straw: blendObject(a.straw, b.straw, t),
    cubes: b.cubes.map((c, i) => blendObject(a.cubes[i], c, t)),
    layers: blendList(a.layers, b.layers, t), callouts: blendList(a.callouts, b.callouts, t),
  };
}

// MARK: Drawing

const INK = "var(--ink, #0D0D0C)", PAPER = "var(--raised, #FFFFFF)", MUTE = "var(--mute, #6F6E69)";

function fillFor(kind, uid) {
  switch (kind) {
    case "espresso": case "ristretto": case "moka": return `style="fill:${INK}"`;
    case "brewed": case "frenchPress": return `style="fill:${INK};fill-opacity:.75"`;
    case "coldBrew": return `style="fill:${INK};fill-opacity:.62"`;
    case "water": return `fill="url(#${uid}-lines)"`;
    case "halfAndHalf": return `style="fill:${INK};fill-opacity:.16"`;
    case "foam": return `fill="url(#${uid}-dots)"`;
    case "syrup": return `fill="url(#${uid}-hatch)"`;
    default: return `style="fill:${INK};fill-opacity:.09"`; // milk, skim, oat
  }
}

function render(g, uid) {
  const r = g.rect, f = (n) => n.toFixed(2);
  const handlePath = (h) =>
    `M${f(h.x + h.w)} ${f(h.y)}C${f(h.x - h.w * 0.3)} ${f(h.y - h.h * 0.08)} ${f(h.x - h.w * 0.3)} ${f(h.y + h.h * 1.08)} ${f(h.x + h.w)} ${f(h.y + h.h)}`;
  const s = g.saucer;
  const saucerPath = `M${f(s.x)} ${f(s.y)}Q${f(s.x + s.w / 2)} ${f(s.y + s.h * 1.1)} ${f(s.x + s.w)} ${f(s.y)}M${f(s.x + s.w * 0.28)} ${f(s.y + s.h)}L${f(s.x + s.w * 0.72)} ${f(s.y + s.h)}`;
  const inset = { x: r.x + 2, y: r.y + 2, w: r.w - 4, h: r.h - 4 };

  const layers = g.layers.map((l) => `
      <g opacity="${f(l.o)}">
        ${l.kind === "foam" ? `<rect x="${f(r.x)}" y="${f(l.y)}" width="${f(r.w)}" height="${f(l.h)}" style="fill:${INK};fill-opacity:.04"/>` : ""}
        <rect x="${f(r.x)}" y="${f(l.y)}" width="${f(r.w)}" height="${f(l.h)}" ${fillFor(l.kind, uid)}/>
        <rect x="${f(r.x)}" y="${f(l.y)}" width="${f(r.w)}" height="1" style="fill:${INK};fill-opacity:.55"/>
      </g>`).join("");

  const cubes = g.cubes.map((c) => `
      <rect x="-10" y="-10" width="20" height="20" rx="4" transform="translate(${f(c.x)} ${f(c.y)}) rotate(${f(c.a)})"
            style="fill:${PAPER};fill-opacity:.85;stroke:${INK};stroke-width:1.5"/>`).join("");

  const callouts = g.callouts.map((c) => {
    const ex = LABEL_X - 6, elbow = Math.max(c.ax, ex - 18);
    return `
      <g opacity="${f(c.o)}">
        <polyline points="${f(c.ax)},${f(c.ay)} ${f(elbow)},${f(c.ay)} ${f(ex)},${f(c.ly)}" style="fill:none;stroke:${MUTE};stroke-width:1"/>
        <circle cx="${f(c.ax)}" cy="${f(c.ay)}" r="2" style="fill:${INK}"/>
        <text x="${LABEL_X}" y="${f(c.ly)}" dominant-baseline="middle"
              style="fill:${MUTE};font:400 11px 'JetBrains Mono',ui-monospace,SFMono-Regular,monospace;letter-spacing:.12em;text-transform:uppercase">${c.text.toUpperCase()}</text>
      </g>`;
  }).join("");

  // ViewBox centered on cup body (x=96) with symmetric margins.
  // Labels at x=200+ overflow outside the layout box; use overflow="visible"
  // so they render without affecting the SVG's measured width.
  return `
    <svg viewBox="-20 0 232 ${HEIGHT}" width="100%" overflow="visible" role="img" aria-label="${g.label}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <clipPath id="${uid}-clip"><path d="${cupPath(inset, g.taper, g.belly, true)}"/></clipPath>
        <pattern id="${uid}-dots" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.1" style="fill:${INK};fill-opacity:.45"/></pattern>
        <pattern id="${uid}-lines" width="6" height="6" patternUnits="userSpaceOnUse">
          <line x1="0" y1="3" x2="6" y2="3" style="stroke:${INK};stroke-opacity:.3;stroke-width:1"/></pattern>
        <pattern id="${uid}-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
          <line x1="0" y1="0" x2="0" y2="5" style="stroke:${INK};stroke-opacity:.6;stroke-width:1.2"/></pattern>
      </defs>
      <path d="${saucerPath}" opacity="${f(g.saucerO)}" style="fill:none;stroke:${INK};stroke-width:2;stroke-linecap:round;vector-effect:non-scaling-stroke"/>
      <path d="${handlePath(g.handle)}" opacity="${f(g.handleO)}" style="fill:none;stroke:${INK};stroke-width:2;stroke-linecap:round;vector-effect:non-scaling-stroke"/>
      <g clip-path="url(#${uid}-clip)">
        <rect x="${f(r.x)}" y="${f(r.y + r.h - g.base - WALL)}" width="${f(r.w)}" height="${f(g.base + WALL)}" style="fill:${INK};fill-opacity:.07"/>
        ${layers}
      </g>
      <path d="${cupPath(r, g.taper, g.belly, false)}" style="fill:none;stroke:${INK};stroke-width:2;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke"/>
      <g opacity="${f(g.iceO)}">
        ${cubes}
        <line x1="${f(g.straw.x1)}" y1="${f(g.straw.y1)}" x2="${f(g.straw.x2)}" y2="${f(g.straw.y2)}" style="stroke:${INK};stroke-width:7;stroke-linecap:round;vector-effect:non-scaling-stroke"/>
        <line x1="${f(g.straw.x1)}" y1="${f(g.straw.y1)}" x2="${f(g.straw.x2)}" y2="${f(g.straw.y2)}" style="stroke:${PAPER};stroke-width:3;stroke-linecap:round;vector-effect:non-scaling-stroke"/>
      </g>
      ${callouts}
    </svg>`;
}

/** Returns a static SVG string for a drink (handy for server-side rendering or <img> data URLs). */
export function svg(drink, uid = "cup") {
  return render(layout(drink), uid);
}

// MARK: Component

let counter = 0;

export class LayeredCup {
  /** @param {HTMLElement} element  @param {{duration?: number}} options */
  constructor(element, { duration = 600 } = {}) {
    this.element = element;
    this.duration = duration;
    this.uid = `cup${++counter}`;
    this.current = null;
  }

  /**
   * Reveals a drink by filling layers from bottom to top (500 ms each),
   * then calls onComplete. Respects prefers-reduced-motion.
   */
  reveal(drink, { onComplete } = {}) {
    const target = layout(drink);
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce || target.layers.length === 0) {
      this.current = target;
      this.element.innerHTML = render(target, this.uid);
      onComplete?.();
      return;
    }
    cancelAnimationFrame(this.frame);
    const N = target.layers.length;
    const layerDur = 500;
    const totalDur = N * layerDur;
    const start = performance.now();
    const easeOut = (t) => 1 - (1 - t) ** 3;
    const layerO = (i, elapsed) => {
      const t = Math.min(Math.max(0, elapsed - i * layerDur) / layerDur, 1);
      return easeOut(t);
    };
    // Initial frame: cup outline only, all layers transparent
    this.element.innerHTML = render(
      { ...target, layers: target.layers.map((l) => ({ ...l, o: 0 })), callouts: target.callouts.map((c) => ({ ...c, o: 0 })) },
      this.uid,
    );
    const step = (now) => {
      const elapsed = now - start;
      const newLayers = target.layers.map((l, i) => ({ ...l, o: layerO(i, elapsed) }));
      const newCallouts = target.callouts.map((c) => {
        const li = target.layers.findIndex((l) => l.id === c.id);
        return { ...c, o: layerO(li >= 0 ? li : N - 1, elapsed) };
      });
      this.element.innerHTML = render({ ...target, layers: newLayers, callouts: newCallouts }, this.uid);
      if (elapsed < totalDur) {
        this.frame = requestAnimationFrame(step);
      } else {
        this.current = target;
        this.element.innerHTML = render(target, this.uid);
        onComplete?.();
      }
    };
    this.frame = requestAnimationFrame(step);
  }

  /** Shows a drink. Morphs from the previous one unless the visitor prefers reduced motion. */
  set(drink) {
    const target = layout(drink);
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (!this.current || reduce || this.duration <= 0) {
      this.current = target;
      this.element.innerHTML = render(target, this.uid);
      return;
    }
    const from = this.current, start = performance.now();
    cancelAnimationFrame(this.frame);
    const step = (now) => {
      const t = Math.min((now - start) / this.duration, 1);
      // Ease out with a touch of overshoot, like the app's spring(bounce: 0.15).
      const e = 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2);
      this.current = blend(from, target, t === 1 ? 1 : e);
      this.element.innerHTML = render(this.current, this.uid);
      if (t < 1) this.frame = requestAnimationFrame(step);
      else this.current = target;
    };
    this.frame = requestAnimationFrame(step);
  }
}

if (typeof window !== "undefined") window.CoffeeSuiteCup = { LayeredCup, layout, svg };
