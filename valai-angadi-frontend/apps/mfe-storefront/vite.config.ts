import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
  server: { port: 4201, cors: true, proxy: { '/api': 'http://localhost:8080' } },
  build: {
    lib: { entry: 'src/main.tsx', formats: ['es'], fileName: () => 'valai-storefront.js' },
    cssCodeSplit: false,
  },
  preview: { port: 4201, cors: true },
  define: { 'process.env.NODE_ENV': '"production"' },
})
