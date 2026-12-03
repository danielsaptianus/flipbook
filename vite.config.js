import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        flipbook: resolve(__dirname, 'flipbook.html'),
        maintenance: resolve(__dirname, 'maintenance.html'),
      },
    },
  },
});
