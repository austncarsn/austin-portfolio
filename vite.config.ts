import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { projects } from './src/data/projects'
import pieces from './src/redesign/pieces.json'

const published = process.env.VERCEL_ENV === 'production'
const paths = ['/', '/work', '/shop', '/films', '/type', '/shrimps', '/contact', ...projects.map(project => `/work/${project.slug}`), ...pieces.map(piece => `/shop/${piece.slug}`)]

export default defineConfig({
  plugins: [react(), {
    name: 'portfolio-publication',
    transformIndexHtml(html) {
      return published ? html.replace('content="noindex, nofollow"', 'content="index, follow"') : html
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: published ? 'User-agent: *\nAllow: /\nSitemap: https://austincarson.dev/sitemap.xml\n' : 'User-agent: *\nDisallow: /\n' })
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${published ? paths.map(path => `<url><loc>https://austincarson.dev${path}</loc></url>`).join('') : ''}</urlset>\n` })
    },
  }],
})
