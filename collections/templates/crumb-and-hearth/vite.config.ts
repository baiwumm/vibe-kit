import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { brand } from './src/content.ts'

function escapeHtml(value: string) {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[character] ?? character,
  )
}

export default defineConfig({
  // The demo is served from /templates/crumb-and-hearth/ on the gallery site,
  // so every asset and route must stay relative to the built index.html.
  base: './',
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
  plugins: [
    react(),
    tailwindcss(),
    {
      // The document title and description come from content.ts, so the static
      // HTML is complete before the React app mounts.
      name: 'content-metadata',
      transformIndexHtml(html) {
        return html
          .replace('<title></title>', `<title>${escapeHtml(brand.pageTitle)}</title>`)
          .replace(
            '<meta name="description" content="" />',
            `<meta name="description" content="${escapeHtml(brand.pageDescription)}" />`,
          )
      },
    },
  ],
})
