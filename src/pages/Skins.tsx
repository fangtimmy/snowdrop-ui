import { Activity, useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Button } from '@ui-sdk/react/button';
import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogTitle, DialogTrigger } from '@ui-sdk/react/dialog';
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control';
import { ClipboardCheck, Code as CodeIcon, Eye, LayoutGrid, Redo, Share, Sliders, Snowflake, Undo } from 'kubai-icons-react/duotone';
import { Download, X } from 'kubai-icons-react/line';
import { ThemeMenu } from '../docs/DocsShell';
import { Code } from '../docs/Code';
import { usePreviewSearch, useTheme } from '../docs/theme';
import { comparisons } from '../docs/comparisons';
import { declarations, encodeSkin } from '../docs/skin';
import { sectionById } from '../sections';
import { Wall } from '../workshop/Wall';
import { Panel, Selector } from '../workshop/Panel';
import { Business, Comparisons, scenes } from '../workshop/Scenes';
import { useEditor, type Editor } from '../workshop/editor';
import './skins.css';

function ExportSkin({ editor }: { editor: Editor }) {
  const [all, setAll] = useState(false);
  const defaults = declarations(editor.base);
  const tokens = Object.entries(declarations(editor.skin));
  const changes = tokens.filter(([key, value]) => defaults[key] !== value);
  const output = all || !changes.length ? tokens : changes;
  const css = [':root {', ...output.map(([name, value]) => '  ' + name + ': ' + value + ';'), '}'].join('\n');
  return (
    <Dialog>
      <DialogTrigger data-size="sm" data-variant="primary" aria-label="获取代码" className="skin-export">
        <CodeIcon trigger="auto" /><span>获取代码</span>
      </DialogTrigger>
      <DialogBackdrop />
      <DialogContent className="workshop-dialog skins-output">
        <div className="spread">
          <DialogTitle>导出皮肤</DialogTitle>
          <DialogClose data-size="icon-sm" data-variant="ghost" aria-label="关闭导出"><X trigger="auto" /></DialogClose>
        </div>
        <p className="skins-output-note">
          先导入 <code>snowdrop-ui/styles.css</code>
          {editor.softSkin && <>，再导入 <code>snowdrop-ui/skins/soft.css</code></>}，最后粘贴以下 CSS。
        </p>
        <Code lang="css" code={css} />
        <div className="spread skin-download">
          <label className="choice">
            <input className="checkbox" type="checkbox" disabled={!changes.length} checked={all || !changes.length} onChange={(e) => setAll(e.target.checked)} />
            包含默认值
          </label>
          <a download="skin.css" href={'data:text/css;charset=utf-8,' + encodeURIComponent(css + '\n')}>
            <Download trigger="auto" size={16} />下载 skin.css
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function ShareSkin({ editor }: { editor: Editor }) {
  const [result, setResult] = useState('');
  const [link, setLink] = useState('');
  useEffect(() => {
    if (!result) return;
    const timer = window.setTimeout(() => setResult(''), 2200);
    return () => clearTimeout(timer);
  }, [result]);
  async function share() {
    const url = new URL(location.href);
    url.searchParams.set('draft', encodeSkin(editor.skin));
    url.searchParams.set('skin', editor.softSkin ? 'soft' : 'flat');
    try {
      await navigator.clipboard.writeText(url.href);
      setResult('已复制分享链接');
    } catch { setLink(url.href); }
  }
  return (
    <>
      <Button data-size="icon-sm" data-variant="ghost" aria-label="分享皮肤" title="复制分享链接" onClick={share}>
        {result ? <ClipboardCheck trigger="auto" /> : <Share trigger="auto" />}
      </Button>
      {result && <span role="status" className="workshop-status">{result}</span>}
      <Dialog open={!!link} onOpenChange={(open) => { if (!open) setLink(''); }}>
        <DialogBackdrop />
        <DialogContent>
          <DialogTitle>复制分享链接</DialogTitle>
          <input className="input" readOnly aria-label="分享链接" onFocus={(event) => event.currentTarget.select()} value={link} />
          <DialogClose>完成</DialogClose>
        </DialogContent>
      </Dialog>
    </>
  );
}

function History({ editor }: { editor: Editor }) {
  return (
    <div className="workshop-icons history-tools">
      <Button data-variant="ghost" data-size="icon-sm" aria-label="撤销" title="撤销" disabled={!editor.history.past.length} onClick={() => editor.step(false)}>
        <Undo trigger="auto" />
      </Button>
      <Button data-variant="ghost" data-size="icon-sm" aria-label="重做" title="重做" disabled={!editor.history.future.length} onClick={() => editor.step(true)}>
        <Redo trigger="auto" />
      </Button>
      <Button data-variant="ghost" data-size="icon-sm" aria-label="按住对比初始皮肤" title="按住对比初始皮肤" aria-pressed={editor.comparing}
        onPointerDown={(event) => { event.currentTarget.setPointerCapture(event.pointerId); editor.compare(true); }}
        onKeyDown={(event) => { if (event.key === ' ' || event.key === 'Enter') editor.compare(true); }}
        onKeyUp={() => editor.compare(false)} onBlur={() => editor.compare(false)}>
        <Eye trigger="auto" />
      </Button>
    </div>
  );
}

function useSmallScreen() {
  const [small, setSmall] = useState(() => matchMedia('(max-width: 760px)').matches);
  const [open, setOpen] = useState(!small);
  useEffect(() => {
    const media = matchMedia('(max-width: 760px)');
    const update = () => { setSmall(media.matches); setOpen(!media.matches); };
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  return { small, open, setOpen };
}

export default function SkinsPage() {
  const editor = useEditor();
  const colors = useTheme();
  const search = usePreviewSearch();
  const { small, open, setOpen } = useSmallScreen();
  const opener = useRef<HTMLButtonElement>(null);
  const [params, setParams] = useSearchParams();
  const selected = params.get('scene');
  const group = params.get('compare') ?? '';
  const compare = comparisons.some((item) => item.id === group) || !!sectionById(group);
  const scene = compare ? 'compare' : scenes.find((item) => item.value === selected)?.value ?? 'wall';
  const seed = Number(params.get('wall')) >>> 0;
  const links = [...scenes, { label: '对照', value: 'compare' }];
  const tokens = declarations(editor.comparing ? editor.base : editor.skin);
  useEffect(() => { document.title = '皮肤工坊 · Snowdrop UI'; }, []);
  useEffect(() => {
    // A shared URL seeds the locally saved draft once. Remove the snapshot
    // so refreshing after an edit will load the user's current changes.
    if (params.has('draft')) {
      const next = new URLSearchParams(params);
      next.delete('draft');
      setParams(next, { replace: true });
    }
  }, [params, setParams]);
  function closePanel() {
    setOpen(false);
    requestAnimationFrame(() => opener.current?.focus({ preventScroll: true }));
  }
  function choose(value: string, comparison = 'actions') {
    const next = new URLSearchParams(params);
    if (value === 'compare') next.set('compare', comparison);
    else next.delete('compare');
    if (value === 'wall' || value === 'compare') next.delete('scene');
    else next.set('scene', value);
    setParams(next, { replace: true });
    if (small) setOpen(false);
  }
  function shuffle() {
    const next = new URLSearchParams(params);
    next.set('wall', String(crypto.getRandomValues(new Uint32Array(1))[0]));
    setParams(next, { replace: true });
  }
  return (
    <main className="workshop" data-panel={open || undefined} data-view={scene} aria-label="皮肤工坊"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && !event.defaultPrevented && open && !document.querySelector('[role="dialog"], [popover]:popover-open')) closePanel();
      }}>
      <header className="workshop-top">
        <div className="workshop-start">
          <Link className="workshop-brand" to={{ pathname: '/', search }} aria-label="返回 Snowdrop UI 手册" title="返回手册" data-kubai-trigger>
            <Snowflake size={24} trigger="auto" /><span>Snowdrop UI</span>
          </Link>
          <span className="tool-divider" />
          <History editor={editor} />
        </div>
        <div className="scene-picker">
          <SegmentedControl aria-label="预览场景" value={scene} onValueChange={(v) => { if (v) choose(v); }}>
            <SegmentedControlIndicator />
            {links.map(({ label, value }) => <SegmentedControlItem key={value} value={value}>{label}</SegmentedControlItem>)}
          </SegmentedControl>
        </div>
        <div className="scene-select"><Selector items={links} label="预览场景" value={scene} onChange={choose} /></div>
        <div className="workshop-icons workshop-end">
          <Link className="workshop-library" to={{ pathname: '/components', search }} title="在组件库中预览" aria-label="在组件库中预览">
            <LayoutGrid size={17} trigger="auto" />
          </Link>
          <ThemeMenu colors={colors} />
          <ShareSkin editor={editor} />
          <ExportSkin editor={editor} />
        </div>
      </header>
      {open ? <Panel editor={editor} onClose={closePanel} /> : (
        <Button className="open-skin-panel" ref={opener} data-size="sm" title="打开皮肤参数" aria-label="打开皮肤参数"
          onClick={() => { setOpen(true); requestAnimationFrame(() => document.querySelector<HTMLElement>('.panel-tools button')?.focus()); }}>
          <Sliders trigger="auto" /><span>调节皮肤</span>
        </Button>
      )}
      {small && open && <div className="mobile-history"><History editor={editor} /></div>}
      <div className="workshop-stage">
        <Activity mode={scene === 'wall' ? 'visible' : 'hidden'}>
          <Wall active={scene === 'wall'} seed={seed} shuffle={shuffle} panel={open} style={tokens as CSSProperties} />
        </Activity>
        {scene !== 'wall' && (
          <div className="workshop-page" key={scene}>
            {scene === 'compare'
              ? <div className="workshop-compare" data-skin-preview data-ui-theme="" style={tokens as CSSProperties}>
                <Comparisons group={group} choose={(key) => choose('compare', key)} />
              </div>
              : <Business scene={scene} style={tokens as CSSProperties} />}
          </div>
        )}
      </div>
    </main>
  );
}
