import { Activity, memo, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { Button } from '@ui-sdk/react/button';
import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogTitle } from '@ui-sdk/react/dialog';
import { Bookmark, Code as CodeIcon, Focus, Minus, Plus, Shuffle, X } from 'kubai-icons-react/line';
import { Code } from '../docs/Code';
import { gap, pitch, visibleTiles, widgets, type Camera, type Placement, type Size, type Widget } from './layout';

type Point = { x: number; y: number };
const minZoom = 0.5;
const maxZoom = 2;
const favoriteKey = 'snowdrop-ui:favorite-widgets';
const interactive = 'input, textarea, button, select, a, label, [role=slider], [data-slot=slider], [contenteditable], [role=tree]';

function zoomAt(camera: Camera, point: Point, target: number) {
  const zoom = Math.min(maxZoom, Math.max(minZoom, target));
  return {
    x: point.x / zoom - (point.x / camera.zoom - camera.x),
    y: point.y / zoom - (point.y / camera.zoom - camera.y),
    zoom,
  };
}

function initialCamera(width: number, panel: boolean): Camera {
  const inset = panel && width > 760 ? 320 : 24;
  const zoom = Math.min(1, (width - inset - 16) / (pitch * 2 - gap));
  return { x: inset / zoom, y: (width <= 760 ? 60 : 20) / zoom, zoom };
}

function useCanvasGestures() {
  const canvas = useRef<HTMLDivElement>(null);
  const [camera, setCamera] = useState(() => initialCamera(window.innerWidth, true));
  const [size, setSize] = useState({ width: window.innerWidth, height: window.innerHeight });
  useLayoutEffect(() => {
    const host = canvas.current!;
    const measure = () => {
      if (host.clientWidth && host.clientHeight) setSize({ width: host.clientWidth, height: host.clientHeight });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(host);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const host = canvas.current!;
    const pointers = new Map<number, Point>();
    let space = false;
    let touched: HTMLElement | null = null;
    let scrolling: HTMLElement | null = null;
    function key(event: KeyboardEvent) {
      if (event.code !== 'Space') return;
      if (event.type === 'keyup' && !space) return;
      if (event.type === 'keydown' && event.target !== document.body && event.target !== host) return;
      event.preventDefault();
      space = event.type === 'keydown';
      host.toggleAttribute('data-hand', space);
    }
    function local(event: MouseEvent) {
      const rect = host.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    }
    function wheel(event: WheelEvent) {
      const target = (event.target as Element).closest('.wall-content, .table-scroll');
      if (!event.ctrlKey && !event.metaKey && target) {
        const vertical = event.deltaY < 0 ? target.scrollTop > 0 : target.scrollTop + target.clientHeight < target.scrollHeight - 1;
        const horizontal = event.deltaX < 0 ? target.scrollLeft > 0 : target.scrollLeft + target.clientWidth < target.scrollWidth - 1;
        if (Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? vertical : horizontal) return;
      }
      event.preventDefault();
      const point = local(event);
      const factor = event.deltaMode === 1 ? 16 : 1;
      setCamera((prev) => event.ctrlKey || event.metaKey
        ? zoomAt(prev, point, prev.zoom * Math.exp(-event.deltaY * factor / 200))
        : { ...prev, x: prev.x - event.deltaX * factor / prev.zoom, y: prev.y - event.deltaY * factor / prev.zoom });
    }
    function down(event: PointerEvent) {
      if (event.button !== 0 && event.button !== 1) return;
      const target = event.target as HTMLElement;
      if (event.pointerType === 'touch') {
        const card = target.closest<HTMLElement>('.wall-card');
        if (card !== touched) touched?.removeAttribute('data-tools');
        if (card && !target.closest(interactive)) card.setAttribute('data-tools', '');
        touched = card;
        const body = target.closest<HTMLElement>('.wall-content');
        scrolling = !pointers.size && body && body.scrollHeight > body.clientHeight + 1 ? body : null;
      }
      if (!space && event.button !== 1 && target.closest(interactive)) return;
      if (pointers.size >= 2) return;
      if (event.pointerType !== 'touch') {
        event.preventDefault();
        host.focus({ preventScroll: true });
      }
      pointers.set(event.pointerId, local(event));
      host.setPointerCapture(event.pointerId);
      host.setAttribute('data-dragging', '');
    }
    function move(event: PointerEvent) {
      const previous = pointers.get(event.pointerId);
      if (!previous) return;
      const next = local(event);
      const dx = next.x - previous.x;
      const dy = next.y - previous.y;
      if (!dx && !dy) return;
      pointers.set(event.pointerId, next);
      const other = [...pointers.values()].find((point) => point !== next);
      if (other) {
        const distance = (point: Point) => Math.hypot(other.x - point.x, other.y - point.y);
        const ratio = distance(next) / Math.max(1, distance(previous));
        setCamera((prev) => zoomAt(prev, other, prev.zoom * ratio));
      } else if (scrolling && Math.abs(dy) > Math.abs(dx) &&
        (dy > 0 ? scrolling.scrollTop > 0 : scrolling.scrollTop + scrolling.clientHeight < scrolling.scrollHeight - 1)) {
        scrolling.scrollTop -= dy;
      } else {
        setCamera((prev) => ({ ...prev, x: prev.x + dx / prev.zoom, y: prev.y + dy / prev.zoom }));
      }
    }
    function end(event: PointerEvent) {
      if (!pointers.delete(event.pointerId)) return;
      if (!pointers.size) {
        scrolling = null;
        host.removeAttribute('data-dragging');
      }
    }
    function clear() {
      pointers.clear();
      scrolling = null;
      space = false;
      host.removeAttribute('data-dragging');
      host.removeAttribute('data-hand');
    }
    host.addEventListener('wheel', wheel, { passive: false });
    host.addEventListener('pointerdown', down, true);
    host.addEventListener('pointermove', move);
    host.addEventListener('lostpointercapture', end);
    window.addEventListener('keydown', key);
    window.addEventListener('keyup', key);
    window.addEventListener('blur', clear);
    return () => {
      host.removeEventListener('wheel', wheel);
      host.removeEventListener('pointerdown', down, true);
      host.removeEventListener('pointermove', move);
      host.removeEventListener('lostpointercapture', end);
      window.removeEventListener('keydown', key);
      window.removeEventListener('keyup', key);
      window.removeEventListener('blur', clear);
    };
  }, []);
  return { canvas, camera, setCamera, size };
}

const Tile = memo(function Tile({ item, favorite, onFavorite, onSource, inert }: {
  item: Placement;
  inert: boolean;
  favorite: boolean;
  onFavorite: (id: string) => void;
  onSource: (widget: Widget) => void;
}) {
  const { widget, x, y } = item;
  return (
    <article className="wall-card panel" aria-label={widget.title} data-widget={widget.id} inert={inert}
      style={{ left: x, top: y, width: widget.columns * pitch - gap, height: widget.rows * pitch - gap }}>
      <div className="wall-content">
        <Suspense fallback={<span className="skeleton" aria-label="正在载入" />}><widget.View /></Suspense>
      </div>
      <div className="wall-actions">
        <Button data-size="icon-sm" data-variant="ghost" title="查看源码" aria-label={'查看源码 · ' + widget.title} onClick={() => onSource(widget)}>
          <CodeIcon trigger="auto" />
        </Button>
        <Button data-size="icon-sm" data-variant="ghost" title={favorite ? '取消收藏' : '收藏组件'}
          aria-label={'收藏组件 · ' + widget.title} aria-pressed={favorite} onClick={() => onFavorite(widget.id)}>
          <Bookmark trigger="auto" />
        </Button>
      </div>
    </article>
  );
});

function Source({ widget, close }: { widget: Widget; close: () => void }) {
  const [source, setSource] = useState('');
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let current = true;
    widget.source().then((text) => { if (current) setSource(text); }, () => { if (current) setFailed(true); });
    return () => { current = false; };
  }, [widget]);
  return (
    <Dialog open onOpenChange={(open) => { if (!open) close(); }}>
      <DialogBackdrop />
      <DialogContent className="workshop-dialog">
        <div className="spread">
          <DialogTitle>{widget.title}</DialogTitle>
          <DialogClose data-size="icon-sm" data-variant="ghost" aria-label="关闭源码"><X trigger="auto" /></DialogClose>
        </div>
        {source ? <Code code={source} /> : <span role="status">{failed ? '载入失败，请重新打开' : '正在载入…'}</span>}
      </DialogContent>
    </Dialog>
  );
}

function getFavorites() {
  try {
    const names = localStorage.getItem(favoriteKey)?.split(',') ?? [];
    return names.filter((id) => widgets.some((widget) => widget.id === id));
  } catch { return []; }
}

function collection(ids: string[], width: number) {
  let x = 0;
  let y = 0;
  let rowHeight = 0;
  return ids.map((id) => {
    const widget = widgets.find((item) => item.id === id)!;
    if (x && x + pitch * widget.columns > width + gap) {
      x = 0;
      y += rowHeight;
      rowHeight = 0;
    }
    const item = { x, y, widget, key: 'saved:' + widget.id };
    x += pitch * widget.columns;
    rowHeight = Math.max(rowHeight, pitch * widget.rows);
    return item;
  });
}

// Keep a short tail of recently visited cards mounted, including unsaved inputs.
function useWindow(seed: number, camera: Camera, size: Size, saved: string[] | null, freeWidth: number) {
  const previous = useRef<Placement[]>([]);
  const x = Math.floor(-camera.x / pitch);
  const y = Math.floor(-camera.y / pitch);
  const zoom = camera.zoom;
  const [cards, setCards] = useState<{ item: Placement; visible: boolean }[]>([]);
  useLayoutEffect(() => {
    const current = saved ? collection(saved, freeWidth) : visibleTiles(seed, { x: -x * pitch, y: -y * pitch, zoom }, size);
    const retained = new Map(previous.current.map((item) => [item.key, item]));
    const visible = current.map((item) => {
      const old = retained.get(item.key);
      retained.delete(item.key);
      return old && old.x === item.x && old.y === item.y ? old : item;
    });
    const held = [...retained.values()].filter((item) => item.key.startsWith(seed + ':') || item.key.startsWith('saved:')).slice(0, 28);
    previous.current = [...visible, ...held];
    setCards(previous.current.map((item, index) => ({ item, visible: index < visible.length })));
  }, [x, y, zoom, size, seed, saved, freeWidth]);
  return cards;
}

export function Wall({ active, panel, seed, shuffle, style }: {
  active: boolean; panel: boolean; seed: number; shuffle: () => void; style: CSSProperties;
}) {
  const { canvas, camera, setCamera, size } = useCanvasGestures();
  const [favorites, setFavorites] = useState(getFavorites);
  const [saved, setSaved] = useState(false);
  const [source, setSource] = useState<Widget>();
  const inset = panel && size.width > 760 ? 296 : 0;
  const bottom = panel && size.width <= 760 ? size.height * 0.5 : size.height;
  function obscured(item: Placement) {
    const left = (camera.x + item.x) * camera.zoom;
    const top = (camera.y + item.y) * camera.zoom;
    const right = left + (pitch * item.widget.columns - gap) * camera.zoom;
    const end = top + (pitch * item.widget.rows - gap) * camera.zoom;
    return right < inset + 24 || left > size.width - 24 || end < 24 || top > bottom - 24;
  }
  const center = { x: (size.width + inset) / 2, y: size.height / 2 };
  const items = useWindow(seed, camera, size, saved ? favorites : null, size.width - inset - 40);
  const reset = useCallback(() => setCamera(initialCamera(size.width, panel)), [setCamera, size.width, panel]);
  const lastWidth = useRef(size.width);
  useLayoutEffect(() => {
    if (size.width !== lastWidth.current) reset();
    lastWidth.current = size.width;
  }, [size.width, reset]);
  useEffect(() => {
    try { localStorage.setItem(favoriteKey, favorites.join(',')); } catch { /* Storage is optional. */ }
  }, [favorites]);
  const toggleFavorite = useCallback((id: string) => {
    setFavorites((ids) => ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id]);
  }, []);
  function focus(item: Placement) {
    const w = item.widget.columns * pitch - gap;
    const h = item.widget.rows * pitch - gap;
    const zoom = Math.max(minZoom, Math.min(1.5, (size.width - inset - 40) / w, (size.height - 100) / h));
    setCamera({ x: (size.width + inset) / 2 / zoom - item.x - w / 2, y: (size.height - 56) / 2 / zoom - item.y - h / 2, zoom });
  }
  function zoomBy(factor: number) {
    setCamera((prev) => zoomAt(prev, center, prev.zoom * factor));
  }
  return (
    <>
      <div className="wall" data-skin-preview={active ? '' : undefined} ref={canvas} role="region" aria-label="组件墙" tabIndex={0} data-ui-theme="" style={style}
        onFocus={(event) => {
          const target = event.target;
          if (target === event.currentTarget || !target.matches(':focus-visible')) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          const rect = target.getBoundingClientRect();
          const dx = Math.max(0, bounds.left + inset + 8 - rect.left) + Math.min(0, bounds.right - 8 - rect.right);
          const dy = Math.max(0, bounds.top + 8 - rect.top) + Math.min(0, bounds.top + bottom - 62 - rect.bottom);
          if (dx || dy) setCamera((prev) => ({ ...prev, x: prev.x + dx / prev.zoom, y: prev.y + dy / prev.zoom }));
        }}
        onDoubleClick={(event) => {
          if ((event.target as Element).closest(interactive)) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / camera.zoom - camera.x;
          const y = (event.clientY - bounds.top) / camera.zoom - camera.y;
          const hit = items.find(({ item: p, visible }) => visible && x >= p.x && y >= p.y && x <= p.x + p.widget.columns * pitch - gap && y <= p.y + p.widget.rows * pitch - gap);
          if (hit) focus(hit.item);
        }}
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget) return;
          const { key } = event;
          if (key === 'Home' || key === '0') reset();
          else if (key === '+' || key === '=') zoomBy(1.2);
          else if (key === '-') zoomBy(1 / 1.2);
          else if (key.startsWith('Arrow')) {
            const dx = Number(key === 'ArrowLeft') - Number(key === 'ArrowRight');
            const dy = Number(key === 'ArrowUp') - Number(key === 'ArrowDown');
            setCamera((prev) => ({ ...prev, x: prev.x + dx * pitch, y: prev.y + dy * pitch }));
          } else return;
          event.preventDefault();
        }}>
        <div className="wall-world" style={{ transform: 'scale(' + camera.zoom + ') translate(' + camera.x + 'px, ' + camera.y + 'px)' }}>
          {items.map(({ item, visible }) => (
            <Activity key={item.key} mode={visible ? 'visible' : 'hidden'}>
              <Tile item={item} inert={!visible || obscured(item)} favorite={favorites.includes(item.widget.id)} onSource={setSource} onFavorite={toggleFavorite} />
            </Activity>
          ))}
        </div>
      </div>
      <div className="wall-tools workstation-tools" role="group" aria-label="画布工具">
        <Button data-size="sm" data-variant="ghost" onClick={() => { setSaved(false); shuffle(); reset(); }}>
          <Shuffle trigger="auto" />换一批
        </Button>
        {(!!favorites.length || saved) && <Button data-size="sm" data-variant="ghost" aria-pressed={saved} onClick={() => { setSaved(!saved); reset(); }}>
          <Bookmark trigger="auto" /><span>{saved ? '全部' : '收藏 ' + favorites.length}</span>
        </Button>}
        <span className="tool-divider" />
        <Button data-size="icon-sm" data-variant="ghost" aria-label="缩小画布" disabled={camera.zoom <= minZoom} onClick={() => zoomBy(1 / 1.2)}><Minus trigger="auto" /></Button>
        <Button className="wall-percent" data-size="sm" data-variant="ghost" aria-label="实际尺寸" onClick={() => zoomBy(1 / camera.zoom)}>{Math.round(camera.zoom * 100)}%</Button>
        <Button data-size="icon-sm" data-variant="ghost" aria-label="放大画布" disabled={camera.zoom >= maxZoom} onClick={() => zoomBy(1.2)}><Plus trigger="auto" /></Button>
        <Button data-size="icon-sm" data-variant="ghost" aria-label="回到初始视野" title="回到初始视野" onClick={reset}><Focus trigger="auto" /></Button>
      </div>
      {saved && !favorites.length && <Button className="wall-empty" onClick={() => { setSaved(false); reset(); }}>返回组件墙</Button>}
      {source && <Source widget={source} close={() => setSource(undefined)} />}
    </>
  );
}
