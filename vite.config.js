import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Keep Create React App's output directory so the Netlify publish setting still works.
    outDir: 'build',
  },
})
