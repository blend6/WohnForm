import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import type {} from 'vite-ssg' // Typen für ssgOptions

const SITE_URL = 'https://wohnform-bp.de'
/** Seiten, die nicht in die Sitemap gehören (noindex) */
const NOT_IN_SITEMAP = ['/datenschutz/']
let renderedPaths: string[] = []

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  ssgOptions: {
    script: 'async',
    formatting: 'minify',
    /* /fenster-peiting/index.html → saubere URL /fenster-peiting/ */
    dirStyle: 'nested',
    includedRoutes(paths) {
      renderedPaths = paths
      return paths
    },
    /* Sitemap automatisch aus allen vorgerenderten Seiten erzeugen */
    onFinished() {
      const today = new Date().toISOString().slice(0, 10)
      const urls = renderedPaths
        .filter((p) => !NOT_IN_SITEMAP.includes(p))
        .map((p) => {
          const prio = p === '/' ? '1.0' : p === '/impressum/' ? '0.2' : '0.9'
          return `  <url>\n    <loc>${SITE_URL}${p}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${prio}</priority>\n  </url>`
        })
      const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
      writeFileSync(resolve('dist/sitemap.xml'), xml)
      console.log(`sitemap.xml: ${urls.length} URLs`)
    },
  },
})
