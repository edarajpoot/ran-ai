// Runs after `vite build`: renders every page to static HTML with its own
// title and description, then writes 404.html, robots.txt and sitemap.xml.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const dist = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')

const { render, allPaths, getPageMeta, pageHeadTags, company } = await import(path.join(ssrDir, 'entry-server.js'))

const template = await readFile(path.join(dist, 'index.html'), 'utf8')
const PAGE_TAGS = /<!-- page-tags -->[\s\S]*?<!-- \/page-tags -->/
if (!PAGE_TAGS.test(template) || !template.includes('<div id="root"></div>')) {
  throw new Error('dist/index.html is missing the page-tags markers or the root element')
}

function renderPage(url, meta) {
  return template
    .replace(PAGE_TAGS, pageHeadTags(meta))
    .replace('<div id="root"></div>', `<div id="root">${render(url)}</div>`)
}

for (const url of allPaths) {
  const file = url === '/' ? path.join(dist, 'index.html') : path.join(dist, url, 'index.html')
  await mkdir(path.dirname(file), { recursive: true })
  await writeFile(file, renderPage(url, getPageMeta(url)))
}

// Most hosts (Netlify, Vercel, cPanel with ErrorDocument) serve this for unknown addresses
await writeFile(path.join(dist, '404.html'), renderPage('/404', getPageMeta('/404')))

const today = new Date().toISOString().slice(0, 10)
const urls = allPaths.map((url) => `  <url><loc>${getPageMeta(url).url}</loc><lastmod>${today}</lastmod></url>`)
await writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
)
await writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${company.url}/sitemap.xml\n`)

await rm(ssrDir, { recursive: true, force: true })
console.log(`Prerendered ${allPaths.length} pages + 404.html, sitemap.xml, robots.txt`)
