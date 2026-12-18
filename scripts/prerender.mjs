// Writes the rendered page into dist/index.html, so it reads without JavaScript.
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'

const { render } = await import('../dist-ssr/entry-server.js')
const base = process.env.SITE_BASE ?? '/silko-labs/'
const font = readdirSync('dist/assets').find((f) => /^manrope-latin-wght-normal.*\.woff2$/.test(f))
if (!font) throw new Error('Manrope latin file not found in dist/assets')

const html = readFileSync('dist/index.html', 'utf8')
if (!html.includes('<!--app-->')) throw new Error('index.html lost its <!--app--> placeholder')

writeFileSync(
  'dist/index.html',
  html
    .replace('<!--app-->', () => render())
    .replace(
      '</title>',
      `</title>\n    <link rel="preload" as="font" type="font/woff2" href="${base}assets/${font}" crossorigin />`,
    ),
)
rmSync('dist-ssr', { recursive: true })
