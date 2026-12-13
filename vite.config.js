import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Static site generation (vite-react-ssg) turns every route into a real HTML file,
// so Google and WhatsApp previews see full content without running JavaScript.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // hashed JS/CSS go to /app/ so they never clash with the images kept in /assets/
    assetsDir: 'app',
  },
  ssgOptions: {
    dirStyle: 'nested', // /dawaji/download/index.html
    script: 'async',
    formatting: 'minify',
    mock: true,
  },
})
