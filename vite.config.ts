import path from 'node:path'
import fs from 'node:fs'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'
import { work } from './src/content/work.ts'
import { writing } from './src/content/writing.ts'

/*
 * The site is two kinds of page:
 *
 *   - static pages in public/, served exactly as they are: the home page
 *     (public/noah-home.html, served at /), Coffee Suite
 *     (public/apps/coffee-suite/index.html) and Dynamic Stats
 *     (public/work/dynamic-stats/index.html);
 *   - everything else, rendered by the React app (index.html + src/).
 *
 * The home page takes /index.html, so the React app's entry is written to
 * <route>/index.html for every route below. Each URL then loads the right
 * page on any static host, with no rewrite rules. Keep this list in step
 * with the routes in src/App.tsx; work and writing entries are picked up
 * from src/content automatically.
 */
const ROUTES = [
  '/work',
  ...work.filter((p) => !p.href).map((p) => `/work/${p.slug}`),
  '/writing',
  ...writing.map((a) => `/writing/${a.slug}`),
  '/about',
  '/visuals',
  '/watch',
  '/apps/coffee-suite/releases',
  '/apps/coffee-suite/privacy',
  '/apps/coffee-suite/terms',
  '/work/dynamic-stats/updates',
  '/work/dynamic-stats/privacy',
  '/work/dynamic-stats/terms',
]

const HOME = path.resolve('./public/noah-home.html')

/** Static directories in public/ that are served through their index.html. */
const STATIC_DIRS = ['/apps/coffee-suite', '/work/dynamic-stats']

function staticPagesPlugin(): Plugin {
  let outDir = 'dist'
  return {
    name: 'static-pages',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url?.split('?')[0]?.replace(/\/$/, '') || '/'
        const file =
          url === '/' || url === '/index.html'
            ? HOME
            : STATIC_DIRS.includes(url)
              ? path.resolve('./public' + url + '/index.html')
              : null
        if (file && fs.existsSync(file)) {
          res.setHeader('Content-Type', 'text/html; charset=utf-8')
          res.end(fs.readFileSync(file))
          return
        }
        next()
      })
    },
    // `vite preview`: resolve /route to /route/index.html, as static hosts do
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        const [url, query] = (req.url ?? '/').split('?')
        const dir = path.join(outDir, url)
        if (!path.extname(url) && url !== '/' && fs.existsSync(path.join(dir, 'index.html'))) {
          req.url = url.replace(/\/?$/, '/index.html') + (query ? '?' + query : '')
        }
        next()
      })
    },
    writeBundle(_options, bundle) {
      // the React app's index.html, as Vite built it (read from the bundle, not
      // disk, so running twice can never copy the home page over the routes)
      const entry = bundle['index.html']
      if (!entry || entry.type !== 'asset') return
      const app = entry.source
      for (const route of ROUTES) {
        const dir = path.join(outDir, route)
        fs.mkdirSync(dir, { recursive: true })
        fs.writeFileSync(path.join(dir, 'index.html'), app)
      }
      // unknown URLs get the React app too, which shows its 404 page
      fs.writeFileSync(path.join(outDir, '404.html'), app)
      if (fs.existsSync(HOME)) fs.copyFileSync(HOME, path.join(outDir, 'index.html'))
    },
  }
}

export default defineConfig({
  plugins: [staticPagesPlugin(), react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
})
