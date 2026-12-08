import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' => el build funciona en cualquier subcarpeta (Vercel, GitHub Pages, etc.)
export default defineConfig({
  base: './',
  plugins: [react()],
})
