import http from 'node:http'
import { readFile, mkdir, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { extname, join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import puppeteer from 'puppeteer'

const __dirname = dirname(fileURLToPath(import.meta.url))
const DIST = join(__dirname, '..', 'dist')
const PORT = 41894

// Every route to bake into static HTML (keep in sync with App.tsx / sitemap.xml)
const ROUTES = [
  '/',
  '/about',
  '/international-desk',
  '/case-experience',
  '/insights',
  '/careers',
  '/discuss-your-matter',
  '/contact',
  '/practice/disputes',
  '/practice/corporate-commercial',
  '/practice/banking-finance-capital-markets',
  '/practice/nclt-insolvency',
  '/practice/regulatory-compliance',
  '/practice/property-infrastructure-industry',
  '/practice/intellectual-property-international',
  '/privacy-policy',
  '/terms-of-use',
]

const MIME = {
  '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.avif': 'image/avif', '.gif': 'image/gif',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf',
  '.ico': 'image/x-icon', '.xml': 'application/xml', '.txt': 'text/plain',
}

// Static server for ./dist with SPA fallback to index.html
const server = http.createServer(async (req, res) => {
  try {
    const urlPath = decodeURIComponent((req.url || '/').split('?')[0])
    let filePath = join(DIST, urlPath)
    if (urlPath.endsWith('/')) filePath = join(filePath, 'index.html')
    if (extname(filePath) && existsSync(filePath)) {
      res.writeHead(200, { 'Content-Type': MIME[extname(filePath)] || 'application/octet-stream' })
      res.end(await readFile(filePath))
      return
    }
    res.writeHead(200, { 'Content-Type': 'text/html' })
    res.end(await readFile(join(DIST, 'index.html')))
  } catch {
    res.writeHead(500); res.end('error')
  }
})

await new Promise((r) => server.listen(PORT, r))
const base = `http://localhost:${PORT}`

const browser = await puppeteer.launch({
  headless: 'new',
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
})

for (const route of ROUTES) {
  const page = await browser.newPage()

  // Keep the legal disclaimer OUT of the static HTML — real visitors still get
  // it (their sessionStorage is empty on a genuine visit).
  await page.evaluateOnNewDocument(() => {
    try { sessionStorage.setItem('nwlc-disclaimer-session', '1') } catch {}
  })

  await page.goto(base + route, { waitUntil: 'networkidle0', timeout: 60000 })

  // Trigger framer-motion whileInView reveals by scrolling through the page,
  // then return to top, so content is captured visible (opacity 1).
  await page.evaluate(
    () =>
      new Promise((resolve) => {
        let y = 0
        const step = () => {
          window.scrollTo(0, y)
          y += Math.round(window.innerHeight * 0.8)
          if (y < document.body.scrollHeight) setTimeout(step, 120)
          else { window.scrollTo(0, 0); setTimeout(resolve, 350) }
        }
        step()
      })
  )

  // De-duplicate <head> tags: React 19 hoists per-route title/meta/canonical on
  // top of the defaults in index.html — keep only the last (route-specific) one.
  await page.evaluate(() => {
    const head = document.head
    const titles = [...head.querySelectorAll('title')]
    titles.slice(0, -1).forEach((t) => t.remove())
    const keepLast = (selector, keyFn) => {
      const seen = new Set()
      for (const el of [...head.querySelectorAll(selector)].reverse()) {
        const k = keyFn(el)
        if (seen.has(k)) el.remove(); else seen.add(k)
      }
    }
    keepLast('meta[name]', (el) => 'name:' + el.getAttribute('name'))
    keepLast('meta[property]', (el) => 'prop:' + el.getAttribute('property'))
    keepLast('link[rel="canonical"]', () => 'canonical')
  })

  const html = '<!doctype html>\n' + (await page.evaluate(() => document.documentElement.outerHTML))
  const outDir = route === '/' ? DIST : join(DIST, route)
  await mkdir(outDir, { recursive: true })
  await writeFile(join(outDir, 'index.html'), html)
  console.log('  prerendered', route)
  await page.close()
}

await browser.close()
server.close()
console.log('Prerender complete —', ROUTES.length, 'routes.')
