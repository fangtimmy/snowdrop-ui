import { defineConfig } from 'vite';
import { starterDownloads } from './build/starters.ts';

export default defineConfig({
  base: './',
  plugins: [starterDownloads()],
  build: {
    outDir: 'dist/handbook',
    rolldownOptions: {
      input: {
        handbook: 'index.html',
        listDetail: 'templates/three-column/index.html',
        settings: 'templates/settings/index.html',
        chat: 'templates/chat/index.html',
      },
    },
  },
});
