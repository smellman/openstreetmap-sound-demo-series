import { defineConfig } from 'astro/config'

// Served from GitHub Pages as a project site, like the demos themselves.
export default defineConfig({
  site: 'https://smellman.github.io',
  base: '/openstreetmap-sound-demo-series',
  i18n: { locales: ['ja', 'en'], defaultLocale: 'ja' },
})
