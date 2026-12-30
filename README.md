# Noah McClung

Personal site — an editorial publication built around one person. Vite + React + TypeScript + Tailwind CSS v4 + Framer Motion + React Router.

## Structure

- `src/content/*` — data-driven content (site meta, work, writing, visuals, watch). Add entries here to expand the archive; the layout doesn't need to change.
- `src/components/editorial/*` — typographic/grid primitives (Kicker, Rule, Meta, Reveal, Grid).
- `src/components/layout/*` — chrome shared across routes (Masthead, fullscreen index menu, page transitions, footer, archive page template).
- `src/sections/*` — homepage sections, composed in `src/pages/Home.tsx`.
- `src/pages/*` — routed pages.

## Pages

- `/` is the static page `public/noah-home.html`, and `/apps/coffee-suite` is `public/apps/coffee-suite/index.html`.
- Every other route is the React app. The build writes its `index.html` into each route's folder (`dist/work/index.html`, `dist/writing/<slug>/index.html`, …) so the URLs work on any static host. The route list is in `vite.config.ts`; new work and writing entries are added automatically.

## Develop

```
npm install
npm run dev
```

## Build

```
npm run build
```
