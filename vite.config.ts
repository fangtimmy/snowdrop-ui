import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // The docs site uses real paths, so a page can be linked and reloaded: .
  // The deployed build is served from a subpath, given by PAGES_BASE.
  base: process.env.PAGES_BASE ?? '/',
  plugins: [react()],
  build: { outDir: 'dist' },
});
