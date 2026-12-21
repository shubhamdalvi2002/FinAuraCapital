import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
  server: {
    port: 3000,
    host: '0.0.0.0',
    hmr: process.env.DISABLE_HMR !== 'true',
  },
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-router-dom',
      'lucide-react',
      'motion/react',
      'recharts',
      'jspdf',
    ],
  },
  preview: {
    port: 3000,
    host: '0.0.0.0',
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (
              id.includes('/react/') ||
              id.includes('/react-dom/') ||
              id.includes('/react-router/') ||
              id.includes('/react-router-dom/') ||
              id.includes('/scheduler/')
            ) {
              return 'react-vendor';
            }
            if (id.includes('/motion/') || id.includes('/framer-motion/')) {
              return 'motion-vendor';
            }
            if (
              id.includes('/recharts/') ||
              id.includes('/d3-') ||
              id.includes('/victory-vendor/')
            ) {
              return 'charts-vendor';
            }
            if (id.includes('/lucide-react/')) {
              return 'icons-vendor';
            }
            return undefined;
          }

          const normalized = id.replace(/\\/g, '/');
          if (
            normalized.includes('/src/data/catalog/') ||
            normalized.endsWith('/src/data/servicesData.ts') ||
            normalized.endsWith('/src/data/catalogTypes.ts')
          ) {
            return 'services-data';
          }
          if (
            normalized.includes('/src/data/knowledge/articles/') ||
            normalized.endsWith('/src/data/knowledge/articles.ts')
          ) {
            return 'knowledge-articles-data';
          }
          return undefined;
        },
      },
    },
  },
});
