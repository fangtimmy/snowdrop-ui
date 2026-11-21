import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { Plugin } from 'vite';
import library from '../package.json' with { type: 'json' };

const starters = ['three-column', 'settings', 'chat'] as const;

async function sources(root: string, dir: string, prefix = dir) {
  const paths = Array.from(new Bun.Glob('**/*').scanSync({ cwd: join(root, dir), onlyFiles: true })).sort();
  return Object.fromEntries(await Promise.all(paths.map(async (path) => [join(prefix, path), await readFile(join(root, dir, path), 'utf8')])));
}

async function starterArchive(root: string, name: typeof starters[number]) {
  const prefix = `${name}-starter`;
  const files = await sources(root, `templates/${name}`, prefix);
  const index = `${prefix}/index.html`;
  // Standalone projects have no handbook to navigate back to.
  files[index] = files[index]!.replace(/<a\b[^>]*\bdata-handbook-link\b[^>]*>[^<]*<\/a>/u, '');
  const vendor = `${prefix}/vendor/${library.name}`;
  const manifest = {
    name: `${name}-starter`, private: true, type: 'module',
    scripts: { dev: 'bun --bun vite', build: 'bun --bun vite build --base ./' },
    dependencies: { [library.name]: `file:./vendor/${library.name}` },
    devDependencies: { vite: library.devDependencies.vite },
  };
  const libraryManifest = {
    name: library.name, version: library.version, type: library.type,
    exports: library.exports, sideEffects: library.sideEffects,
  };
  return new Bun.Archive({
    ...files,
    ...await sources(root, 'styles', `${vendor}/styles`),
    ...await sources(root, 'behaviors', `${vendor}/behaviors`),
    [`${vendor}/package.json`]: JSON.stringify(libraryManifest, null, 2) + '\n',
    [`${prefix}/package.json`]: JSON.stringify(manifest, null, 2) + '\n',
    [`${prefix}/README.md`]: `# ${name} starter\n\n运行 \`bun install\` 和 \`bun run dev\`。运行 \`bun run build\` 生成 \`dist/\`。\n\n样式包的 ${library.version} 版随源码放在 \`vendor/${library.name}/\`，不需要额外仓库或注册表上的设计系统包。Vite 从依赖源安装。\n\n修改 \`page.css\` 布局和 \`main.ts\` 的演示数据、交互。\n`,
  }, { compress: 'gzip' }).bytes();
}

export function starterDownloads(): Plugin {
  let root: string;
  return {
    name: 'starter-downloads',
    configResolved(config) { root = config.root; },
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        const name = starters.find((id) => request.url === `/downloads/${id}.tar.gz`);
        if (!name || request.method !== 'GET') return next();
        try {
          const archive = await starterArchive(root, name);
          response.setHeader('Content-Type', 'application/gzip');
          response.end(archive);
        } catch (error) {
          next(error);
        }
      });
    },
    async generateBundle() {
      for (const name of starters) this.emitFile({ type: 'asset', fileName: `downloads/${name}.tar.gz`, source: await starterArchive(root, name) });
    },
  };
}
