import { join } from 'node:path';

export const outDir = join(import.meta.dir, '../dist');

export function serveHandbook() {
  return Bun.serve({
    // Use the bound address in every browser. localhost may reach another
    // listener on the same port when IPv4 and IPv6 resolve differently.
    hostname: '127.0.0.1',
    port: 0,
    async fetch(request) {
      const { pathname } = new URL(request.url);
      const file = Bun.file(join(outDir, pathname));
      if (pathname.startsWith('/assets/')) {
        if (!(await file.exists())) return new Response(null, { status: 404 });
        return new Response(file, { headers: { 'Cache-Control': 'public, max-age=31536000, immutable' } });
      }
      if (await file.exists()) return new Response(file);
      return new Response(Bun.file(join(outDir, 'index.html')));
    },
  });
}
