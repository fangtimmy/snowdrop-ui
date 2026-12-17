import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import { renderToHtml } from '@pierre/words';
import react from '@vitejs/plugin-react';
import { sectionMetadata } from './scripts/section-metadata.ts';

export default defineConfig({
  // The deployed build is served from a subpath, given by PAGES_BASE.
  base: process.env.PAGES_BASE ?? '/',
  plugins: [
    {
      name: 'snowdrop-layer-order',
      transformIndexHtml() {
        // Shared chunks may register their layers before the theme loads.
        const css = readFileSync(new URL('./styles/index.css', import.meta.url), 'utf8');
        const order = css.match(/^@layer [^;]+;/)?.[0];
        if (!order) throw new Error('styles/index.css must declare the cascade order first');
        return [{ tag: 'style', children: order + ' @layer app;', injectTo: 'head-prepend' }];
      },
    },
    sectionMetadata(),
    {
      name: 'snowdrop-prose',
      enforce: 'pre',
      transform(source, id) {
        if (id.endsWith('.md?tokens')) {
          const names = Array.from(source.matchAll(/^\| `(--[a-z0-9-]+)` \|/gm), (match) => match[1]);
          return `export default ${JSON.stringify(names)};`;
        }
        if (!id.endsWith('.md?prose')) return;
        const html = new TextDecoder().decode(renderToHtml(source, { skipHtml: true }));
        return `export default ${JSON.stringify(html)};`;
      },
    },
    react(),
  ],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'shell', tags: ['$initial'], priority: 1 },
            // Avoid a request per shared glyph without bundling unrelated demos.
            { name: 'ui-overlays', test: /node_modules\/@ui-sdk\/(?:core|react)\/.*(?:dialog|menu|drawer|overlay|popup|floating|popover|sheet)/, priority: 3 },
            { name: 'icons', test: /node_modules\/kubai-icons(?:-react)?\//, minShareCount: 2, priority: 2 },
          ],
        },
      },
    },
  },
});
