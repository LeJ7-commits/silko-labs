# Silko Labs website

Live at https://lej7-commits.github.io/silko-labs/

React, TypeScript, Tailwind CSS 4 and Vite. The build prerenders the page to static HTML, and every push to `main` deploys to GitHub Pages.

```sh
npm install
npm run dev     # local server
npm test        # Uzbek text normaliser
npm run build   # static site in dist/
node scripts/shoot.mjs shots   # screenshots at four widths, after a build
```

- Contact addresses and bios: `src/lib/contact.ts`
- Script and spelling normaliser behind the search demo: `src/lib/uzbek.ts`
- Custom domain: build with `SITE_BASE=/`, then update the URLs in `index.html`
- `PRODUCT.md` and `DESIGN.md` hold the copy and design rules
