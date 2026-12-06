import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { port: 4202, cors: true, proxy: { '/api': 'http://localhost:8080' } },
  build: {
    lib: { entry: 'src/main.tsx', formats: ['es'], fileName: () => 'valai-account.js' },
    cssCodeSplit: false,
  },
  preview: { port: 4202, cors: true },
  define: { 'process.env.NODE_ENV': '"production"' },
});