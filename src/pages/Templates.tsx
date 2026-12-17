import { useState, useRef, useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@ui-sdk/react/button';
import { ExternalLink, Code as Source, Monitor, Tablet, Smartphone } from 'kubai-icons-react/line';
import { catalog, type AppId } from '../../templates/apps/catalog';
import { usePreviewSearch } from '../docs/theme';
import { Code } from '../docs/Code';
import './templates.css';

const sources = import.meta.glob<string>(['../../templates/apps/*.{tsx,ts,css}', '../../templates/blocks/kanban.tsx'], { query: '?raw', import: 'default' });

function Preview({ url, title, width }: { url: string; title: string; width: number }) {
  const stage = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setScale(Math.min(1, entry.contentRect.width / width));
    });
    observer.observe(stage.current!);
    return () => observer.disconnect();
  }, [width]);
  return <div className="template-stage" ref={stage}>
    <div style={{ width: width * scale, height: 800 * scale, marginInline: 'auto' }}>
      <iframe title={title} src={import.meta.env.BASE_URL + url.slice(1)} style={{ width, height: 800, transform: 'scale(' + scale + ')' }} />
    </div>
  </div>;
}

async function files(id: AppId) {
  const content: Record<string, string> = {};
  await Promise.all(Object.entries(sources).map(async ([path, read]) => {
    content[path.slice('../../templates/'.length)] = (await read()).replace('snowdrop-ui/resizable-sidebar', '../motion/resizable-sidebar.js');
  }));
  const [styles, motion, declarations, license, patches] = await Promise.all([
    import('../../styles/index.css?inline'), import('../../motion/resizable-sidebar.js?raw'),
    import('../../motion/resizable-sidebar.d.ts?raw'), import('../../LICENSE?raw'),
    import.meta.glob<string>('../../patches/*.patch', { query: '?raw', import: 'default' }),
  ]);
  content['snowdrop.css'] = styles.default;
  content['motion/resizable-sidebar.js'] = motion.default;
  content['motion/resizable-sidebar.d.ts'] = declarations.default;
  content['LICENSE'] = license.default;
  const patchedDependencies: Record<string, string> = {};
  for (const [path, read] of Object.entries(patches)) {
    const dest = path.slice('../../'.length);
    content[dest] = await read();
    patchedDependencies[decodeURIComponent(dest.slice('patches/'.length, -6))] = dest;
  }
  content['README.md'] = '# Atlas · ' + id + '\n\n使用 Bun：bun install，然后 bun run dev。构建：bun run build。\n所有数据仅保存在当前浏览器。邮件、AI 和部署使用本地模拟。';
  content['main.tsx'] = "import { createRoot } from 'react-dom/client';\nimport './snowdrop.css';\nimport Atlas from './apps';\ntry { document.documentElement.dataset.theme = localStorage.getItem('snowdrop-ui:theme') || ''; } catch {}\ncreateRoot(document.getElementById('root')!).render(<Atlas id='" + id + "' />);\n";
  content['index.html'] = '<!doctype html><html lang="zh-CN" data-ui><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}body{margin:0}</style></head><body><div id="root"></div><script type="module" src="/main.tsx"></script></body></html>';
  content['package.json'] = JSON.stringify({ name: 'atlas-' + id, private: true, type: 'module', patchedDependencies, scripts: { dev: 'bun --bun vite', build: 'bun --bun vite build' }, dependencies: {
    '@ui-sdk/core': '0.1.0-beta.25', '@ui-sdk/react': '0.1.0-beta.25', 'kubai-icons-react': '^0.24.0', react: '^19', 'react-dom': '^19', vite: '^8',
  } }, null, 2);
  content['tsconfig.json'] = JSON.stringify({ compilerOptions: { jsx: 'react-jsx' } });
  return content;
}

async function download(id: AppId, content: Record<string, string>) {
  const { zipSync, strToU8 } = await import('fflate');
  const archive = zipSync(Object.fromEntries(Object.entries(content).map(([name, source]) => [name, strToU8(source)])));
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([new Uint8Array(archive)], { type: 'application/zip' }));
  link.download = 'atlas-' + id + '.zip';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

export default function Templates() {
  const search = usePreviewSearch();
  const [size, resize] = useState(0);
  const [preview, setPreview] = useState<AppId>();
  const [source, setSource] = useState<Record<string, string>>();
  const [path, setPath] = useState('main.tsx');
  const [error, setError] = useState(false);
  const [query, setQuery] = useState('');
  const request = useRef(0);
  const results = catalog.filter(item => (item.title + item.note + item.id).toLowerCase().includes(query.trim().toLowerCase()));
  return <main className="page template-gallery">
    <header className="masthead stack"><h1>应用模板</h1>
      <p>十个可交互的 Atlas 应用场景。数据保存在本机，从左下角账户菜单可以恢复初始数据。</p>
      <input className="input" type="search" placeholder="搜索模板…" aria-label="搜索模板" value={query} onChange={event => setQuery(event.target.value)} />
    </header>
    {!results.length && <p role="status">没有匹配的模板，请换个关键词。</p>}
    <div className="template-grid">{results.map(({ id, title, note }) => {
      const url = '/templates/' + id + search;
      return <article key={id} className="stack" data-expanded={preview === id}>
        {preview === id ? <>
          <div className="row">
            {([['桌面', Monitor, 0], ['平板', Tablet, 768], ['手机', Smartphone, 390]] as const).map(([name, Icon, width]) => <Button key={name} aria-pressed={size === width} data-size="sm" onClick={() => resize(width)}><Icon trigger="auto" />{name}</Button>)}
            <Button data-size="sm" onClick={() => setPreview(undefined)}>收起</Button>
          </div>
          <Preview title={title} url={url} width={size || 1280} />
        </> : <button type="button" className="template-shot" aria-label={'预览' + title} onClick={() => { request.current++; setError(false); setPreview(id); setSource(undefined); resize(0); }}>
          <img src={import.meta.env.BASE_URL + 'shots/templates/' + id + '.jpg'} alt="" loading="lazy" />
        </button>}
        <h2>{title}</h2><p>{note}</p>
        <div className="row">
          <Button render={<Link target="_blank" rel="noreferrer" to={url} />} data-size="sm" data-variant="primary"><ExternalLink trigger="auto" />独立打开</Button>
          <Button data-size="sm" onClick={async () => {
            setPreview(id); setSource(undefined); setError(false); setPath('main.tsx');
            const current = ++request.current;
            try {
              const content = await files(id);
              if (current === request.current) setSource(content);
            } catch { if (current === request.current) setError(true); }
          }}><Source trigger="auto" />源码</Button>
          {preview === id && source && <Button data-size="sm" onClick={() => download(id, source).catch(() => setError(true))}>下载 ZIP</Button>}
        </div>
        {preview === id && error && <p role="alert">载入失败，请重试。</p>}
        {preview === id && source && <div className="stack">
          <select className="input" aria-label="源码文件" value={path} onChange={event => setPath(event.target.value)}>{Object.keys(source).sort().map(file => <option key={file}>{file}</option>)}</select>
          <Code code={source[path]!} lang={path.split('.').at(-1)} />
        </div>}
      </article>;
    })}</div>
  </main>;
}
