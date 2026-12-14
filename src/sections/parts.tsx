import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from 'react';
import { Accordion, AccordionHeader, AccordionItem, AccordionPanel, AccordionTrigger } from '@ui-sdk/react/accordion';
import { AlertDialog, AlertDialogBackdrop, AlertDialogClose, AlertDialogContent, AlertDialogDescription, AlertDialogTitle, AlertDialogTrigger } from '@ui-sdk/react/alert-dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@ui-sdk/react/avatar';
import { Button } from '@ui-sdk/react/button';
import { Calendar } from '@ui-sdk/react/calendar';
import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox';
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible';
import {
  Combobox,
  ComboboxChip,
  ComboboxChipRemove,
  ComboboxChips,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxItemText,
  ComboboxLabel,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
} from '@ui-sdk/react/combobox';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandItemIcon,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '@ui-sdk/react/command';
import {
  CalendarDay,
  CalendarGrid,
  CalendarHeading,
  CalendarNext,
  CalendarPrevious,
  CalendarWeekday,
  CalendarWeekdays,
  CalendarWeeks,
  DatePicker,
  DatePickerContent,
  DatePickerInput,
  DatePickerTrigger,
} from '@ui-sdk/react/date-picker';
import { DateInput } from '@ui-sdk/react/date-input';
import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@ui-sdk/react/dialog';
import { Field, FieldDescription, FieldLabel } from '@ui-sdk/react/field';
import { Input, InputClear, InputGroup } from '@ui-sdk/react/input';
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuItemIndicator,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuTrigger,
} from '@ui-sdk/react/menu';
import { Popover, PopoverClose, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from '@ui-sdk/react/popover';
import {
  Pagination,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationList,
  PaginationNext,
  PaginationPrevious,
} from '@ui-sdk/react/pagination';
import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } from '@ui-sdk/react/progress';
import { Resizable, ResizableHandle, ResizablePanel, createResizableController } from '@ui-sdk/react/resizable';
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@ui-sdk/react/select';
import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack, SliderValue } from '@ui-sdk/react/slider';
import { Switch, SwitchThumb } from '@ui-sdk/react/switch';
import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from '@ui-sdk/react/tabs';
import { Textarea } from '@ui-sdk/react/textarea';
import { TimeInput } from '@ui-sdk/react/time-input';
import { Toast, ToastAction, ToastClose, ToastDescription, ToastRegion, ToastTitle, createToaster } from '@ui-sdk/react/toast';
import { Tooltip, TooltipContent, TooltipTrigger } from '@ui-sdk/react/tooltip';
import { createResizableSidebarMotion } from '../../motion/resizable-sidebar.js';
import { Code } from '../docs/Code';
import { SettingsTemplate } from '../../templates/settings';
import { WorkbenchTemplate } from '../../templates/workbench';
import {
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  Copy,
  CircleX,
  Ellipsis,
  Info,
  Link2,
  LayoutGrid,
  Moon,
  PanelLeft,
  Pencil,
  Plus,
  Search,
  SlidersHorizontal,
  Sun,
  Trash2,
  TriangleAlert,
  X,
} from 'lucide-react';


/**
 * The last row-menu action is shown in the menu section, one section away from
 * the table it came from — the gallery is read as one page, so that value is
 * shared rather than local to a demo.
 */
let actionValue = '尚未操作';
const actionListeners = new Set<() => void>();

function useSharedAction() {
  const value = useSyncExternalStore(
    (listener) => {
      actionListeners.add(listener);
      return () => actionListeners.delete(listener);
    },
    () => actionValue,
  );
  return [
    value,
    (next: string) => {
      actionValue = next;
      for (const listener of actionListeners) listener();
    },
  ] as const;
}

/** A toast region owns one toaster; every section shares this one, so a toast
 *  raised inside a demo still appears in the gallery's region. */
export const toaster = createToaster();

export type DemoState = ReturnType<typeof useDemoState>;

/** The small pieces of state the demos drive. Each section gets its own copy:
 *  opening the menu in one page must not change another page's demo. */
export function useDemoState() {
  const [saved, setSaved] = useState(false);
  const [dense, setDense] = useState(true);
  const [toolbarFilterDraft, setToolbarFilterDraft] = useState(false);
  const [view, setView] = useState<View>('week');
  const [due, setDue] = useState('2026-11-21');
  const [showDone, setShowDone] = useState(true);
  const [density, setDensity] = useState('comfortable');
  const [owner, setOwner] = useState('lin');
  const [page, setPage] = useState(3);
  const [action, setAction] = useSharedAction();
  const [saveNote, setSaveNote] = useState<string | null>(null);
  const [toolbarFilter, setToolbarFilter] = useState(false);
  const indeterminate = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (indeterminate.current) indeterminate.current.indeterminate = true;
  }, []);

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setSaveNote(
      `已保存：${data.get('projectName')} · ${data.get('view')} · 紧凑开关 ${data.get('compact') === 'on' ? '开' : '关'}`,
    );
  }

  function notify(kind: 'success' | 'info' | 'warning' | 'error') {
    const copy: Record<
      'success' | 'info' | 'warning' | 'error',
      { title: string; description: string; action?: { label: string; onAction: () => void } }
    > = {
      success: {
        title: '设置已保存',
        description: '工作区设置已同步给 3 位成员。',
        action: { label: '撤销', onAction: () => setAction('撤销保存') },
      },
      info: { title: '有新版本可用', description: '刷新页面即可使用 0.6.0。' },
      warning: { title: '存储空间接近上限', description: '已使用 92%，建议清理历史版本。' },
      error: { title: '同步失败', description: '网络连接中断，稍后会自动重试。' },
    } as const;
    const { title, description, action } = copy[kind];
    toaster(title, { type: kind, description, ...(action ? { action } : {}) });
  }

  return {
    saved, setSaved, dense, setDense, toolbarFilter, setToolbarFilter, toolbarFilterDraft,
    setToolbarFilterDraft, view, setView, due, setDue, showDone, setShowDone, density,
    setDensity, owner, setOwner, page, setPage, action, setAction, saveNote, setSaveNote,
    toaster, indeterminate, notify, save,
  };
}

export function Section({ id, title, note, children }: { id: string; title: string; note?: string; children: ReactNode }) {
  return (
    <section className="section" id={id} aria-labelledby={id + '-title'}>
      <div className="section-head">
        <h2 id={id + '-title'}>{title}</h2>
        {note && <p>{note}</p>}
      </div>
      {children}
    </section>
  );
}

export function Demo({ label, children, wide = false, bodyClassName }: { label: string; children: ReactNode; wide?: boolean; bodyClassName?: string }) {
  return (
    <div className={'demo' + (wide ? ' demo-wide' : '')}>
      <div className="demo-bar"><span>{label}</span></div>
      <div className={bodyClassName ? 'demo-body ' + bodyClassName : 'demo-body'}>{children}</div>
    </div>
  );
}

export function ResizableExample() {
  const panel = useRef<HTMLDivElement>(null);
  const [controller] = useState(createResizableController);
  const [motion] = useState(() => createResizableSidebarMotion(() => panel.current));
  const [open, setOpen] = useState(true);
  return (
    <Resizable className="resizable-demo" controller={controller} onLayoutChange={(layout, details) => {
      motion(layout, details);
      setOpen(layout[0] !== 0);
    }}>
      <ResizablePanel id="demo-navigation" ref={panel} className="resizable-sidebar" defaultSize={35} minSize={27} maxSize={65} collapsible>
        <div className="resizable-sidebar-content resizable-demo-pane">
          <strong>导航</strong>
          <div>项目与常用操作</div>
          <div className="field-hint">最近打开的项目</div>
        </div>
      </ResizablePanel>
      <ResizableHandle aria-label="调整示例导航宽度" />
      <ResizablePanel className="resizable-demo-pane" minSize={35}>
        <Button data-variant="ghost" data-size="sm" aria-controls="demo-navigation" aria-expanded={open}
          onClick={() => open ? controller.collapse('demo-navigation') : controller.expand('demo-navigation')}>
          {open ? '收起导航' : '打开导航'}
        </Button>
        <div className="field-hint">工作区占用剩余空间。</div>
      </ResizablePanel>
    </Resizable>
  );
}

export function NumberedCalendarGrid() {
  return (
    <CalendarGrid>
      <CalendarWeekdays>{(index) => <CalendarWeekday index={index} />}</CalendarWeekdays>
      <CalendarWeeks>{({ date }) => <CalendarDay value={date}>{Number(date.slice(-2))}</CalendarDay>}</CalendarWeeks>
    </CalendarGrid>
  );
}

// The gallery's code samples are the same block the docs pages use: one
// highlighter, one copy button, one set of colours.
export function Snippet({ code }: { code: string }) {
  return <Code code={code} lang="tsx" />;
}

export const swatches = [
  ['画布', '--color-canvas'],
  ['表面', '--color-surface'],
  ['弱表面', '--color-subtle'],
  ['悬停', '--color-hover'],
  ['下沉', '--color-sunken'],
  ['分隔线', '--color-line'],
  ['容器外框', '--color-frame'],
  ['控件边界', '--color-control-line'],
  ['按钮底色', '--color-button-fill'],
  ['字段底色', '--color-field-fill'],
  ['开关轨道', '--color-switch-track'],
  ['正文', '--color-text'],
  ['次要文字', '--color-muted'],
  ['强调', '--color-accent'],
  ['成功', '--color-success'],
  ['警告', '--color-warning'],
  ['错误', '--color-danger'],
  ['信息', '--color-info'],
] as const;

export const typeScale = [
  ['2xl', '--text-2xl', '页面标题'],
  ['xl', '--text-xl', '区块标题'],
  ['lg', '--text-lg', '卡片标题'],
  ['lg', '--text-lg', '引导正文'],
  ['md', '--text-md', '界面正文'],
  ['sm', '--text-sm', '控件标签'],
  ['xs', '--text-xs', '辅助说明'],
  ['2xs', '--text-2xs', '脚注'],
] as const;

export const portrait = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#4b5bd6"/><circle cx="20" cy="15" r="7" fill="#dfe3ff"/><path d="M6 40c1-9 7-13 14-13s13 4 14 13" fill="#dfe3ff"/></svg>');

export const views = [
  ['day', '日'],
  ['week', '周'],
  ['month', '月'],
] as const;

export const projects = [
  { name: '设计系统', owner: '林知', status: '进行中', tone: undefined, updated: '今天 10:24', budget: '48,000', selected: true },
  { name: '手册改版', owner: '陈默', status: '已完成', tone: 'success', updated: '昨天 16:02', budget: '12,500', selected: false },
  { name: '移动端工作台', owner: '周野', status: '风险', tone: 'warning', updated: '11月19日', budget: '96,000', selected: false },
  { name: '计费后台', owner: '林知', status: '进行中', tone: undefined, updated: '11月18日', budget: '64,000', selected: true },
  { name: '成员目录', owner: '陈默', status: '草稿', tone: undefined, updated: '11月16日', budget: '—', selected: false },
  { name: '审计日志', owner: '周野', status: '已完成', tone: 'success', updated: '11月12日', budget: '8,400', selected: false },
  { name: '通知中心', owner: '林知', status: '已暂停', tone: 'danger', updated: '11月08日', budget: '21,000', selected: false },
] as const;

export type View = (typeof views)[number][0];

export const members = [
  { value: 'lin', label: '林知' },
  { value: 'chen', label: '陈默' },
  { value: 'zhou', label: '周野' },
  { value: 'wu', label: '吴桐' },
  { value: 'zhao', label: '赵岚' },
] as const;

export const tags = [
  { value: 'design', label: '设计系统' },
  { value: 'components', label: '组件库' },
  { value: 'docs', label: '文档' },
  { value: 'a11y', label: '无障碍' },
  { value: 'motion', label: '动效' },
] as const;

export const labelOf = (list: readonly { value: string; label: string }[], value: string) =>
  list.find((item) => item.value === value)?.label ?? value;

export const commandLabels: Record<string, string> = {
  'new-project': '新建项目',
  settings: '打开设置',
  'copy-link': '复制链接',
  delete: '删除项目',
};

