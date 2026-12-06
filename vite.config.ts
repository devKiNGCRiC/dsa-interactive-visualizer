/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // Plugin to replace environment variables in HTML
    {
      name: 'html-env-vars',
      transformIndexHtml(html: string) {
        return html.replace(/%VITE_GA_TRACKING_ID%/g, process.env.VITE_GA_TRACKING_ID || 'G-XXXXXXXXXX')
      }
    }
  ],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    rollupOptions: {
      output: {
        // Split big, rarely-changing libraries into their own cacheable chunks
        manualChunks(id: string) {
          if (!id.includes('node_modules')) return
          if (id.includes('framer-motion') || id.includes('motion-')) return 'motion'
          if (/[\\/]node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/.test(id)) return 'react-vendor'
        },
      },
    },
  },
  base: '/',
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
})
