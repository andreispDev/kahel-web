import react from '@vitejs/plugin-react'
import type { Connect, Plugin } from 'vite'
import { defineConfig, loadEnv } from 'vite'

/**
 * Local stand-in for api/stats.ts so the counters work with `npm run dev` and `npm run preview`.
 * Counts live in memory and reset when the server restarts. Never part of the production build.
 */
function localStats(): Plugin {
  const counts = { visits: 0, downloads: 0, likes: 0 }
  const field = { visit: 'visits', download: 'downloads', like: 'likes' } as const
  const handler: Connect.NextHandleFunction = (req, res, next) => {
    if (!req.url?.startsWith('/api/stats')) return next()
    const event = new URL(req.url, 'http://local').searchParams.get('event') as keyof typeof field | null
    res.setHeader('Content-Type', 'application/json')
    if (req.method === 'POST') {
      if (!event || !(event in field)) {
        res.statusCode = 400
        return res.end('{"error":"unknown event"}')
      }
      counts[field[event]]++
      return res.end(JSON.stringify({ ...counts, counted: true }))
    }
    res.end(JSON.stringify(counts))
  }
  return {
    name: 'kahel-local-stats',
    configureServer: (s) => void s.middlewares.use(handler),
    configurePreviewServer: (s) => void s.middlewares.use(handler),
  }
}

/** robots.txt and sitemap.xml need the site's full address, so they're written at build time. */
function seoFiles(site: string): Plugin {
  return {
    name: 'kahel-seo-files',
    apply: 'build',
    generateBundle(options) {
      if (options.dir?.includes('ssr')) return
      const today = new Date().toISOString().slice(0, 10)
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${site}/sitemap.xml\n`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${site}/</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n`,
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const site = (env.VITE_SITE_URL || 'https://kahel-app-beta.vercel.app').replace(/\/$/, '')
  return {
    plugins: [react(), localStats(), seoFiles(site)],
    build: {
      // Keep the font and icon chunks separate so the page script stays small and cacheable.
      cssCodeSplit: true,
      sourcemap: false,
    },
  }
})
