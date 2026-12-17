import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Button } from '@ui-sdk/react/button';
import { Dialog, DialogBackdrop, DialogContent, DialogTitle, DialogClose } from '@ui-sdk/react/dialog';
import { Drawer, DrawerBackdrop, DrawerClose, DrawerContent, DrawerTitle } from '@ui-sdk/react/drawer';
import { Resizable, ResizablePanel, ResizableHandle, createResizableController } from '@ui-sdk/react/resizable';
import { createResizableSidebarMotion } from 'snowdrop-ui/resizable-sidebar';
import { Layers, Menu, Search, RotateCcw, Moon, Sun, type KubaiIconComponent } from 'kubai-icons-react/duotone';
import { X, Check } from 'kubai-icons-react/line';
import './workspace.css';

const prefix = 'snowdrop:atlas:v1:';

export function useSaved<Value,>(name: string, initial: Value) {
  const key = prefix + name;
  const [base] = useState(initial);
  const read = useCallback((raw: string | null): Value => {
    try {
      const parsed = raw && JSON.parse(raw);
      if (parsed != null && typeof parsed === typeof base && Array.isArray(parsed) === Array.isArray(base)) return parsed;
    } catch { return base; }
    return base;
  }, [base]);
  const [value, setValue] = useState<Value>(() => {
    try { return read(localStorage.getItem(key)); } catch { return initial; }
  });
  const previous = useRef(value);
  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.key !== key && event.key !== null) return;
      previous.current = read(event.newValue);
      setValue(previous.current);
    }
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [key, read]);
  useEffect(() => {
    if (Object.is(previous.current, value)) return;
    previous.current = value;
    try { localStorage.setItem(key, JSON.stringify(value)); }
    catch { window.dispatchEvent(new Event('atlas-storage-error')); }
  }, [key, value]);
  return [value, setValue] as const;
}

export function Modal({ title, children, close }: { title: string; children: ReactNode; close: () => void }) {
  return <Dialog open onOpenChange={open => { if (!open) close(); }}>
    <DialogBackdrop />
    <DialogContent>
      <DialogTitle>{title}</DialogTitle>
      <div className="dialog-body stack">{children}</div>
      <DialogClose aria-label="关闭" data-size="icon-sm"><X trigger="auto" /></DialogClose>
    </DialogContent>
  </Dialog>;
}

export function Sheet({ title, close, children }: { title: string; close: () => void; children: ReactNode }) {
  return <Drawer side="end" open onOpenChange={open => { if (!open) close(); }}>
    <DrawerBackdrop />
    <DrawerContent>
      <div className="drawer-head">
        <DrawerTitle>{title}</DrawerTitle>
        <DrawerClose render={<Button data-size="icon-sm" aria-label="关闭" />}><X trigger="auto" /></DrawerClose>
      </div>
      <div className="drawer-body stack">{children}</div>
    </DrawerContent>
  </Drawer>;
}

export function Entry({ title, label, value = '', save, close, choices = [] }: {
  title: string; label: string; value?: string; save: (text: string, choice: string) => string | void;
  close: () => void; choices?: string[];
}) {
  const [error, setError] = useState('');
  return <Modal title={title} close={close}>
    <form className="stack" onSubmit={event => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      const text = String(form.get('text')).trim();
      const reason = text ? save(text, String(form.get('choice') ?? '')) : '请填写' + label;
      if (reason) setError(reason);
      else close();
    }}>
      <label className="field">{label}<input name="text" className="input" required defaultValue={value} /></label>
      {choices.length > 0 && <select className="input" name="choice" aria-label="选项">
        {choices.map(choice => <option key={choice}>{choice}</option>)}
      </select>}
      {error && <span role="alert">{error}</span>}
      <Button data-variant="primary" type="submit"><Check trigger="auto" />确定</Button>
    </form>
  </Modal>;
}

export function SearchBox({ value, change, label }: { value: string; change: (next: string) => void; label: string }) {
  return <div className="atlas-search input-group"><Search trigger="auto" />
    <input type="search" className="input" value={value} placeholder={label} aria-label={label}
      onChange={event => change(event.target.value)} />
  </div>;
}

export function TextImport({ label, receive }: { label: string; receive: (name: string, text: string) => void }) {
  const picker = useRef<HTMLInputElement>(null);
  const [error, setError] = useState('');
  return <>
    <Button type="button" data-size="sm" onClick={() => picker.current?.click()}>{label}</Button>
    <input ref={picker} type="file" hidden aria-label={label} accept=".txt,.md,.csv" onChange={async event => {
      const file = event.target.files?.[0];
      event.target.value = '';
      if (!file) return;
      if (file.size > 100000 || !/\.(txt|md|csv)$/i.test(file.name)) return setError('请选择 100 KB 以内的 TXT、Markdown 或 CSV');
      try { receive(file.name, await file.text()); setError(''); }
      catch { setError('无法读取文件，请重试'); }
    }} />
    {error && <span role="alert">{error}</span>}
  </>;
}

export function Empty({ children }: { children: ReactNode }) {
  return <div className="atlas-empty" role="status">{children}</div>;
}

export type Navigation = [string, KubaiIconComponent, number?][];

export function Workspace({ name, items, page, navigate, actions, children, footer }: {
  name: string; items: Navigation; page: string; navigate: (page: string) => void;
  actions?: ReactNode; children: ReactNode; footer?: (close: () => void) => ReactNode;
}) {
  const [controller] = useState(createResizableController);
  const [open, setOpen] = useSaved('sidebar', true);
  const [width, setWidth] = useSaved('width', 19);
  const [density, setDensity] = useSaved('density', '标准');
  const [initial] = useState(open ? width : 0);
  const [animate] = useState(() => createResizableSidebarMotion(() => document.getElementById('atlas-sidebar')));
  const [panel, setPanel] = useState('');
  const [query, setQuery] = useState('');
  const [error, setError] = useState(false);
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark' ||
    (!document.documentElement.dataset.theme && matchMedia('(prefers-color-scheme: dark)').matches));
  const close = () => setPanel('');
  const go = (next: string) => { navigate(next); close(); };
  const search = () => { setQuery(''); setPanel('search'); };
  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        search();
      }
    };
    const warn = () => setError(true);
    window.addEventListener('keydown', key);
    window.addEventListener('atlas-storage-error', warn);
    return () => {
      window.removeEventListener('keydown', key);
      window.removeEventListener('atlas-storage-error', warn);
    };
  }, []);
  const links = (filter: string) => items.filter(([label]) => label.includes(filter.trim())).map(([label, Icon, count]) =>
    <button type="button" key={label} className="atlas-link" aria-current={label === page ? 'page' : undefined} onClick={() => go(label)}>
      <Icon trigger="auto" /><span>{label}</span>{count !== undefined && <small>{count}</small>}
    </button>);
  const sidebar = <nav className="atlas-nav" aria-label={name}>
    <div className="atlas-brand"><Layers trigger="auto" />Atlas <span>{name}</span></div>
    <button type="button" className="atlas-link" onClick={search}><Search trigger="auto" /><span>快速跳转</span><small>⌘ K</small></button>
    <div className="atlas-group">工作区</div>
    {links('')}
    {footer?.(close)}
    <div className="atlas-account">
      <button type="button" className="atlas-link" onClick={() => setPanel('profile')}>
        <strong className="atlas-initial">林</strong><span>林知</span><small>设置</small>
      </button>
    </div>
  </nav>;
  return <div className="atlas" data-spacing={density}>
    <Resizable className="atlas-layout" controller={controller} onLayoutChange={(layout, details) => {
      animate(layout, details);
      setOpen(layout[0] !== 0);
    }} onLayoutCommit={layout => { if (layout[0]) setWidth(layout[0]); }}>
      <ResizablePanel id="atlas-sidebar" defaultSize={initial} className="resizable-sidebar" minSize={14} maxSize={32} collapsible>
        <div className="resizable-sidebar-content">{sidebar}</div>
      </ResizablePanel>
      <ResizableHandle aria-label="调整导航宽度" className="atlas-handle" />
      <ResizablePanel minSize={50} className="atlas-main">
        <header className="atlas-top">
          <Button data-size="icon-sm" data-variant="ghost" aria-label="切换导航" onClick={() => {
            if (matchMedia('(max-width: 48rem)').matches) setPanel('nav');
            else if (open) controller.collapse('atlas-sidebar');
            else controller.expand('atlas-sidebar');
          }}><Menu trigger="auto" /></Button>
          <h1>{page}</h1>
          <div className="row">{actions}</div>
        </header>
        {error && <div role="alert">浏览器未能保存更改，请检查本地存储空间。</div>}
        <main key={page} className="atlas-content">{children}</main>
      </ResizablePanel>
    </Resizable>
    {panel === 'nav' && <Sheet title="导航" close={close}>{sidebar}</Sheet>}
    {panel === 'search' && <Modal title="快速跳转" close={close}>
      <SearchBox label="搜索页面" value={query} change={setQuery} />
      {links(query).length ? links(query) : <Empty>没有匹配的页面</Empty>}
    </Modal>}
    {panel === 'profile' && <Modal title="林知 · 显示设置" close={close}>
      <label className="field">内容密度<select className="input" value={density} onChange={event => setDensity(event.target.value)}>
        {['舒适', '标准', '紧凑'].map(option => <option key={option}>{option}</option>)}
      </select></label>
      <Button onClick={() => {
        const theme = dark ? 'light' : 'dark';
        document.documentElement.dataset.theme = theme;
        setDark(!dark);
        try { localStorage.setItem('snowdrop-ui:theme', theme); } catch { setError(true); }
      }}>{dark ? <Sun trigger="auto" /> : <Moon trigger="auto" />}切换到{dark ? '浅色' : '深色'}</Button>
      <Button data-tone="danger" onClick={() => setPanel('reset')}><RotateCcw trigger="auto" />恢复演示数据</Button>
    </Modal>}
    {panel === 'reset' && <Modal title="清除所有 Atlas 模板的本地更改？" close={close}>
      <Button data-tone="danger" data-variant="primary" onClick={() => {
        try {
          for (const key of Object.keys(localStorage)) if (key.startsWith(prefix)) localStorage.removeItem(key);
          location.reload();
        } catch { setError(true); close(); }
      }}>确认恢复</Button>
    </Modal>}
  </div>;
}
