import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
    globals: true,
    include: ['src//*.{test,spec}.{js,jsx}'],
    exclude: ['/node_modules/', '/node_modules 2/', '/dist/**'],
  },
})