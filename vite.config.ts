import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { sectionMetadata } from './scripts/section-metadata.ts';

export default defineConfig({
  // The docs site uses real paths, so a page can be linked and reloaded: .
  // The deployed build is served from a subpath, given by PAGES_BASE.
  base: process.env.PAGES_BASE ?? '/',
  plugins: [sectionMetadata(), react()],
  build: { outDir: 'dist' },
});
