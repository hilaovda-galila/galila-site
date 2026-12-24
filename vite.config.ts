import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // רשימת הקבצים של כל עמוד, ל-scripts/prerender.mjs
  build: { manifest: true },
})
