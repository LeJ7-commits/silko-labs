// Screenshots of the built site. Usage: npm run build && node scripts/shoot.mjs <out-dir>
// Needs a Chromium browser; set CHROME_PATH if it is not Brave or Chrome on macOS.
import { existsSync, mkdirSync } from 'node:fs'
import puppeteer from 'puppeteer-core'
import { preview } from 'vite'

const out = process.argv[2] ?? 'shots'
mkdirSync(out, { recursive: true })
const executablePath = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
].find((p) => p && existsSync(p))

const server = await preview({ preview: { port: 4179, strictPort: true } })
const browser = await puppeteer.launch({ executablePath, headless: true, args: ['--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows'] })
const url = server.resolvedUrls.local[0]
const problems = []

await Promise.all([[1440, 900], [1280, 800], [768, 1024], [375, 812]].map(async ([width, height]) => {
  const page = await browser.newPage()
  page.on('console', (m) => ['error', 'warn'].includes(m.type()) && problems.push(`${width}: ${m.text()}`))
  page.on('pageerror', (e) => problems.push(`${width}: ${e.message}`))
  await page.setViewport({ width, height, deviceScaleFactor: 1 })
  await page.goto(url, { waitUntil: 'networkidle0' })
  await page.evaluate(async () => {
    for (const img of document.images) img.loading = 'eager'
    await Promise.all([...document.images].map((i) => i.decode()))
  })
  await new Promise((r) => setTimeout(r, 700))
  await page.screenshot({ path: `${out}/${width}-fold.png` })
  const total = await page.evaluate(() => document.documentElement.scrollHeight)
  let n = 0
  for (let y = 0; y < total; y += height - 60) {
    await page.evaluate((y) => scrollTo(0, y), y)
    await new Promise((r) => setTimeout(r, 1300))
    await page.screenshot({ path: `${out}/${width}-${String(n++).padStart(2, '0')}.png` })
  }
  const overflow = await page.evaluate(() =>
    [...document.querySelectorAll('body *')]
      .filter((e) => e.getBoundingClientRect().right > innerWidth + 1 && !e.closest('.mark-join, .band, .panel'))
      .map((e) => e.tagName + '.' + String(e.className).slice(0, 40)))
  if (overflow.length) problems.push(`${width}: past the right edge: ${overflow.slice(0, 5).join(', ')}`)
  console.log(width, 'height', total, 'shots', n)
  await page.close()
}))
// The share image is the first screen at card size: copy it to public/og.png when the hero changes.
const card = await browser.newPage()
await card.setViewport({ width: 1200, height: 630 })
await card.goto(url, { waitUntil: 'networkidle0' })
await new Promise((r) => setTimeout(r, 700))
await card.screenshot({ path: `${out}/og.png` })
await browser.close()
await server.close()
console.log(problems.length ? problems.join('\n') : 'no console errors, no horizontal overflow')
