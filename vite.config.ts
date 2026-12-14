import { defineConfig } from 'vite';
import { renderToHtml } from '@pierre/words';
import react from '@vitejs/plugin-react';
import { sectionMetadata } from './scripts/section-metadata.ts';

export default defineConfig({
  // The deployed build is served from a subpath, given by PAGES_BASE.
  base: process.env.PAGES_BASE ?? '/',
  plugins: [
    sectionMetadata(),
    {
      name: 'snowdrop-prose',
      enforce: 'pre',
      transform(source, id) {
        if (!id.endsWith('.md?prose')) return;
        const html = new TextDecoder().decode(renderToHtml(source, { skipHtml: true }));
        return `export default ${JSON.stringify(html)};`;
      },
    },
    react(),
  ],
  build: {
    // Demos share many tiny imports with the shell. Ship its static graph once.
    rolldownOptions: {
      output: { codeSplitting: { groups: [{ name: 'shell', tags: ['$initial'] }] } },
    },
  },
});
