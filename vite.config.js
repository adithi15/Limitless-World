import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: { host: 'localhost' }, // dev server sirf aapke computer pe, network pe nahi
  build: {
    sourcemap: false, // live site pe source code expose nahi hoga
  },
  esbuild: {
    drop: ['console', 'debugger'], // production build se console.log / debugger hata do
  },
})
