import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
// base: '/' for user/org GitHub Pages site (splendidcomputer.github.io)
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/',
})
