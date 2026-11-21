import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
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
