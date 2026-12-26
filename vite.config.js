import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const page = (path) => fileURLToPath(new URL(path, import.meta.url))

export default defineConfig({
  plugins: [react()],
  build: {
    // One HTML file per page, so every page works on any static host.
    rolldownOptions: {
      input: { main: page('./index.html'), basics: page('./ai-basics/index.html') },
    },
  },
})
