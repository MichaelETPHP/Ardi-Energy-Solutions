// Writes real HTML for each page into dist/ so search engines and link
// previews see the content without running JavaScript.
// Set VITE_SITE_URL (e.g. https://www.example.com) to add canonical links,
// absolute share images and sitemap.xml.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { loadEnv } from 'vite'
import { headFor, jsonLdFor, pages, render } from '../.ssr/entry-server.js'

const site = (loadEnv('production', process.cwd()).VITE_SITE_URL || '').replace(
  /\/+$/,
  ''
)
const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const template = await readFile('dist/index.html', 'utf8')

for (const path of pages) {
  const { title, description } = headFor(path)
  const url = site + path
  const head = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Ardi Energy Solutions" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:image" content="${site}/og-image.jpg" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    site && `<link rel="canonical" href="${url}" />`,
    site && `<meta property="og:url" content="${url}" />`,
    `<script type="application/ld+json">${JSON.stringify(
      jsonLdFor(path, site)
    ).replace(/</g, '\\u003c')}</script>`,
  ]
    .filter(Boolean)
    .join('\n    ')

  const html = template
    .replace('<!--head-->', () => head)
    .replace('<!--app-->', () => render(path))
  await mkdir(`dist${path}`, { recursive: true })
  await writeFile(`dist${path}index.html`, html)
  console.log(`prerendered ${path}`)
}

await writeFile(
  'dist/robots.txt',
  `User-agent: *\nAllow: /\n${site ? `\nSitemap: ${site}/sitemap.xml\n` : ''}`
)
if (site) {
  const urls = pages.map((p) => `  <url><loc>${site}${p}</loc></url>`).join('\n')
  await writeFile(
    'dist/sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
  )
} else {
  console.warn('VITE_SITE_URL is not set: no canonical links or sitemap.xml')
}
await rm('.ssr', { recursive: true, force: true })
