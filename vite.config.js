import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' sayesinde build çıktısı GitHub Pages alt klasöründe de çalışır
export default defineConfig({
  plugins: [react()],
  base: './',
  build: { outDir: 'docs', assetsDir: '.' },
})
