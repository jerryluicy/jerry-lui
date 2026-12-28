import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/jerry-lui/',
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        hardware: 'hardware.html',
        coffee: 'coffee.html',
      },
    },
  },
})
