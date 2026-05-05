import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@afg/types': path.resolve(__dirname, '../../packages/types/src'),
      '@afg/shared': path.resolve(__dirname, '../../packages/shared/src'),
      '@afg/api-client': path.resolve(__dirname, '../../packages/api-client/src'),
      '@afg/ui': path.resolve(__dirname, '../../packages/ui/src'),
    },
  },
  css: {
    preprocessorOptions: {
      less: {
        javascriptEnabled: true,
        modifyVars: {
          '@primary-color': '#1890ff',
        },
      },
    },
  },
  server: {
    port: 5172,
    proxy: {
      '/auth': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
      '/sys': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
      '/org': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
      '/log': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
      '/file': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
});