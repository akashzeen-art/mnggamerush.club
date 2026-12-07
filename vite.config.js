import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/',
  server: {
    proxy: {
      '/vas-api': {
        target: 'http://159.89.163.174',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/vas-api/, ''),
      },
    },
  },
})
