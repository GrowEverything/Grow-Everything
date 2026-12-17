import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    target: 'es2020',
    outDir: 'dist',
    assetsInlineLimit: 8192,
  },
  server: { host: '127.0.0.1', port: 5179 },
  preview: { host: '127.0.0.1', port: 5180 },
});
