import { lazy, Suspense, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@ui-sdk/react/button';
import { Input } from '@ui-sdk/react/input';
import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogTitle } from '@ui-sdk/react/dialog';
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/react/menu';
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
  { label: '桌面', icon: Monitor, width: '100%' },
  { label: '平板', icon: Tablet, width: '768px' },
  { label: '手机', icon: Smartphone, width: '390px' },
];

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
        if (!entry) return null;
        return (
          <section key={key}>
            <Link to={{ pathname: '/components/' + id, search, hash: 'example-' + id + '-' + entry.slug }}>
              {sectionById(id!)?.title}<ArrowUpRight size={16} trigger="auto" />
            </Link>
            <ExamplePreview entry={entry} inheritSkin />
          </section>
        );
      })}
    </div>
  );
}

export function Business({ scene, style }: { scene: string; style: CSSProperties }) {
  const [device, select] = useState(devices[0]!);
  return (
    <>
      <div className="business-window" style={{ ...style, maxWidth: device.width }} data-skin-preview data-ui-theme="" data-scene={scene}>
        <Suspense fallback={<span className="field-hint">载入中…</span>}>
          {scene === 'workspace' && <Workbench />}
          {scene === 'board' && <Board />}
          {scene === 'agenda' && <Agenda />}
          {scene === 'chat' && <Chat />}
          {scene === 'settings' && <Settings />}
        </Suspense>
      </div>
      <div className="workstation-tools device-controls" role="group" aria-label="预览宽度">
        {devices.map((item) => (
          <Button key={item.label} data-size="icon-sm" data-variant="ghost" title={item.label}
            aria-label={item.label} aria-pressed={device === item} onClick={() => select(item)}>
            <item.icon trigger="auto" />
          </Button>
        ))}
      </div>
    </>
  );
}
