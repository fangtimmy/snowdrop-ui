import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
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
import { createResizableSidebarMotion } from '../motion/resizable-sidebar.js';
import { SettingsTemplate } from '../templates/settings';
import { WorkbenchTemplate } from '../templates/workbench';
import {
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  CircleX,
  Copy,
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

type Theme = 'light' | 'dark' | 'system';

const themes: Array<{ value: Theme; label: string }> = [
  { value: 'light', label: '浅色' },
  { value: 'dark', label: '深色' },
  { value: 'system', label: '系统' },
];

function isTheme(value: string | null): value is Theme {
  return value === 'light' || value === 'dark' || value === 'system';
}

// A handbook link can carry the skin (?skin=soft, loaded by main.tsx) and the
// colour scheme (?theme=dark) next to a section anchor (#buttons). The theme is
// read from the link first so that opening it shows the sender's view; writing
// it back with replaceState keeps the address shareable without adding history
// entries, and leaves the skin and anchor untouched.
function linkedTheme(): Theme | null {
  const value = new URLSearchParams(location.search).get('theme');
  return isTheme(value) ? value : null;
}

function replaceThemeInUrl(theme: Theme) {
  const url = new URL(location.href);
  url.searchParams.set('theme', theme);
  history.replaceState(history.state, '', url);
}

function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    const linked = linkedTheme();
    if (linked) return linked;
    const saved = localStorage.getItem('snowdrop-ui:theme');
    return saved === 'light' || saved === 'dark' ? saved : 'system';
  });
  const written = useRef(theme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'system') delete root.dataset.theme;
    else root.dataset.theme = theme;
    localStorage.setItem('snowdrop-ui:theme', theme);
  }, [theme]);

  useEffect(() => {
    // Only a switch writes the URL: the initial value is already there (or is
    // just the local preference, which should not be pasted into the address).
    if (written.current === theme) return;
    written.current = theme;
    replaceThemeInUrl(theme);
  }, [theme]);

  return [theme, setTheme] as const;
}

function Section({ id, title, note, children }: { id: string; title: string; note?: string; children: ReactNode }) {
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

function Demo({ label, children, wide = false, bodyClassName }: { label: string; children: ReactNode; wide?: boolean; bodyClassName?: string }) {
  return (
    <div className={'demo' + (wide ? ' demo-wide' : '')}>
      <div className="demo-bar"><span>{label}</span></div>
      <div className={bodyClassName ? 'demo-body ' + bodyClassName : 'demo-body'}>{children}</div>
    </div>
  );
}

function ResizableExample() {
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

function NumberedCalendarGrid() {
  return (
    <CalendarGrid>
      <CalendarWeekdays>{(index) => <CalendarWeekday index={index} />}</CalendarWeekdays>
      <CalendarWeeks>{({ date }) => <CalendarDay value={date}>{Number(date.slice(-2))}</CalendarDay>}</CalendarWeeks>
    </CalendarGrid>
  );
}

function Snippet({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }
  return (
    <div className="snippet">
      <pre><code>{code}</code></pre>
      <Button className="snippet-copy" data-variant="ghost" data-size="icon-sm" aria-label="复制代码" onClick={copy}>
        {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
      </Button>
    </div>
  );
}

const swatches = [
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

const typeScale = [
  ['2xl', '--text-2xl', '页面标题'],
  ['xl', '--text-xl', '区块标题'],
  ['lg', '--text-lg', '卡片标题'],
  ['lg', '--text-lg', '引导正文'],
  ['md', '--text-md', '界面正文'],
  ['sm', '--text-sm', '控件标签'],
  ['xs', '--text-xs', '辅助说明'],
  ['2xs', '--text-2xs', '脚注'],
] as const;

const nav = [
  { group: '基础', links: [['foundations', '颜色与尺度'], ['typography', '排版']] },
  { group: '组件', links: [['buttons', '按钮'], ['badges', '标签'], ['menu', '菜单'], ['select', '选择器']] },
  { group: '交互', links: [['overlays', '浮层'], ['toasts', '通知'], ['segmented', '分段控制'], ['toolbar', '工具栏']] },
  { group: '检索与分页', links: [['combobox', '组合框'], ['command', '命令'], ['pagination', '分页']] },
  { group: '表单与结构', links: [['fields', '表单字段'], ['choices', '选择控件'], ['slider', '滑块'], ['dialog', '对话框'], ['tabs', '标签页'], ['accordion', '折叠'], ['resizable', '可拖拽分栏']] },
  { group: '数据', links: [['dates', '日期'], ['avatar', '头像'], ['progress', '进度'], ['table', '表格']] },
  { group: '业务', links: [['panels', '面板与设置'], ['notices', '提示条'], ['empty', '空状态']] },
  { group: '模板', links: [['templates', '页面模板']] },
] as const;

const portrait = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#4b5bd6"/><circle cx="20" cy="15" r="7" fill="#dfe3ff"/><path d="M6 40c1-9 7-13 14-13s13 4 14 13" fill="#dfe3ff"/></svg>');

const views = [
  ['day', '日'],
  ['week', '周'],
  ['month', '月'],
] as const;

const projects = [
  { name: '设计系统', owner: '林知', status: '进行中', tone: undefined, updated: '今天 10:24', budget: '48,000', selected: true },
  { name: '手册改版', owner: '陈默', status: '已完成', tone: 'success', updated: '昨天 16:02', budget: '12,500', selected: false },
  { name: '移动端工作台', owner: '周野', status: '风险', tone: 'warning', updated: '11月19日', budget: '96,000', selected: false },
  { name: '计费后台', owner: '林知', status: '进行中', tone: undefined, updated: '11月18日', budget: '64,000', selected: true },
  { name: '成员目录', owner: '陈默', status: '草稿', tone: undefined, updated: '11月16日', budget: '—', selected: false },
  { name: '审计日志', owner: '周野', status: '已完成', tone: 'success', updated: '11月12日', budget: '8,400', selected: false },
  { name: '通知中心', owner: '林知', status: '已暂停', tone: 'danger', updated: '11月08日', budget: '21,000', selected: false },
] as const;

type View = (typeof views)[number][0];

const members = [
  { value: 'lin', label: '林知' },
  { value: 'chen', label: '陈默' },
  { value: 'zhou', label: '周野' },
  { value: 'wu', label: '吴桐' },
  { value: 'zhao', label: '赵岚' },
] as const;

const tags = [
  { value: 'design', label: '设计系统' },
  { value: 'components', label: '组件库' },
  { value: 'docs', label: '文档' },
  { value: 'a11y', label: '无障碍' },
  { value: 'motion', label: '动效' },
] as const;

const labelOf = (list: readonly { value: string; label: string }[], value: string) =>
  list.find((item) => item.value === value)?.label ?? value;

const commandLabels: Record<string, string> = {
  'new-project': '新建项目',
  settings: '打开设置',
  'copy-link': '复制链接',
  delete: '删除项目',
};

function useActiveSection() {
  const [active, setActive] = useState('foundations');
  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>('main section[id]')];
    const observer = new IntersectionObserver(
      (entries) => {
        const first = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (first) setActive(first.target.id);
      },
      { rootMargin: '0px 0px -72% 0px' },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  return active;
}

export function App() {
  const [theme, setTheme] = useTheme();
  const [saved, setSaved] = useState(false);
  const [dense, setDense] = useState(true);
  const [toolbarFilter, setToolbarFilter] = useState(false);
  const [toolbarFilterDraft, setToolbarFilterDraft] = useState(false);
  const [view, setView] = useState<View>('week');
  const [due, setDue] = useState('2026-11-21');
  const [showDone, setShowDone] = useState(true);
  const [density, setDensity] = useState('comfortable');
  const [owner, setOwner] = useState('lin');
  const [page, setPage] = useState(3);
  const [action, setAction] = useState('尚未操作');
  const [saveNote, setSaveNote] = useState<string | null>(null);
  const [toaster] = useState(() => createToaster());
  const indeterminate = useRef<HTMLInputElement>(null);
  const active = useActiveSection();

  useEffect(() => () => toaster.dismiss(), [toaster]);

  useEffect(() => {
    if (indeterminate.current) indeterminate.current.indeterminate = true;
  }, []);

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

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setSaveNote(`已保存：${data.get('projectName')} · ${data.get('view')} · 紧凑开关 ${data.get('compact') === 'on' ? '开' : '关'}`);
  }

  return (
    <div className="handbook">
      <aside className="rail">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true"><LayoutGrid size={16} /></span>
          <span>Snowdrop UI</span>
          <span className="brand-tag">React</span>
        </div>

        <nav aria-label="手册目录">
          {nav.map(({ group, links }) => (
            <div className="nav-group" key={group}>
              <p className="nav-label">{group}</p>
              {links.map(([id, label]) => (
                <a key={id} href={'#' + id} aria-current={active === id ? 'true' : undefined}>{label}</a>
              ))}
            </div>
          ))}
        </nav>

        <div className="rail-footer">
          <SegmentedControl
            data-block
            value={theme}
            onValueChange={(next) => next && setTheme(next as Theme)}
            aria-label="主题"
          >
            <SegmentedControlIndicator />
            {themes.map(({ value, label }) => (
              <SegmentedControlItem key={value} value={value}>
                {value === 'light' ? <Sun size={12} aria-hidden="true" /> : value === 'dark' ? <Moon size={12} aria-hidden="true" /> : <SlidersHorizontal size={12} aria-hidden="true" />}
                {label}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
          <p className="rail-meta">React 19 · UI SDK beta</p>
        </div>
      </aside>

      <main className="page">
        <header className="masthead">
          <p className="kicker">工作台界面</p>
          <h1>紧凑、安静、有回应。</h1>
          <p className="lede">
            为桌面工作台准备的一套 React 组件样式。交互与可访问行为来自 UI SDK，颜色、尺寸和手感由这里决定。
          </p>
          <div className="masthead-actions">
            <Button data-variant="primary" onClick={() => setSaved(true)}>
              {saved ? <Check size={15} aria-hidden="true" /> : <Search size={15} aria-hidden="true" />}
              {saved ? '已保存' : '试用主按钮'}
            </Button>
            <Button onClick={() => setSaved(false)}>重置示例</Button>
          </div>
        </header>

        <Section id="foundations" title="颜色与尺度" note="中性灰承担结构，强调色只指向当前动作。浅深主题使用同一组语义名称。">
          <div className="swatch-grid">
            {swatches.map(([label, token]) => (
              <div className="swatch" key={token}>
                <span className="swatch-color" style={{ background: `var(${token})` }} aria-hidden="true" />
                <span className="swatch-label">{label}</span>
                <code>{token}</code>
              </div>
            ))}
          </div>
          <div className="scale-row">
            <div><span>控件</span><b>32px</b><code>--control-md</code></div>
            <div><span>小控件</span><b>28px</b><code>--control-sm</code></div>
            <div><span>圆角</span><b>6px</b><code>--radius-control</code></div>
            <div><span>正文</span><b>14px</b><code>--text-md</code></div>
            <div><span>间距</span><b>4px 基数</b><code>--space-1</code></div>
          </div>
        </Section>

        <Section id="typography" title="排版" note="界面文字保持在 11–14px；更大的字号留给页面标题，不用于控件。">
          <div className="type-samples">
            {typeScale.map(([name, token, sample]) => (
              <div className="type-row" key={token}>
                <span className="type-name">{name}</span>
                <span style={{ fontSize: `var(${token})` }}>{sample}</span>
                <code>{token}</code>
              </div>
            ))}
          </div>
        </Section>

        <Section id="buttons" title="按钮" note="一组操作里只保留一个主按钮。默认按钮承担多数动作，幽灵按钮降低权重。">
          <Demo label="变体">
            <div className="row">
              <Button>取消</Button>
              <Button data-variant="primary">保存更改</Button>
              <Button data-variant="ghost">更多</Button>
              <Button data-variant="danger">删除</Button>
            </div>
          </Demo>
          <Demo label="尺寸与图标">
            <div className="row">
              <Button data-size="sm">小号</Button>
              <Button>默认</Button>
              <Button data-size="lg">大号</Button>
              <Button data-size="icon" data-variant="ghost" aria-label="新建项目"><Plus size={16} aria-hidden="true" /></Button>
              <Button data-size="icon-sm" data-variant="ghost" aria-label="筛选"><SlidersHorizontal size={14} aria-hidden="true" /></Button>
            </div>
          </Demo>
          <Demo label="状态">
            <div className="row">
              <Button disabled>不可用</Button>
              <Button data-variant="primary" onClick={() => new Promise((resolve) => setTimeout(resolve, 1400))}>模拟保存</Button>
              <Button data-variant="danger" onClick={() => new Promise((resolve) => setTimeout(resolve, 1400))}>删除中</Button>
            </div>
          </Demo>
          <Snippet code={'import { Button } from "@ui-sdk/react/button";\n\n<Button>取消</Button>\n<Button data-variant="primary">保存更改</Button>\n<Button data-size="icon" data-variant="ghost" aria-label="新建项目">\n  <PlusIcon aria-hidden="true" />\n</Button>'} />
        </Section>

        <Section id="badges" title="标签" note="状态、分类和胶囊标签共用一个类；颜色与形状分开选择。">
          <Demo label="变体">
            <div className="row">
              <span className="badge">草稿</span>
              <span className="badge" data-variant="outline">描边</span>
              <span className="badge" data-variant="ghost">纯文字</span>
              <span className="badge" data-variant="solid">实底</span>
            </div>
          </Demo>
          <Demo label="语义与形状">
            <div className="row">
              <span className="badge" data-variant="outline"><i className="badge-dot" style={{ color: 'var(--color-accent)' }} aria-hidden="true" />设计</span>
              <span className="badge" data-tone="success"><i className="badge-dot" aria-hidden="true" />已完成</span>
              <span className="badge" data-tone="warning">待确认</span>
              <span className="badge" data-tone="danger">失败</span>
              <span className="badge">同步中</span>
              <span className="badge" data-tone="info">只读副本</span>
              <span className="badge" data-tone="success" data-variant="outline" data-shape="pill">稳定</span>
              <span className="badge" data-tone="info" data-variant="solid" data-shape="pill">仅供参考</span>
            </div>
          </Demo>
          <Snippet code={'<span className="badge">草稿</span>\n<span className="badge" data-tone="success">已完成</span>\n<span className="badge" data-variant="outline" data-shape="pill">稳定</span>'} />
        </Section>

        <Section id="overlays" title="浮层" note="提示和面板都由 UI SDK 定位；按钮、焦点返回和关闭逻辑不再自己实现。">
          <Demo label="工具提示">
            <div className="row">
              <Tooltip>
                <TooltipTrigger data-variant="ghost" data-size="icon" aria-label="新建项目">
                  <Plus aria-hidden="true" />
                </TooltipTrigger>
                <TooltipContent>新建项目</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger data-variant="ghost" data-size="icon" aria-label="切换侧栏">
                  <PanelLeft aria-hidden="true" />
                </TooltipTrigger>
                <TooltipContent side="bottom">切换侧栏</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger data-size="sm">
                  <Search aria-hidden="true" />
                  搜索
                  <kbd>⌘K</kbd>
                </TooltipTrigger>
                <TooltipContent side="top">打开命令面板</TooltipContent>
              </Tooltip>
            </div>
          </Demo>
          <Demo label="弹出面板">
            <div className="row">
              <Popover>
                <span className="popover-anchor" id="view-options-anchor">
                  <PopoverTrigger data-variant="primary">
                    <SlidersHorizontal aria-hidden="true" />
                    视图选项
                  </PopoverTrigger>
                </span>
                <PopoverContent anchor="#view-options-anchor" side="bottom" align="start">
                  <div>
                    <PopoverTitle>视图选项</PopoverTitle>
                    <PopoverDescription>调整列表密度，立即生效。</PopoverDescription>
                  </div>
                  <div className="popover-list">
                    <Button
                      data-variant="ghost"
                      data-size="sm"
                      aria-pressed={dense}
                      onClick={() => setDense(!dense)}
                    >
                      <Check aria-hidden="true" style={{ opacity: dense ? 1 : 0 }} />
                      紧凑行高
                    </Button>
                  </div>
                  <div className="popover-actions">
                    <PopoverClose data-variant="primary">完成</PopoverClose>
                  </div>
                </PopoverContent>
              </Popover>
              <span className="hint">当前：{dense ? '紧凑' : '舒适'}</span>
            </div>
          </Demo>
          <Snippet code={'<Popover>\n  <span className="popover-anchor" id="options">\n    <PopoverTrigger data-variant="primary">视图选项</PopoverTrigger>\n  </span>\n  <PopoverContent anchor="#options" side="bottom" align="start">\n    <PopoverTitle>视图选项</PopoverTitle>\n    <PopoverDescription>调整列表密度。</PopoverDescription>\n    <PopoverClose data-variant="primary">完成</PopoverClose>\n  </PopoverContent>\n</Popover>'} />
        </Section>

        <Section id="toasts" title="通知" note="操作结果的短暂反馈；堆叠、计时暂停、划动关闭和屏幕阅读器播报都由 SDK 管理。">
          <Demo label="反馈类型">
            <div className="row">
              <Button data-size="sm" onClick={() => notify('success')}>保存成功</Button>
              <Button data-size="sm" onClick={() => notify('info')}>新版本</Button>
              <Button data-size="sm" onClick={() => notify('warning')}>空间不足</Button>
              <Button data-size="sm" onClick={() => notify('error')}>同步失败</Button>
              <span className="hint">最多同时显示 3 条；悬停或聚焦时暂停计时。</span>
            </div>
          </Demo>
          <Demo label="带操作">
            <div className="row">
              <Button data-variant="primary" data-size="sm" onClick={() => notify('success')}>保存设置</Button>
              <span className="hint">成功通知带一个“撤销”操作，执行后关闭。</span>
            </div>
          </Demo>
          <Snippet code={'<ToastRegion toaster={toaster} side="bottom" align="end" aria-label="通知">\n  {() => (\n    <Toast>\n      <div className="toast-copy">\n        <ToastTitle />\n        <ToastDescription />\n      </div>\n      <ToastAction data-variant="ghost" data-size="sm" />\n      <ToastClose data-variant="ghost" data-size="icon-sm" aria-label="关闭通知">…</ToastClose>\n    </Toast>\n  )}\n</ToastRegion>\n\n// 保存完成后\ntoaster.success("设置已保存", {\n  description: "工作区设置已同步给 3 位成员。",\n  action: { label: "撤销", onAction: undo },\n});'} />
        </Section>

        <Section id="segmented" title="分段控制" note="同一组互斥选项；滑块位置由 SDK 测量，按下时和按钮一样有回弹。">
          <Demo label="视图切换">
            <div className="row">
              <SegmentedControl value={view} onValueChange={(next) => next && setView(next)} aria-label="时间范围">
                <SegmentedControlIndicator />
                {views.map(([value, label]) => (
                  <SegmentedControlItem key={value} value={value}>{label}</SegmentedControlItem>
                ))}
              </SegmentedControl>
              <span className="hint">当前：{views.find(([value]) => value === view)?.[1]}</span>
            </div>
          </Demo>
          <Demo label="含禁用项">
            <SegmentedControl defaultValue="list" aria-label="布局">
              <SegmentedControlIndicator />
              <SegmentedControlItem value="list">列表</SegmentedControlItem>
              <SegmentedControlItem value="board">看板</SegmentedControlItem>
              <SegmentedControlItem value="timeline" disabled>时间线</SegmentedControlItem>
            </SegmentedControl>
          </Demo>
          <Snippet code={'<SegmentedControl value={view} onValueChange={setView} aria-label="时间范围">\n  <SegmentedControlIndicator />\n  <SegmentedControlItem value="day">日</SegmentedControlItem>\n  <SegmentedControlItem value="week">周</SegmentedControlItem>\n  <SegmentedControlItem value="month">月</SegmentedControlItem>\n</SegmentedControl>'} />
        </Section>

        <Section id="toolbar" title="工具栏" note="一排 32px 控件组成的操作带：图标按钮、分段控制和浮层共用一套外观与交互。">
          <Demo label="工作台工具栏" bodyClassName="toolbar-region">
            <div className="toolbar" role="toolbar" aria-label="工作台工具栏">
              <div className="toolbar-group">
                <Tooltip>
                  <TooltipTrigger data-variant="ghost" data-size="icon" aria-label="新建项目">
                    <Plus aria-hidden="true" />
                  </TooltipTrigger>
                  <TooltipContent>新建项目</TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger data-variant="ghost" data-size="icon" aria-label="切换侧栏">
                    <PanelLeft aria-hidden="true" />
                  </TooltipTrigger>
                  <TooltipContent>切换侧栏</TooltipContent>
                </Tooltip>
              </div>
              <div className="toolbar-group">
                <span className="toolbar-separator" role="separator" aria-orientation="vertical" />
                <SegmentedControl defaultValue="week" aria-label="时间范围">
                  <SegmentedControlIndicator />
                  {views.map(([value, label]) => (
                    <SegmentedControlItem key={value} value={value}>{label}</SegmentedControlItem>
                  ))}
                </SegmentedControl>
              </div>
              <div className="toolbar-group">
                <span className="toolbar-separator" role="separator" aria-orientation="vertical" />
                <Popover onOpenChange={(open) => { if (open) setToolbarFilterDraft(toolbarFilter); }}>
                  <span className="popover-anchor" id="filter-anchor">
                    <PopoverTrigger data-variant="ghost" data-size="icon" aria-label="筛选">
                      <SlidersHorizontal aria-hidden="true" />
                    </PopoverTrigger>
                  </span>
                  <PopoverContent anchor="#filter-anchor" side="bottom" align="end">
                    <PopoverTitle>筛选</PopoverTitle>
                    <PopoverDescription>选择筛选条件，再应用到工具栏预览。</PopoverDescription>
                    <label className="choice">
                      <input className="checkbox" type="checkbox" checked={toolbarFilterDraft} onChange={(event) => setToolbarFilterDraft(event.target.checked)} />
                      <span>只看我负责的项目</span>
                    </label>
                    <div className="popover-actions">
                      <PopoverClose data-variant="ghost">取消</PopoverClose>
                      <PopoverClose data-variant="primary" onClick={() => setToolbarFilter(toolbarFilterDraft)}>应用</PopoverClose>
                    </div>
                  </PopoverContent>
                </Popover>
                <span className="popover-anchor" id="toolbar-more">
                  <Menu>
                    <MenuTrigger data-variant="ghost" data-size="icon" aria-label="更多操作">
                      <Ellipsis aria-hidden="true" />
                    </MenuTrigger>
                    <MenuContent anchor="#toolbar-more" side="bottom" align="end">
                      <MenuItem value="export" onSelect={() => setAction('导出')}>导出</MenuItem>
                      <MenuItem value="duplicate" onSelect={() => setAction('创建副本')}>创建副本</MenuItem>
                      <MenuSeparator />
                      <MenuItem value="delete" destructive onSelect={() => setAction('删除')}>删除</MenuItem>
                    </MenuContent>
                  </Menu>
                </span>
              </div>
            </div>
            <p className="hint" role="status">{toolbarFilter ? '已筛选：我负责的项目' : '当前显示全部项目'}</p>
          </Demo>
          <Demo label="撑满宽度并保留主操作" bodyClassName="toolbar-region">
            <div className="toolbar" data-block role="toolbar" aria-label="项目工具栏">
              <div className="toolbar-group">
                <Button data-variant="ghost" data-size="sm">概览</Button>
                <Button data-variant="ghost" data-size="sm">成员</Button>
                <span className="toolbar-separator" role="separator" aria-orientation="vertical" />
              </div>
              <span className="toolbar-spacer" />
              <div className="toolbar-group">
                <Button data-size="sm" onClick={() => setAction('邀请成员')}>邀请成员</Button>
                <Button data-variant="primary" data-size="sm" onClick={() => setAction('发布')}>发布</Button>
              </div>
            </div>
          </Demo>
          <Snippet code={'<div className="toolbar-region">\n  <div className="toolbar" role="toolbar" aria-label="工作台工具栏">\n    <div className="toolbar-group">\n      <Button data-variant="ghost" data-size="icon" aria-label="新建项目">…</Button>\n    </div>\n    <div className="toolbar-group">\n      <span className="toolbar-separator" role="separator" aria-orientation="vertical" />\n      <SegmentedControl …>…</SegmentedControl>\n    </div>\n  </div>\n</div>'} />
        </Section>


        <Section id="menu" title="菜单" note="一组操作放在按钮后面；方向键、类型筛选、复选和单选项都由 SDK 管理。">
          <Demo label="操作菜单">
            <div className="row">
              <span className="popover-anchor" id="menu-anchor">
                <Menu>
                  <MenuTrigger data-size="sm">
                    <Ellipsis aria-hidden="true" />
                    更多
                  </MenuTrigger>
                  <MenuContent anchor="#menu-anchor" side="bottom" align="end">
                    <MenuItem value="edit" onSelect={() => setAction('编辑')}>
                      <Pencil aria-hidden="true" />
                      编辑
                      <MenuShortcut>⌘E</MenuShortcut>
                    </MenuItem>
                    <MenuItem value="duplicate" onSelect={() => setAction('创建副本')}>
                      <Copy aria-hidden="true" />
                      创建副本
                    </MenuItem>
                    <MenuItem value="link" onSelect={() => setAction('复制链接')}>
                      <Link2 aria-hidden="true" />
                      复制链接
                    </MenuItem>
                    <MenuSeparator />
                    <MenuGroup>
                      <MenuGroupLabel>显示</MenuGroupLabel>
                      <MenuCheckboxItem
                        value="done"
                        checked={showDone}
                        closeOnSelect={false}
                        onCheckedChange={(checked) => setShowDone(checked === true)}
                      >
                        显示已完成
                        <MenuItemIndicator><Check aria-hidden="true" /></MenuItemIndicator>
                      </MenuCheckboxItem>
                      <MenuRadioGroup value={density} onValueChange={setDensity}>
                        <MenuRadioItem value="comfortable" closeOnSelect={false}>
                          舒适行高
                          <MenuItemIndicator><Check aria-hidden="true" /></MenuItemIndicator>
                        </MenuRadioItem>
                        <MenuRadioItem value="compact" closeOnSelect={false}>
                          紧凑行高
                          <MenuItemIndicator><Check aria-hidden="true" /></MenuItemIndicator>
                        </MenuRadioItem>
                      </MenuRadioGroup>
                    </MenuGroup>
                    <MenuSeparator />
                    <MenuItem value="delete" destructive onSelect={() => setAction('删除')}>
                      <Trash2 aria-hidden="true" />
                      删除
                    </MenuItem>
                  </MenuContent>
                </Menu>
              </span>
              <span className="hint">
                上一次：{action} · {showDone ? '显示已完成' : '隐藏已完成'} · {density === 'compact' ? '紧凑' : '舒适'}
              </span>
            </div>
          </Demo>
          <Snippet code={'<Menu>\n  <MenuTrigger data-size="sm">更多</MenuTrigger>\n  <MenuContent align="end">\n    <MenuItem value="edit" onSelect={edit}>编辑<MenuShortcut>⌘E</MenuShortcut></MenuItem>\n    <MenuSeparator />\n    <MenuCheckboxItem value="done" checked={showDone} onCheckedChange={setShowDone}>\n      显示已完成\n    </MenuCheckboxItem>\n    <MenuItem value="delete" destructive>删除</MenuItem>\n  </MenuContent>\n</Menu>'} />
        </Section>

        <Section id="select" title="选择器" note="灰底是当前高亮，勾号是已选值；输入首字母可跳到相应选项。">
          <Demo label="选择负责人">
            <div className="field select-field">
              <Select name="owner" value={owner} onValueChange={(next) => setOwner(next ?? '')}>
                <SelectLabel>负责人</SelectLabel>
                <span className="popover-anchor" id="owner-anchor">
                  <SelectTrigger>
                    <SelectValue placeholder="选择成员" />
                    <ChevronDown aria-hidden="true" />
                  </SelectTrigger>
                </span>
                <SelectContent anchor="#owner-anchor" side="bottom" align="start">
                  <SelectItem value="lin">林知<SelectItemIndicator><Check aria-hidden="true" /></SelectItemIndicator></SelectItem>
                  <SelectItem value="chen">陈默<SelectItemIndicator><Check aria-hidden="true" /></SelectItemIndicator></SelectItem>
                  <SelectItem value="zhou">周野<SelectItemIndicator><Check aria-hidden="true" /></SelectItemIndicator></SelectItem>
                  <SelectSeparator />
                  <SelectItem value="none" disabled>未分配</SelectItem>
                </SelectContent>
              </Select>
              <span className="field-hint">当前：{owner === 'lin' ? '林知' : owner === 'chen' ? '陈默' : owner === 'zhou' ? '周野' : '未分配'}</span>
            </div>
          </Demo>
          <Snippet code={'<Select name="owner" value={owner} onValueChange={setOwner}>\n  <SelectLabel>负责人</SelectLabel>\n  <SelectTrigger>\n    <SelectValue placeholder="选择成员" />\n    <ChevronDown aria-hidden="true" />\n  </SelectTrigger>\n  <SelectContent>\n    <SelectItem value="lin">林知<SelectItemIndicator><Check aria-hidden="true" /></SelectItemIndicator></SelectItem>\n    <SelectItem value="chen">陈默<SelectItemIndicator><Check aria-hidden="true" /></SelectItemIndicator></SelectItem>\n  </SelectContent>\n</Select>'} />
        </Section>

        <Section id="combobox" title="组合框" note="输入即筛选；值是列表中的选项，关闭时回到已选标签，而不是保留临时查询。">
          <Demo label="单选">
            <div className="combobox-demo">
              <Combobox name="assignee" defaultValue="lin" itemToLabel={(value) => labelOf(members, value)}>
                <div className="field">
                  <ComboboxLabel className="field-label">负责人</ComboboxLabel>
                  <div className="input-group">
                    <Search aria-hidden="true" />
                    <ComboboxInput className="input" placeholder="搜索成员…" />
                    <ComboboxTrigger className="input-action" aria-label="显示成员">
                      <ChevronDown aria-hidden="true" />
                    </ComboboxTrigger>
                  </div>
                  <span className="field-hint">↑ ↓ 移动，Enter 选择；Esc 回到已选值。</span>
                </div>
                <ComboboxContent>
                  <ComboboxEmpty>没有匹配的成员。</ComboboxEmpty>
                  <ComboboxList>
                    {members.map((member) => (
                      <ComboboxItem key={member.value} value={member.value} label={member.label}>
                        <ComboboxItemText />
                        <ComboboxItemIndicator><Check aria-hidden="true" /></ComboboxItemIndicator>
                      </ComboboxItem>
                    ))}
                  </ComboboxList>
                </ComboboxContent>
              </Combobox>
            </div>
          </Demo>
          <Demo label="多选">
            <div className="combobox-demo">
              <Combobox
                multiple
                name="tags"
                defaultValue={['design', 'docs']}
                itemToLabel={(value) => labelOf(tags, value)}
              >
                <div className="field">
                  <ComboboxLabel className="field-label">标签</ComboboxLabel>
                  <ComboboxChips>
                    <ComboboxValue>
                      {(state) => (state.value as string[]).map((value) => (
                        <ComboboxChip key={value} value={value}>
                          {labelOf(tags, value)}
                          <ComboboxChipRemove aria-label={`移除 ${labelOf(tags, value)}`}>
                            <X aria-hidden="true" />
                          </ComboboxChipRemove>
                        </ComboboxChip>
                      ))}
                    </ComboboxValue>
                    <ComboboxInput placeholder="添加标签…" />
                  </ComboboxChips>
                  <span className="field-hint">选择后继续留在列表；Backspace 删除最后一个。</span>
                </div>
                <ComboboxContent>
                  <ComboboxEmpty>没有匹配的标签。</ComboboxEmpty>
                  <ComboboxList>
                    {tags.map((tag) => (
                      <ComboboxItem key={tag.value} value={tag.value} label={tag.label}>
                        <ComboboxItemText />
                        <ComboboxItemIndicator><Check aria-hidden="true" /></ComboboxItemIndicator>
                      </ComboboxItem>
                    ))}
                  </ComboboxList>
                </ComboboxContent>
              </Combobox>
            </div>
          </Demo>
          <Snippet code={'<Combobox defaultValue="lin" itemToLabel={labelOf}>\n  <ComboboxLabel>负责人</ComboboxLabel>\n  <ComboboxInput placeholder="搜索成员…" />\n  <ComboboxContent>\n    <ComboboxEmpty>没有匹配的成员。</ComboboxEmpty>\n    <ComboboxList>\n      <ComboboxItem value="lin" label="林知">\n        <ComboboxItemText />\n        <ComboboxItemIndicator><Check aria-hidden="true" /></ComboboxItemIndicator>\n      </ComboboxItem>\n    </ComboboxList>\n  </ComboboxContent>\n</Combobox>'} />
        </Section>

        <Section id="command" title="命令" note="常驻的搜索框加动作列表；输入筛选，↑ ↓ 移动，Enter 执行。放进对话框就是命令面板。">
          <Demo label="项目命令">
            <div className="command-demo">
              <Command onAction={(value) => setAction(commandLabels[value] ?? value)}>
                <div className="command-search">
                  <Search aria-hidden="true" />
                  <CommandInput aria-label="搜索命令" placeholder="搜索命令…" />
                </div>
                <CommandEmpty>没有匹配的命令。</CommandEmpty>
                <CommandList>
                  <CommandGroup>
                    <CommandGroupLabel>项目</CommandGroupLabel>
                    <CommandItem value="new-project" shortcut="mod+n">
                      <CommandItemIcon><Plus aria-hidden="true" /></CommandItemIcon>
                      <span>新建项目</span>
                      <CommandShortcut />
                    </CommandItem>
                    <CommandItem value="settings" shortcut="mod+,">
                      <CommandItemIcon><SlidersHorizontal aria-hidden="true" /></CommandItemIcon>
                      <span>打开设置</span>
                      <CommandShortcut />
                    </CommandItem>
                  </CommandGroup>
                  <CommandSeparator />
                  <CommandGroup>
                    <CommandGroupLabel>操作</CommandGroupLabel>
                    <CommandItem value="copy-link" shortcut="mod+shift+c">
                      <CommandItemIcon><Link2 aria-hidden="true" /></CommandItemIcon>
                      <span>复制链接</span>
                      <CommandShortcut />
                    </CommandItem>
                    <CommandItem value="delete">
                      <CommandItemIcon><Trash2 aria-hidden="true" /></CommandItemIcon>
                      <span>删除项目</span>
                    </CommandItem>
                  </CommandGroup>
                </CommandList>
              </Command>
              <span className="hint">上一次：{action}</span>
            </div>
          </Demo>
          <Snippet code={'<Command onAction={(value) => run(value)}>\n  <div className="command-search">\n    <Search aria-hidden="true" />\n    <CommandInput aria-label="搜索命令" placeholder="搜索命令…" />\n  </div>\n  <CommandEmpty>没有匹配的命令。</CommandEmpty>\n  <CommandList>\n    <CommandGroup>\n      <CommandGroupLabel>项目</CommandGroupLabel>\n      <CommandItem value="new-project" shortcut="mod+n">\n        <CommandItemIcon><Plus aria-hidden="true" /></CommandItemIcon>\n        <span>新建项目</span>\n        <CommandShortcut />\n      </CommandItem>\n    </CommandGroup>\n  </CommandList>\n</Command>'} />
        </Section>

        <Section id="pagination" title="分页" note="页面链接保持 28px 方形节奏；两端的步骤仍可获得焦点，只是标记为禁用。">
          <Demo label="页码">
            <div className="pagination-demo">
              <Pagination aria-label="项目分页" pageCount={12} page={page} onPageChange={setPage}>
                <PaginationList>
                  {({ items }) => (
                    <>
                      <PaginationItem>
                        <PaginationPrevious aria-label="上一页"><ChevronLeft aria-hidden="true" /></PaginationPrevious>
                      </PaginationItem>
                      {items.map((item, index) => (
                        <PaginationItem key={typeof item === 'number' ? item : `gap-${index}`}>
                          {typeof item === 'number' ? <PaginationLink page={item} /> : <PaginationEllipsis />}
                        </PaginationItem>
                      ))}
                      <PaginationItem>
                        <PaginationNext aria-label="下一页"><ChevronRight aria-hidden="true" /></PaginationNext>
                      </PaginationItem>
                    </>
                  )}
                </PaginationList>
              </Pagination>
              <span className="hint">第 {page} / 12 页 · 共 236 项</span>
            </div>
          </Demo>
          <Snippet code={'<Pagination aria-label="项目分页" pageCount={12} page={page} onPageChange={setPage}>\n  <PaginationList>\n    {({ items }) => (\n      <>\n        <PaginationItem>\n          <PaginationPrevious aria-label="上一页"><ChevronLeft /></PaginationPrevious>\n        </PaginationItem>\n        {items.map((item) =>\n          typeof item === "number" ? (\n            <PaginationItem key={item}><PaginationLink page={item} /></PaginationItem>\n          ) : (\n            <PaginationItem key={item}><PaginationEllipsis /></PaginationItem>\n          ),\n        )}\n        <PaginationItem>\n          <PaginationNext aria-label="下一页"><ChevronRight /></PaginationNext>\n        </PaginationItem>\n      </>\n    )}\n  </PaginationList>\n</Pagination>'} />
        </Section>

        <Section id="fields" title="表单字段" note="标签、说明和错误各就各位；输入框保持 32px 高，和按钮对齐。">
          <Demo label="文本与输入组">
            <div className="form-grid">
              <label className="field">
                <span className="field-label">项目名称</span>
                <input className="input" name="projectName" defaultValue="设计系统" />
                <span className="field-hint">显示在侧栏和页面标题上。</span>
              </label>
              <Field>
                <FieldLabel>查找项目</FieldLabel>
                <InputGroup>
                  <Search aria-hidden="true" />
                  <Input placeholder="名称、标识或链接" />
                  <InputClear aria-label="清除"><X aria-hidden="true" /></InputClear>
                </InputGroup>
                <FieldDescription>输入后可直接清除。</FieldDescription>
              </Field>
              <label className="field">
                <span className="field-label">备注</span>
                <Textarea placeholder="补充上下文，方便团队接手。" rows={3} />
              </label>
              <label className="field">
                <span className="field-row">
                  <span className="field-label">通知邮箱</span>
                  <span className="badge" data-variant="outline" data-tone="warning">未验证</span>
                </span>
                <input className="input" defaultValue="hello@" aria-invalid="true" aria-describedby="email-error" />
                <span className="field-error" id="email-error">请输入有效的邮箱地址。</span>
              </label>
              <label className="field">
                <span className="field-label">项目地址</span>
                <span className="input-group">
                  <span className="input-addon">app.example.com/</span>
                  <input className="input" defaultValue="snowdrop-ui" aria-label="项目路径" />
                  <span className="input-addon">.json</span>
                </span>
                <span className="field-hint">前后缀只说明格式，不进入输入值。</span>
              </label>
            </div>
          </Demo>
          <Demo label="SDK 分段日期和时间">
            <div className="form-grid">
              <Field>
                <FieldLabel>计划日期</FieldLabel>
                <DateInput locale="zh-CN" defaultValue="2026-11-21" />
              </Field>
              <Field>
                <FieldLabel>开始时间</FieldLabel>
                <TimeInput locale="zh-CN" defaultValue="09:30" />
              </Field>
              <Field>
                <FieldLabel>最早可预约时间</FieldLabel>
                <TimeInput locale="zh-CN" defaultValue="08:00" min="09:00" />
                <FieldDescription>早于 09:00 时提示错误。</FieldDescription>
              </Field>
            </div>
          </Demo>
          <Demo label="设置面板">
            <form className="panel panel-form" onSubmit={save} onReset={() => setSaveNote(null)}>
              <div className="panel-head">
                <div>
                  <h3 className="panel-title">工作区设置</h3>
                  <p className="panel-description">这些值会随项目保存。</p>
                </div>
              </div>
              <div className="panel-body">
                <label className="field">
                  <span className="field-label">项目名称</span>
                  <input className="input" name="projectName" defaultValue="设计系统" required />
                </label>
                <fieldset className="field-plain">
                  <legend className="field-label">默认视图</legend>
                  <div className="choice-stack">
                    <label className="choice">
                      <input className="radio" type="radio" name="view" value="board" defaultChecked />
                      <span>看板</span>
                    </label>
                    <label className="choice">
                      <input className="radio" type="radio" name="view" value="list" />
                      <span>列表</span>
                    </label>
                  </div>
                </fieldset>
                <label className="settings-row">
                  <span className="settings-copy">
                    <span className="field-label">紧凑行高</span>
                    <span className="field-hint">在列表中显示更多条目。</span>
                  </span>
                  <input className="switch" type="checkbox" role="switch" name="compact" defaultChecked />
                </label>
              </div>
              <div className="panel-footer">
                <Button type="reset" data-variant="ghost" data-size="sm">重置</Button>
                <Button type="submit" data-variant="primary" data-size="sm">保存设置</Button>
              </div>
            </form>
            {saveNote && <p className="save-note" role="status">{saveNote}</p>}
          </Demo>
          <Snippet code={'<label className="field">\n  <span className="field-label">项目名称</span>\n  <input className="input" name="projectName" />\n  <span className="field-hint">显示在侧栏和页面标题上。</span>\n</label>'} />
        </Section>

        <Section id="choices" title="选择控件" note="原生与 SDK 的复选框和开关共用外观：复选框按住微缩，开关滑块向内拉长。">
          <Demo label="复选">
            <div className="choice-stack">
              <label className="choice">
                <input className="checkbox" type="checkbox" defaultChecked />
                <span>在列表中显示图标</span>
              </label>
              <label className="choice">
                <input className="checkbox" type="checkbox" ref={indeterminate} />
                <span>选择全部成员</span>
              </label>
              <label className="choice">
                <input className="checkbox" type="checkbox" />
                <span>在卡片中显示摘要</span>
              </label>
              <label className="choice">
                <input className="checkbox" type="checkbox" disabled />
                <span>同步到团队（需要管理员）</span>
              </label>
            </div>
          </Demo>
          <Demo label="单选">
            <div className="choice-stack">
              {[
                ['comfortable', '舒适', '默认行高，适合阅读。'],
                ['compact', '紧凑', '一屏显示更多条目。'],
                ['detailed', '详细', '显示摘要和更新时间。'],
              ].map(([value, label, hint]) => (
                <label className="choice" key={value}>
                  <input className="radio" type="radio" name="density" value={value} defaultChecked={value === 'comfortable'} />
                  <span>
                    {label}
                    <span className="choice-hint">{hint}</span>
                  </span>
                </label>
              ))}
            </div>
          </Demo>
          <Demo label="开关">
            <div className="choice-stack">
              <label className="settings-row">
                <span className="settings-copy">
                  <span className="field-label">桌面通知</span>
                  <span className="field-hint">只在被提及时提醒。</span>
                </span>
                <input className="switch" type="checkbox" role="switch" defaultChecked />
              </label>
              <label className="settings-row">
                <span className="settings-copy">
                  <span className="field-label">自动归档</span>
                  <span className="field-hint">完成 30 天后收进归档。</span>
                </span>
                <input className="switch" type="checkbox" role="switch" />
              </label>
            </div>
          </Demo>
          <Demo label="SDK 选择控件">
            <div className="choice-stack">
              <label className="choice"><Checkbox defaultChecked><CheckboxIndicator /></Checkbox><span>显示日程</span></label>
              <label className="choice"><Checkbox defaultChecked="indeterminate"><CheckboxIndicator /></Checkbox><span>部分日历已选</span></label>
              <label className="settings-row"><span className="field-label">全天日程</span><Switch><SwitchThumb /></Switch></label>
            </div>
          </Demo>
          <Snippet code={'<label className="choice">\n  <input className="checkbox" type="checkbox" />\n  <span>在列表中显示图标</span>\n</label>\n\n<label className="settings-row">\n  <span className="settings-copy">\n    <span className="field-label">桌面通知</span>\n    <span className="field-hint">只在被提及时提醒。</span>\n  </span>\n  <input className="switch" type="checkbox" role="switch" />\n</label>'} />
        </Section>

        <Section id="slider" title="滑块" note="轨道和滑块由 SDK 定位；拖动、方向键和表单值都沿用原生范围输入的语义。">
          <Demo label="单值">
            <div className="slider-demo">
              <Slider defaultValue={42} min={0} max={100} aria-label="音量">
                <div className="slider-head"><span className="field-label">音量</span><SliderValue /></div>
                <SliderControl>
                  <SliderTrack><SliderIndicator /></SliderTrack>
                  <SliderThumb index={0} aria-label="音量" />
                </SliderControl>
              </Slider>
            </div>
          </Demo>
          <Demo label="区间">
            <div className="slider-demo">
              <Slider defaultValue={[240, 680]} min={0} max={1000} step={10} aria-label="价格区间">
                <div className="slider-head"><span className="field-label">价格区间</span><SliderValue /></div>
                <SliderControl>
                  <SliderTrack><SliderIndicator /></SliderTrack>
                  <SliderThumb index={0} aria-label="最低价" />
                  <SliderThumb index={1} aria-label="最高价" />
                </SliderControl>
              </Slider>
            </div>
          </Demo>
          <Snippet code={'<Slider defaultValue={42} min={0} max={100} aria-label="音量">\n  <SliderControl>\n    <SliderTrack><SliderIndicator /></SliderTrack>\n    <SliderThumb index={0} aria-label="音量" />\n  </SliderControl>\n</Slider>'} />
        </Section>

        <Section id="dialog" title="对话框" note="只在需要确认或补充信息时打断；Dialog 可以点遮罩关闭，AlertDialog 必须明确回答，焦点都由 SDK 管理。">
          <Demo label="危险操作确认">
            <div className="row">
              <Dialog>
                <DialogTrigger data-variant="danger" data-size="sm">
                  <Trash2 aria-hidden="true" />
                  删除项目
                </DialogTrigger>
                <DialogBackdrop />
                <DialogContent>
                  <div>
                    <DialogTitle>删除「设计系统」？</DialogTitle>
                    <DialogDescription>项目会移入回收站，30 天后永久删除。此操作无法撤销。</DialogDescription>
                  </div>
                  <div className="dialog-actions">
                    <DialogClose data-variant="ghost">取消</DialogClose>
                    <DialogClose data-variant="danger">确认删除</DialogClose>
                  </div>
                </DialogContent>
              </Dialog>
              <span className="hint">Esc 或点击遮罩关闭，焦点回到触发按钮。</span>
            </div>
          </Demo>
          <Demo label="不可撤销的确认">
            <div className="row">
              <AlertDialog>
                <AlertDialogTrigger data-variant="danger" data-size="sm">
                  <Trash2 aria-hidden="true" />
                  删除工作区
                </AlertDialogTrigger>
                <AlertDialogBackdrop />
                <AlertDialogContent>
                  <div>
                    <AlertDialogTitle>删除「设计系统」工作区？</AlertDialogTitle>
                    <AlertDialogDescription>所有项目、成员和集成会永久删除。此操作无法撤销。</AlertDialogDescription>
                  </div>
                  <div className="dialog-actions">
                    <AlertDialogClose data-variant="ghost">取消</AlertDialogClose>
                    <AlertDialogClose
                      data-variant="danger"
                      value="confirm"
                      action={() => setAction('确认删除工作区')}
                    >
                      确认删除
                    </AlertDialogClose>
                  </div>
                </AlertDialogContent>
              </AlertDialog>
              <span className="hint">点击遮罩不会关闭；Esc 关闭并把焦点还给触发按钮。</span>
              <span className="hint">上一次：{action}</span>
            </div>
          </Demo>
          <Snippet code={'<Dialog>\n  <DialogTrigger data-variant="danger">删除项目</DialogTrigger>\n  <DialogBackdrop />\n  <DialogContent>\n    <DialogTitle>删除「设计系统」？</DialogTitle>\n    <DialogDescription>此操作无法撤销。</DialogDescription>\n    <DialogClose data-variant="danger">确认删除</DialogClose>\n  </DialogContent>\n</Dialog>'} />
          <Snippet code={'<AlertDialog>\n  <AlertDialogTrigger data-variant="danger">删除工作区</AlertDialogTrigger>\n  <AlertDialogBackdrop />\n  <AlertDialogContent>\n    <AlertDialogTitle>删除工作区？</AlertDialogTitle>\n    <AlertDialogDescription>此操作无法撤销。</AlertDialogDescription>\n    <AlertDialogClose data-variant="ghost">取消</AlertDialogClose>\n    <AlertDialogClose data-variant="danger" value="confirm">确认删除</AlertDialogClose>\n  </AlertDialogContent>\n</AlertDialog>'} />
        </Section>

        <Section id="tabs" title="标签页" note="同一层级的内容分区，指示条由 SDK 测量；方向键切换，不改变页面滚动位置。">
          <Demo label="项目信息">
            <Tabs defaultValue="overview" aria-label="项目信息">
              <TabsList>
                <TabsIndicator />
                <TabsTab value="overview">概览</TabsTab>
                <TabsTab value="members">成员</TabsTab>
                <TabsTab value="activity">活动</TabsTab>
              </TabsList>
              <TabsPanel value="overview">
                <div className="tab-copy">
                  <p>设计系统为内部工具提供统一的按钮、表单和浮层样式。</p>
                  <p className="hint">最近更新：今天 10:24</p>
                </div>
              </TabsPanel>
              <TabsPanel value="members">
                <ul className="member-list">
                  <li><span>林知</span><span className="hint">维护者</span></li>
                  <li><span>陈默</span><span className="hint">设计</span></li>
                  <li><span>周野</span><span className="hint">工程</span></li>
                </ul>
              </TabsPanel>
              <TabsPanel value="activity">
                <div className="tab-copy">
                  <p>更新了按钮的按下反馈，并补充了深色主题的边界颜色。</p>
                  <p className="hint">2 小时前 · 林知</p>
                </div>
              </TabsPanel>
            </Tabs>
          </Demo>
          <Snippet code={'<Tabs defaultValue="overview" aria-label="项目信息">\n  <TabsList>\n    <TabsIndicator />\n    <TabsTab value="overview">概览</TabsTab>\n    <TabsTab value="members">成员</TabsTab>\n  </TabsList>\n  <TabsPanel value="overview">…</TabsPanel>\n</Tabs>'} />
        </Section>

        <Section id="accordion" title="折叠" note="Accordion 管理一组折叠项；Collapsible 用于单独展开一段内容。两者共用箭头和高度动效。">
          <Demo label="项目说明">
            <Accordion defaultValue={['basics']} collapsible>
              <AccordionItem value="basics">
                <AccordionHeader>
                  <AccordionTrigger>基础说明<ChevronDown aria-hidden="true" /></AccordionTrigger>
                </AccordionHeader>
                <AccordionPanel>
                  <p>这套样式为桌面工作台准备：32px 控件、低对比边界和安静的中性灰。交互行为来自 UI SDK，视觉由这里的令牌决定。</p>
                </AccordionPanel>
              </AccordionItem>
              <AccordionItem value="archive">
                <AccordionHeader>
                  <AccordionTrigger>归档规则<ChevronDown aria-hidden="true" /></AccordionTrigger>
                </AccordionHeader>
                <AccordionPanel>
                  <p>完成 30 天后自动归档；归档项目仍可搜索，但默认不出现在项目列表里。</p>
                </AccordionPanel>
              </AccordionItem>
              <AccordionItem value="access">
                <AccordionHeader>
                  <AccordionTrigger>成员权限<ChevronDown aria-hidden="true" /></AccordionTrigger>
                </AccordionHeader>
                <AccordionPanel>
                  <p>维护者可以修改设置和成员；成员可以编辑内容；访客只能查看和评论。</p>
                </AccordionPanel>
              </AccordionItem>
            </Accordion>
          </Demo>
          <Demo label="独立折叠">
            <Collapsible>
              <CollapsibleTrigger>显示高级选项<ChevronDown data-disclosure-icon="side" aria-hidden="true" /></CollapsibleTrigger>
              <CollapsiblePanel><p className="field-hint">归档后仍可在搜索结果中查看。</p></CollapsiblePanel>
            </Collapsible>
          </Demo>
          <Snippet code={'<Accordion defaultValue={["basics"]} collapsible>\n  <AccordionItem value="basics">\n    <AccordionHeader>\n      <AccordionTrigger>基础说明<ChevronDown /></AccordionTrigger>\n    </AccordionHeader>\n    <AccordionPanel>…</AccordionPanel>\n  </AccordionItem>\n</Accordion>'} />
        </Section>

        <Section id="resizable" title="可拖拽分栏" note="拖分隔线调整导航宽度，拖过阈值收起。聚焦分隔线后可用方向键调整，Enter 收起或恢复，拖动时 Escape 取消。">
          <Demo label="可折叠侧栏"><ResizableExample /></Demo>
        </Section>

        <Section id="dates" title="日期" note="内联日历和日期选择都使用 SDK 的网格与键盘行为；输入框仍可手动输入，表单里提交 ISO 值。">
          <Demo label="内联日历">
            <Calendar defaultValue="2026-11-12" locale="zh-CN" weekStartsOn={1} min="2026-11-10" max="2027-01-31" showOutsideDays={false}>
              <div className="calendar-head">
                <CalendarPrevious aria-label="上个月"><ChevronLeft aria-hidden="true" /></CalendarPrevious>
                <CalendarHeading />
                <CalendarNext aria-label="下个月"><ChevronRight aria-hidden="true" /></CalendarNext>
              </div>
              <NumberedCalendarGrid />
            </Calendar>
          </Demo>
          <Demo label="日期选择">
            <Field name="due" className="date-field">
              <FieldLabel>截止日期</FieldLabel>
              <DatePicker
                name="due"
                value={due}
                onValueChange={(next) => setDue(typeof next === 'string' ? next : '')}
                locale="zh-CN"
                weekStartsOn={1}
                min="2026-11-05"
                max="2027-02-28"
                showOutsideDays={false}
              >
                <span className="input-group">
                  <CalendarDays aria-hidden="true" />
                  <DatePickerInput className="input" />
                  <DatePickerTrigger className="input-action" aria-label="打开日历" />
                </span>
                <DatePickerContent side="bottom" align="start" aria-label="选择日期">
                  <div className="calendar-head">
                    <CalendarPrevious aria-label="上个月"><ChevronLeft aria-hidden="true" /></CalendarPrevious>
                    <CalendarHeading />
                    <CalendarNext aria-label="下个月"><ChevronRight aria-hidden="true" /></CalendarNext>
                  </div>
                  <NumberedCalendarGrid />
                </DatePickerContent>
              </DatePicker>
              <FieldDescription>可直接输入，也可以从日历选择；范围外日期不可选。</FieldDescription>
            </Field>
            <span className="hint">当前：{due || '未选择'}</span>
          </Demo>
          <Snippet code={'<DatePicker value={due} onValueChange={setDue} locale="zh-CN" min="2026-11-05">\n  <span className="input-group">\n    <DatePickerInput className="input" />\n    <DatePickerTrigger className="input-action" aria-label="打开日历" />\n  </span>\n  <DatePickerContent side="bottom" align="start">\n    <CalendarHeading />\n    <CalendarGrid>\n      <CalendarWeekdays>{(index) => <CalendarWeekday index={index} />}</CalendarWeekdays>\n      <CalendarWeeks>{({ date }) => <CalendarDay value={date}>{Number(date.slice(-2))}</CalendarDay>}</CalendarWeeks>\n    </CalendarGrid>\n  </DatePickerContent>\n</DatePicker>'} />
        </Section>

        <Section id="avatar" title="头像" note="图片加载完成前显示首字母；同组头像可以叠放，边界用画布色隔开。">
          <Demo label="成员">
            <div className="row">
              <span className="avatar-group">
                <Avatar data-size="lg">
                  <AvatarImage src={portrait} alt="林知" />
                  <AvatarFallback>林</AvatarFallback>
                </Avatar>
                <Avatar><AvatarFallback>陈</AvatarFallback></Avatar>
                <Avatar><AvatarFallback>周</AvatarFallback></Avatar>
                <Avatar><AvatarFallback>+3</AvatarFallback></Avatar>
              </span>
              <span className="hint">图片失败或被延迟时保留回退。</span>
            </div>
          </Demo>
          <Demo label="尺寸">
            <div className="row">
              <Avatar data-size="sm"><AvatarFallback>林</AvatarFallback></Avatar>
              <Avatar><AvatarFallback>林</AvatarFallback></Avatar>
              <Avatar data-size="lg"><AvatarFallback>林</AvatarFallback></Avatar>
            </div>
          </Demo>
          <Snippet code={'<Avatar data-size="lg">\n  <AvatarImage src={portrait} alt="林知" />\n  <AvatarFallback>林</AvatarFallback>\n</Avatar>'} />
        </Section>

        <Section id="progress" title="进度" note="轨道 6px 高，数值用等宽数字；完成时自动换成成功色。">
          <Demo label="进行中">
            <div className="progress-demo">
              <Progress value={64} max={100}>
                <div className="progress-head">
                  <ProgressLabel>上传设计资源</ProgressLabel>
                  <ProgressValue />
                </div>
                <ProgressTrack><ProgressIndicator /></ProgressTrack>
              </Progress>
            </div>
          </Demo>
          <Demo label="已完成">
            <div className="progress-demo">
              <Progress value={100} max={100}>
                <div className="progress-head">
                  <ProgressLabel>同步成员</ProgressLabel>
                  <ProgressValue />
                </div>
                <ProgressTrack><ProgressIndicator /></ProgressTrack>
              </Progress>
            </div>
          </Demo>
          <Snippet code={'<Progress value={64} max={100}>\n  <ProgressLabel>上传设计资源</ProgressLabel>\n  <ProgressValue />\n  <ProgressTrack><ProgressIndicator /></ProgressTrack>\n</Progress>'} />
        </Section>

        <Section id="table" title="表格" note="原生 table 语义；行高、密度和选中态由 CSS 决定，表头在滚动容器内吸附。">
          <Demo label="项目列表">
            <div className="table-toolbar">
              <span className="hint">勾选行即选中；滚动时表头保持可见。</span>
              <SegmentedControl
                value={density}
                onValueChange={(next) => next && setDensity(next)}
                aria-label="表格密度"
              >
                <SegmentedControlIndicator />
                <SegmentedControlItem value="comfortable">舒适</SegmentedControlItem>
                <SegmentedControlItem value="compact">紧凑</SegmentedControlItem>
              </SegmentedControl>
            </div>
            <div className="table-frame table-demo">
              <table className="table" data-density={density === 'compact' ? 'compact' : undefined} data-sticky>
                <caption className="visually-hidden">项目列表</caption>
                <thead>
                  <tr>
                    <th scope="col" className="table-check"><span className="visually-hidden">选择</span></th>
                    <th scope="col">项目</th>
                    <th scope="col">状态</th>
                    <th scope="col">负责人</th>
                    <th scope="col">更新</th>
                    <th scope="col" className="table-num">预算（元）</th>
                    <th scope="col" className="table-actions"><span className="visually-hidden">操作</span></th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map(({ name, owner, status, tone, updated, budget, selected }, index) => (
                    <tr key={name}>
                      <td className="table-check">
                        <input className="checkbox" type="checkbox" aria-label={`选择${name}`} defaultChecked={selected} />
                      </td>
                      <td>{name}</td>
                      <td><span className="badge" data-tone={tone}>{status}</span></td>
                      <td>
                        <span className="person">
                          <Avatar data-size="sm"><AvatarFallback>{owner.slice(0, 1)}</AvatarFallback></Avatar>
                          {owner}
                        </span>
                      </td>
                      <td><span className="hint">{updated}</span></td>
                      <td className="table-num">{budget}</td>
                      <td className="table-actions">
                        <span className="popover-anchor" id={`project-menu-${index}`}>
                          <Menu>
                            <MenuTrigger data-variant="ghost" data-size="icon-sm" aria-label={`${name}的操作`}>
                              <Ellipsis aria-hidden="true" />
                            </MenuTrigger>
                            <MenuContent anchor={`#project-menu-${index}`} side="bottom" align="end">
                              <MenuItem value="open" onSelect={() => setAction(`打开 ${name}`)}>打开</MenuItem>
                              <MenuItem value="duplicate" onSelect={() => setAction(`创建副本 ${name}`)}>创建副本</MenuItem>
                              <MenuSeparator />
                              <MenuItem value="delete" destructive onSelect={() => setAction(`删除 ${name}`)}>删除</MenuItem>
                            </MenuContent>
                          </Menu>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td colSpan={5}>共 {projects.length} 个项目</td>
                    <td className="table-num">250,900</td>
                    <td />
                  </tr>
                </tfoot>
              </table>
            </div>
          </Demo>
          <Snippet code={'<div className="table-frame">\n  <table className="table" data-sticky>\n    <caption className="visually-hidden">项目列表</caption>\n    <thead>\n      <tr>\n        <th scope="col" className="table-check">…</th>\n        <th scope="col">项目</th>\n        <th scope="col" className="table-num">预算</th>\n        <th scope="col" className="table-actions">…</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr>\n        <td className="table-check"><input className="checkbox" type="checkbox" aria-label="选择设计系统" /></td>\n        <td>设计系统</td>\n        <td className="table-num">48,000</td>\n        <td className="table-actions">…</td>\n      </tr>\n    </tbody>\n  </table>\n</div>'} />
        </Section>

        <Section id="panels" title="面板与设置" note="一组相关内容放在带边界的面板里；头部、主体和底栏各自承担固定位置。">
          <Demo label="概览面板">
            <div className="panel panel-demo">
              <div className="panel-head">
                <div>
                  <h3 className="panel-title">设计系统</h3>
                  <p className="panel-description">12 个项目 · 4 位成员 · 今天 10:24 更新</p>
                </div>
                <div className="panel-actions">
                  <Button data-size="sm" data-variant="ghost">分享</Button>
                  <Button data-size="sm">管理</Button>
                </div>
              </div>
              <div className="panel-body">
                <div className="row">
                  <span className="badge" data-tone="success">已发布</span>
                  <span className="badge">内部</span>
                  <span className="badge" data-variant="outline">v0.8.0</span>
                </div>
              </div>
              <div className="panel-footer">
                <span className="hint">3 位成员正在查看</span>
                <Button data-variant="primary" data-size="sm">打开项目</Button>
              </div>
            </div>
          </Demo>
          <Demo label="设置列表">
            <div className="panel panel-demo">
              <div className="panel-head">
                <div>
                  <h3 className="panel-title">通知</h3>
                  <p className="panel-description">选择哪些事件会提醒你。</p>
                </div>
              </div>
              <div className="panel-body">
                <div className="settings-list">
                  <label className="settings-row">
                    <span className="settings-copy">
                      <span className="field-label">桌面通知</span>
                      <span className="field-hint">只在被提及时提醒。</span>
                    </span>
                    <input className="switch" type="checkbox" role="switch" defaultChecked />
                  </label>
                  <label className="settings-row">
                    <span className="settings-copy">
                      <span className="field-label">每周摘要</span>
                      <span className="field-hint">周一早上发送上周活动。</span>
                    </span>
                    <input className="switch" type="checkbox" role="switch" />
                  </label>
                </div>
              </div>
              <div className="panel-footer">
                <Button data-size="sm" data-variant="ghost">恢复默认</Button>
                <Button data-size="sm" data-variant="primary">保存通知</Button>
              </div>
            </div>
          </Demo>
          <Snippet code={'<div className="panel">\n  <div className="panel-head">\n    <div>\n      <h3 className="panel-title">通知</h3>\n      <p className="panel-description">选择哪些事件会提醒你。</p>\n    </div>\n  </div>\n  <div className="panel-body">\n    <div className="settings-list">\n      <label className="settings-row">\n        <span className="settings-copy">\n          <span className="field-label">桌面通知</span>\n          <span className="field-hint">只在被提及时提醒。</span>\n        </span>\n        <input className="switch" type="checkbox" role="switch" />\n      </label>\n    </div>\n  </div>\n  <div className="panel-footer">\n    <Button data-size="sm" data-variant="primary">保存</Button>\n  </div>\n</div>'} />
        </Section>

        <Section id="notices" title="提示条" note="页面内的持久说明；比 Toast 更适合需要停留、带操作或和表单并排的反馈。">
          <Demo label="状态">
            <div className="notice-stack">
              <div className="notice" data-tone="info" role="status">
                <Info className="notice-icon" aria-hidden="true" />
                <div className="notice-body">
                  <p className="notice-title">有新版本可用</p>
                  <p className="notice-description">刷新页面即可使用 0.8.0。</p>
                </div>
              </div>
              <div className="notice" data-tone="success">
                <CircleCheck className="notice-icon" aria-hidden="true" />
                <div className="notice-body">
                  <p className="notice-title">成员邀请已发送</p>
                  <p className="notice-description">对方接受后会出现在成员列表。</p>
                </div>
              </div>
              <div className="notice" data-tone="warning">
                <TriangleAlert className="notice-icon" aria-hidden="true" />
                <div className="notice-body">
                  <p className="notice-title">存储空间接近上限</p>
                  <p className="notice-description">已使用 92%，建议清理历史版本。</p>
                </div>
              </div>
              <div className="notice" data-tone="danger">
                <CircleX className="notice-icon" aria-hidden="true" />
                <div className="notice-body">
                  <p className="notice-title">同步失败</p>
                  <p className="notice-description">网络连接中断，稍后会自动重试。</p>
                </div>
              </div>
            </div>
          </Demo>
          <Demo label="带操作">
            <div className="notice" data-tone="warning">
              <TriangleAlert className="notice-icon" aria-hidden="true" />
              <div className="notice-body">
                <p className="notice-title">上传被暂停</p>
                <p className="notice-description">一次最多上传 20 个文件。</p>
              </div>
              <Button data-size="sm" data-variant="ghost">查看限制</Button>
            </div>
          </Demo>
          <Snippet code={'<div className="notice" data-tone="warning" role="status">\n  <TriangleAlert className="notice-icon" aria-hidden="true" />\n  <div className="notice-body">\n    <p className="notice-title">存储空间接近上限</p>\n    <p className="notice-description">已使用 92%，建议清理历史版本。</p>\n  </div>\n  <Button data-size="sm" data-variant="ghost">清理</Button>\n</div>'} />
        </Section>

        <Section id="empty" title="空状态" note="没有内容时给出原因和下一步，不只留一片空白。">
          <Demo label="没有项目">
            <div className="empty-state">
              <span className="empty-state-icon"><LayoutGrid aria-hidden="true" /></span>
              <p className="empty-state-title">还没有项目</p>
              <p className="empty-state-description">新建项目后，成员、文件和部署会出现在这里。</p>
              <div className="empty-state-actions">
                <Button data-size="sm" data-variant="primary"><Plus aria-hidden="true" />新建项目</Button>
                <Button data-size="sm" data-variant="ghost">查看示例</Button>
              </div>
            </div>
          </Demo>
          <Snippet code={'<div className="empty-state">\n  <span className="empty-state-icon"><LayoutGrid aria-hidden="true" /></span>\n  <p className="empty-state-title">还没有项目</p>\n  <p className="empty-state-description">新建项目后，成员、文件和部署会出现在这里。</p>\n  <div className="empty-state-actions">\n    <Button data-size="sm" data-variant="primary">新建项目</Button>\n  </div>\n</div>'} />
        </Section>

        <Section id="templates" title="页面模板" note="两套可直接复制的页面骨架：导航、页头、数据区和设置面板都由现有类和 SDK 组件组成。">
          <Demo label="工作台 · 项目列表">
            <div className="template-frame"><WorkbenchTemplate /></div>
          </Demo>
          <Demo label="设置 · 通知">
            <div className="template-frame template-frame-tall"><SettingsTemplate /></div>
          </Demo>
          <Snippet code={'// templates/workbench.tsx\n// templates/settings.tsx\n// templates/templates.css\n\n// 替换数据、路由和主操作，保留 .tpl-* 布局与设计系统类名。\n// 预览容器需要固定高度；独立页面用 block-size: 100dvh。'} />
        </Section>
      </main>

      <ToastRegion toaster={toaster} side="bottom" align="end" aria-label="通知">
        {() => (
          <Toast>
            <div className="toast-copy">
              <ToastTitle />
              <ToastDescription />
            </div>
            <ToastAction data-variant="ghost" data-size="sm" />
            <ToastClose data-variant="ghost" data-size="icon-sm" aria-label="关闭通知">
              <X aria-hidden="true" />
            </ToastClose>
          </Toast>
        )}
      </ToastRegion>
    </div>
  );
}
