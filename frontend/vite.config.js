// =========================================================
// File: vite.config.js
// Purpose: Vite configuration for HR Prototype React frontend with Tailwind CSS support
// Target: Windows (local dev) → future Linux/WSL
// Config: All settings pulled from package.json and tailwind.config.js
// Standards: See dev_standards.md
// =========================================================

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// ==============================
// Setup Block
// ==============================
// Purpose: Configure Vite plugins and build settings

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },

  // ==============================
  // Main Logic Block
  // ==============================
  // Purpose: Define server configuration and build settings

  server: {
    port: 3000,
    open: true, // Auto-open browser on dev server start
    proxy: {
      '/api': {
        target: process.env.VITE_API_BASE || 'http://localhost:8000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  },

  build: {
    outDir: 'dist',
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          router: ['react-router-dom'],
          ui: ['@radix-ui/react-dialog', '@radix-ui/react-dropdown-menu']
        }
      }
    }
  },

  // Enable CSS modules and Tailwind
  css: {
    postcss: './postcss.config.js'
  }
})

// ==============================
// Finalization Block
// ==============================
// Purpose: Export configuration for use by Vite