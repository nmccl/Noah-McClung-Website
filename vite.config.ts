import path from 'node:path'
import fs from 'node:fs'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'

function staticRootPlugin(): Plugin {
  return {
    name: 'static-root-html',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url?.split('?')[0]
        if (url === '/' || url === '/index.html') {
          const file = path.resolve('./public/noah-home.html')
          if (fs.existsSync(file)) {
            res.setHeader('Content-Type', 'text/html; charset=utf-8')
            res.end(fs.readFileSync(file))
            return
          }
        }
        next()
      })
    },
    closeBundle() {
      const src = path.resolve('./public/noah-home.html')
      const dest = path.resolve('./dist/index.html')
      if (fs.existsSync(src)) {
        fs.copyFileSync(src, dest)
      }
    },
  }
}

export default defineConfig({
  plugins: [staticRootPlugin(), react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
})
