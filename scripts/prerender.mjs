// Writes real HTML for each page into dist/ so search engines and link
// previews see the content without running JavaScript.
// Canonical links, share images and sitemap.xml use VITE_SITE_URL when it is
// set, otherwise defaultSite in src/seo.js.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { loadEnv } from 'vite'
import { defaultSite, headFor, jsonLdFor, pages, render } from '../.ssr/entry-server.js'

const site = (
  loadEnv('production', process.cwd()).VITE_SITE_URL || defaultSite
).replace(
  /\/+$/,
  ''
)
const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const template = await readFile('dist/index.html', 'utf8')

for (const path of pages) {
  const { title, description, image } = headFor(path)
  const url = site + path
  const head = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Ardi Energy Solutions" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:image" content="${site}${image.path}" />`,
    `<meta property="og:image:width" content="${image.width}" />`,
    `<meta property="og:image:height" content="${image.height}" />`,
    `<meta property="og:image:alt" content="${esc(image.alt)}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<script type="application/ld+json">${JSON.stringify(
      jsonLdFor(path, site)
    ).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ')

  const html = template
    .replace('<!--head-->', () => head)
    .replace('<!--app-->', () => render(path))
  await mkdir(`dist${path}`, { recursive: true })
  await writeFile(`dist${path}index.html`, html)
  console.log(`prerendered ${path}`)
}

await writeFile(
  'dist/robots.txt',
  `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`
)
const urls = pages.map((p) => `  <url><loc>${site}${p}</loc></url>`).join('\n')
await writeFile(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
)
await rm('.ssr', { recursive: true, force: true })
