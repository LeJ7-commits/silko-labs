import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pages serves this repo under /silko-labs/. Set SITE_BASE=/ for a custom domain.
export default defineConfig({
  base: process.env.SITE_BASE ?? '/silko-labs/',
  plugins: [react(), tailwindcss()],
})
