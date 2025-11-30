import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configuração do Vitest
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
  },
})

