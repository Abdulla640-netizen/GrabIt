import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  build: {
    rollupOptions: {
      external: ['react', 'react/jsx-runtime', 'react-dom'],
    },
  },
})

export default defineConfig({ 

plugins: [react()],

 test: { 
environment: 'jsdom', setupFiles: './src/test/setup.js', globals: true,
}
 })