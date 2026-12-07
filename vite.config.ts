import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  // Relative asset paths so the build works on the custom domain, a /repo/ subpath, or opened locally.
  base: './',
  plugins: [react()],
})
