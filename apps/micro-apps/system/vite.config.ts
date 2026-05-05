import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import qiankun from 'vite-plugin-qiankun';
import path from 'path';

export default defineConfig({
  plugins: [
    react(),
    qiankun('system', {
      useDevMode: true,
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@afg/types': path.resolve(__dirname, '../../../packages/types/src'),
      '@afg/shared': path.resolve(__dirname, '../../../packages/shared/src'),
      '@afg/api-client': path.resolve(__dirname, '../../../packages/api-client/src'),
      '@afg/ui': path.resolve(__dirname, '../../../packages/ui/src'),
    },
  },
  base: '/micro-apps/system/',
  server: {
    port: 5173,
    origin: 'http://localhost:5173',
  },
  build: {
    outDir: 'dist',
  },
});