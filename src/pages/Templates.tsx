import { useState, useRef, useLayoutEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Button } from '@ui-sdk/react/button';
import { ExternalLink, Code as Source, Monitor, Tablet, Smartphone } from 'kubai-icons-react/line';
import type { AppId } from '../../templates/apps/catalog';
import { usePreviewSearch } from '../docs/theme';
import { Code } from '../docs/Code';
import { APPLICATIONS, pageNeighbors } from '../sections';
import { PageFoot } from '../docs/PageFoot';
import './component-page.css';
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

export default function TemplatePage() {
  const { id } = useParams();
  const app = APPLICATIONS.find(item => item.id === id);
  if (!app) return <main className="page"><p className="docs-message">没有这个应用模板。<Link to="/templates">回到模板总览</Link></p></main>;
  return <ApplicationDetails key={app.id} app={app} />;
}

function ApplicationDetails({ app }: { app: typeof APPLICATIONS[number] }) {
  const search = usePreviewSearch();
  const [size, resize] = useState(() => matchMedia('(max-width: 48rem)').matches ? 390 : 1280);
  const [source, setSource] = useState<Record<string, string>>();
  const [path, setPath] = useState('main.tsx');
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [code, showCode] = useState(false);
  const url = app.path + '/preview' + search;

  async function load(action: 'source' | 'download') {
    setError(false);
    setLoading(true);
    try {
      const content = source ?? await files(app.id);
      setSource(content);
      if (action === 'download') await download(app.id, content);
      else showCode(true);
    } catch { setError(true); }
    finally { setLoading(false); }
  }

  return <main className="page template-detail">
    <header className="component-head">
      <Link className="component-group" to={{ pathname: '/templates', search, hash: '应用模板' }}>应用模板</Link>
      <h1>{app.title}</h1>
      <p>{app.note}</p>
    </header>
    <div className="demo-frame">
      <div className="template-toolbar spread">
        <div className="row">
          {([[ '桌面', Monitor, 1280 ], [ '平板', Tablet, 768 ], [ '手机', Smartphone, 390 ]] as const).map(([name, Icon, width]) =>
            <Button key={name} aria-pressed={!code && size === width} data-size="sm" data-variant={!code && size === width ? 'default' : 'ghost'}
              onClick={() => { resize(width); showCode(false); }}><Icon trigger="auto" />{name}</Button>)}
          <Button data-size="sm" aria-pressed={code} data-variant={code ? 'default' : 'ghost'} disabled={loading} onClick={() => load('source')}><Source trigger="auto" />源码</Button>
        </div>
        <div className="row">
          <Button data-size="sm" disabled={loading} onClick={() => load('download')}>下载 ZIP</Button>
          <Button render={<Link target="_blank" rel="noreferrer" to={url} />} data-size="sm" data-variant="primary"><ExternalLink trigger="auto" />独立打开</Button>
        </div>
      </div>
      {error && <p role="alert">载入失败，请重试。</p>}
      <div hidden={code}><Preview title={app.title} url={url} width={size} /></div>
      {code && source && <div className="stack">
        <select className="input" aria-label="源码文件" value={path} onChange={event => setPath(event.target.value)}>
          {Object.keys(source).sort().map(file => <option key={file}>{file}</option>)}
        </select>
        <Code code={source[path]!} lang={path.split('.').at(-1)} />
      </div>}
    </div>
    <p className="component-source">演示数据保存在本机，可在账户菜单中恢复。下载包包含完整的 Atlas 示例工程。</p>
    <PageFoot {...pageNeighbors(app)} />
  </main>;
}
