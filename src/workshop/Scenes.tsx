import { lazy, Suspense, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@ui-sdk/react/button';
import { Input } from '@ui-sdk/react/input';
import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogTitle } from '@ui-sdk/react/dialog';
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/react/menu';
import { Resizable, ResizableHandle, ResizablePanel } from '@ui-sdk/react/resizable';
import { Monitor, Smartphone, Tablet, MoreHorizontal, ArrowUpRight } from 'kubai-icons-react/line';
import { ExamplePreview, examplesOf } from '../docs/examples';
import { comparisons } from '../docs/comparisons';
import { usePreviewSearch } from '../docs/theme';
import { sectionById } from '../sections';
import { Selector } from './Panel';
import Kanban, { board, type KanbanCard } from '../../templates/blocks/kanban';

const Workbench = lazy(async () => ({ default: (await import('../../templates/workbench')).WorkbenchTemplate }));
const Agenda = lazy(() => import('../../templates/blocks/agenda'));
const Chat = lazy(() => import('../../templates/blocks/chat'));
const Settings = lazy(() => import('../../templates/blocks/settings'));

export const scenes = [
  { label: '组件墙', value: 'wall' }, { label: '工作台', value: 'workspace' },
  { label: '看板', value: 'board' }, { label: '日程', value: 'agenda' },
  { label: '会话', value: 'chat' }, { label: '设置', value: 'settings' },
];
const devices = [
  { label: '桌面', icon: Monitor, width: null },
  { label: '平板', icon: Tablet, width: 768 },
  { label: '手机', icon: Smartphone, width: 390 },
];
const minWidth = 320;

function Board() {
  const [columns, update] = useState(board);
  const [column, add] = useState('');
  const [message, announce] = useState('');
  function move(id: string, target: string) {
    const source = columns.find((lane) => lane.cards.some((item) => item.id === id));
    const card = source?.cards.find((item) => item.id === id);
    const destination = columns.find((lane) => lane.id === target);
    if (!card || !destination || source === destination) return;
    update(columns.map((lane) => ({ ...lane, cards: lane === destination
      ? [card, ...lane.cards] : lane.cards.filter((item) => item.id !== id) })));
    announce(card.title + '已移到' + destination.title);
  }
  return (
    <>
      <Kanban columns={columns} onAdd={add} onMove={move} actions={(card, current) => (
        <Menu>
          <MenuTrigger data-size="icon-sm" data-variant="ghost" aria-label={'移动' + card.title}>
            <MoreHorizontal trigger="auto" />
          </MenuTrigger>
          <MenuContent align="end">
            {columns.filter((lane) => lane.id !== current).map((lane) => (
              <MenuItem key={lane.id} value={lane.id} label={lane.title} onSelect={() => move(card.id, lane.id)}>移到{lane.title}</MenuItem>
            ))}
          </MenuContent>
        </Menu>
      )} />
      <span className="visually-hidden" role="status">{message}</span>
      <Dialog open={!!column} onOpenChange={(open) => { if (!open) add(''); }}>
        <DialogBackdrop />
        <DialogContent>
          <DialogTitle>新建卡片</DialogTitle>
          <form className="stack" onSubmit={(event) => {
            event.preventDefault();
            const title = String(new FormData(event.currentTarget).get('title')).trim();
            if (!title) return;
            const card: KanbanCard = { title, id: crypto.randomUUID(), tags: [], owner: '林知', project: '设计系统', priority: '中', due: '11月12日' };
            update(columns.map((lane) => lane.id === column ? { ...lane, cards: [card, ...lane.cards] } : lane));
            add('');
          }}>
            <Input name="title" required maxLength={64} pattern=".*\S.*" placeholder="任务标题" aria-label="任务标题" />
            <div className="dialog-actions"><DialogClose>取消</DialogClose><Button type="submit" data-variant="primary">新建</Button></div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}

export function Comparisons({ group, choose }: { group: string; choose: (name: string) => void }) {
  const search = usePreviewSearch();
  const family = comparisons.find((item) => item.id === group);
  const section = sectionById(group);
  const options = comparisons.map(({ id, label }) => ({ value: id, label }));
  if (section && !family) options.unshift({ value: group, label: section.title });
  return (
    <div className="skin-comparisons">
      <Selector label="对照场景" items={options} value={group} onChange={choose} />
      {(family?.examples ?? [group]).map((key) => {
        const [id, slug] = key.split('/');
        const entry = examplesOf(id!).find((item) => !slug || item.slug === slug);
        const target = sectionById(id!);
        if (!entry || !target) return null;
        return (
          <section key={key}>
            <Link to={{ pathname: target.path, search, hash: 'example-' + id + '-' + entry.slug }}>
              {target.title}<ArrowUpRight size={16} trigger="auto" />
            </Link>
            <ExamplePreview entry={entry} inheritSkin />
          </section>
        );
      })}
    </div>
  );
}

function PreviewFrame({ children }: { children: ReactNode }) {
  const group = useRef<HTMLDivElement>(null);
  const [available, setAvailable] = useState(0);
  const [requested, setRequested] = useState<number | null>(null);

  // Resize the right half and mirror it to the left of the centre line. A
  // percentage of this half is the same percentage of the whole canvas.
  useLayoutEffect(() => {
    const element = group.current!;
    const measure = () => setAvailable(Math.round(element.getBoundingClientRect().width * 2));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const width = Math.min(requested ?? available, available);
  const percent = available ? width / available * 100 : 100;
  const pixel = 100 / Math.max(available, 1);
  return (
    <>
      <Resizable className="preview-resizer" ref={group} layout={[percent, 100 - percent]}
        step={pixel} largeStep={pixel * 10} onLayoutChange={([size], { reason }) => {
          if (reason === 'resize' || size == null) return;
          const next = Math.round(available * size / 100);
          setRequested(reason === 'handle-reset' || next >= available ? null : next);
        }}>
        <ResizablePanel defaultSize={100} minSize={`${minWidth / 2}px`}>{children}</ResizablePanel>
        <ResizableHandle className="preview-grip" aria-label="调整画布宽度" aria-valuetext={width + ' px'}
          title="拖动调整画布宽度，双击恢复桌面" disabled={available <= minWidth} />
        <ResizablePanel defaultSize={0} aria-hidden="true" />
      </Resizable>
      <div className="workstation-tools device-controls" role="group" aria-label="预览宽度">
        <span className="preview-width">{width} px</span>
        <span className="tool-divider" />
        {devices.map((item) => (
          <Button key={item.label} data-size="icon-sm" data-variant="ghost" title={item.label}
            aria-label={item.label} aria-pressed={requested === item.width} onClick={() => setRequested(item.width)}>
            <item.icon trigger="auto" />
          </Button>
        ))}
      </div>
    </>
  );
}

export function Business({ scene, style }: { scene: string; style: CSSProperties }) {
  return (
    <PreviewFrame>
      <div key={scene} className="business-window" style={style} data-skin-preview data-ui-theme="" data-scene={scene}>
        <Suspense fallback={<span className="field-hint">载入中…</span>}>
          {scene === 'workspace' && <Workbench />}
          {scene === 'board' && <Board />}
          {scene === 'agenda' && <Agenda />}
          {scene === 'chat' && <Chat />}
          {scene === 'settings' && <Settings />}
        </Suspense>
      </div>
    </PreviewFrame>
  );
}
