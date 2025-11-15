import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    proxy: {
      '/api': {
        target: 'https://polimarket.onrender.com',
        changeOrigin: true,
        secure: false,
        // /api/customer/list  ->  /customer/list en el backend
        rewrite: path => path.replace(/^\/api/, '')
      }
    }
  }
})
