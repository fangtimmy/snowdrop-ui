import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Button } from '@ui-sdk/react/button';
import { Calendar } from '@ui-sdk/react/calendar';
import {
  CalendarGrid,
  CalendarHeading,
  CalendarNext,
  CalendarPrevious,
  DatePicker,
  DatePickerContent,
  DatePickerInput,
  DatePickerTrigger,
} from '@ui-sdk/react/date-picker';
import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@ui-sdk/react/dialog';
import { Field, FieldDescription, FieldLabel } from '@ui-sdk/react/field';
import { Popover, PopoverClose, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from '@ui-sdk/react/popover';
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control';
import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from '@ui-sdk/react/tabs';
import { Tooltip, TooltipContent, TooltipTrigger } from '@ui-sdk/react/tooltip';
import {
  CalendarDays,
  Check,
  Copy,
  Ellipsis,
  LayoutGrid,
  Moon,
  PanelLeft,
  Plus,
  Search,
  SlidersHorizontal,
  Sun,
  Trash2,
  X,
} from 'lucide-react';

type Theme = 'light' | 'dark' | 'system';

const themes: Array<{ value: Theme; label: string }> = [
  { value: 'light', label: '浅色' },
  { value: 'dark', label: '深色' },
  { value: 'system', label: '系统' },
];

function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('design-system:theme');
    return saved === 'light' || saved === 'dark' ? saved : 'system';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'system') delete root.dataset.theme;
    else root.dataset.theme = theme;
    localStorage.setItem('design-system:theme', theme);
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

function Demo({ label, children, wide = false }: { label: string; children: ReactNode; wide?: boolean }) {
  return (
    <div className={'demo' + (wide ? ' demo-wide' : '')}>
      <div className="demo-bar"><span>{label}</span></div>
      <div className="demo-body">{children}</div>
    </div>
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
  ['边界', '--color-line'],
  ['控件边界', '--color-control-line'],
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
  ['base', '--text-base-up', '引导正文'],
  ['md', '--text-md', '界面正文'],
  ['sm', '--text-sm', '控件标签'],
  ['xs', '--text-xs', '辅助说明'],
  ['2xs', '--text-2xs', '脚注'],
] as const;

const nav = [
  { group: '基础', links: [['foundations', '颜色与尺度'], ['typography', '排版']] },
  { group: '组件', links: [['buttons', '按钮'], ['badges', '标签']] },
  { group: '交互', links: [['overlays', '浮层'], ['segmented', '分段控制'], ['toolbar', '工具栏']] },
  { group: '表单与结构', links: [['fields', '表单字段'], ['choices', '选择控件'], ['dialog', '对话框'], ['tabs', '标签页']] },
  { group: '数据', links: [['dates', '日期']] },
] as const;

const views = [
  ['day', '日'],
  ['week', '周'],
  ['month', '月'],
] as const;

type View = (typeof views)[number][0];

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
  const [view, setView] = useState<View>('week');
  const [query, setQuery] = useState('');
  const [due, setDue] = useState('2026-11-21');
  const [saveNote, setSaveNote] = useState<string | null>(null);
  const indeterminate = useRef<HTMLInputElement>(null);
  const active = useActiveSection();

  useEffect(() => {
    if (indeterminate.current) indeterminate.current.indeterminate = true;
  }, []);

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
          <span>Design System</span>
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
            <div><span>控件</span><b>30px</b><code>--control-md</code></div>
            <div><span>小控件</span><b>26px</b><code>--control-sm</code></div>
            <div><span>圆角</span><b>6px</b><code>--radius-md</code></div>
            <div><span>正文</span><b>13.5px</b><code>--text-md</code></div>
            <div><span>间距</span><b>4px 基数</b><code>--space-1</code></div>
          </div>
        </Section>

        <Section id="typography" title="排版" note="界面文字保持在 11–14.5px；更大的字号留给页面标题，不用于控件。">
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
              <span className="badge" data-tone="info">同步中</span>
              <span className="badge" data-tone="success" data-variant="outline" data-shape="pill">稳定</span>
              <span className="badge" data-tone="info" data-variant="solid" data-shape="pill">新</span>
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
                    <PopoverDescription>调整列表密度和显示内容，立即生效。</PopoverDescription>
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
                    <PopoverClose data-variant="ghost">取消</PopoverClose>
                    <PopoverClose data-variant="primary">完成</PopoverClose>
                  </div>
                </PopoverContent>
              </Popover>
              <span className="hint">当前：{dense ? '紧凑' : '舒适'}</span>
            </div>
          </Demo>
          <Snippet code={'<Popover>\n  <span className="popover-anchor" id="options">\n    <PopoverTrigger data-variant="primary">视图选项</PopoverTrigger>\n  </span>\n  <PopoverContent anchor="#options" side="bottom" align="start">\n    <PopoverTitle>视图选项</PopoverTitle>\n    <PopoverDescription>调整列表密度。</PopoverDescription>\n    <PopoverClose data-variant="primary">完成</PopoverClose>\n  </PopoverContent>\n</Popover>'} />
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

        <Section id="toolbar" title="工具栏" note="一排 30px 控件组成的操作带：图标按钮、分段控制和浮层共用一套外观与交互。">
          <Demo label="工作台工具栏">
            <div className="toolbar" role="toolbar" aria-label="工作台工具栏">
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
              <span className="toolbar-separator" role="separator" aria-orientation="vertical" />
              <SegmentedControl defaultValue="week" aria-label="时间范围">
                <SegmentedControlIndicator />
                {views.map(([value, label]) => (
                  <SegmentedControlItem key={value} value={value}>{label}</SegmentedControlItem>
                ))}
              </SegmentedControl>
              <span className="toolbar-separator" role="separator" aria-orientation="vertical" />
              <Popover>
                <span className="popover-anchor" id="filter-anchor">
                  <PopoverTrigger data-variant="ghost" data-size="icon" aria-label="筛选">
                    <SlidersHorizontal aria-hidden="true" />
                  </PopoverTrigger>
                </span>
                <PopoverContent anchor="#filter-anchor" side="bottom" align="end">
                  <PopoverTitle>筛选</PopoverTitle>
                  <PopoverDescription>只看我负责、且本周有更新的项目。</PopoverDescription>
                  <div className="popover-actions">
                    <PopoverClose data-variant="ghost">取消</PopoverClose>
                    <PopoverClose data-variant="primary">应用</PopoverClose>
                  </div>
                </PopoverContent>
              </Popover>
              <Tooltip>
                <TooltipTrigger data-variant="ghost" data-size="icon" aria-label="更多操作">
                  <Ellipsis aria-hidden="true" />
                </TooltipTrigger>
                <TooltipContent>更多操作</TooltipContent>
              </Tooltip>
            </div>
          </Demo>
          <Snippet code={'<div className="toolbar" role="toolbar" aria-label="工作台工具栏">\n  <Button data-variant="ghost" data-size="icon" aria-label="新建项目">…</Button>\n  <span className="toolbar-separator" role="separator" aria-orientation="vertical" />\n  <SegmentedControl …>…</SegmentedControl>\n  <Popover>…</Popover>\n</div>'} />
        </Section>

        <Section id="fields" title="表单字段" note="标签、说明和错误各就各位；输入框保持 30px 高，和按钮对齐。">
          <Demo label="文本与输入组">
            <div className="form-grid">
              <label className="field">
                <span className="field-label">项目名称</span>
                <input className="input" name="projectName" defaultValue="设计系统" />
                <span className="field-hint">显示在侧栏和页面标题上。</span>
              </label>
              <label className="field">
                <span className="field-label">查找项目</span>
                <span className="input-group">
                  <Search aria-hidden="true" />
                  <input
                    className="input"
                    placeholder="名称、标识或链接"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                  />
                  {query && (
                    <button type="button" className="input-action" aria-label="清除" onClick={() => setQuery('')}>
                      <X aria-hidden="true" />
                    </button>
                  )}
                </span>
                <span className="field-hint">输入后可直接清除，不改变按钮语义。</span>
              </label>
              <label className="field">
                <span className="field-label">备注</span>
                <textarea className="textarea" placeholder="补充上下文，方便团队接手。" rows={3} />
              </label>
              <label className="field">
                <span className="field-label">通知邮箱</span>
                <input className="input" defaultValue="hello@" aria-invalid="true" aria-describedby="email-error" />
                <span className="field-error" id="email-error">请输入有效的邮箱地址。</span>
              </label>
            </div>
          </Demo>
          <Demo label="设置卡片">
            <form className="settings-card" onSubmit={save} onReset={() => setSaveNote(null)}>
              <div className="settings-head">
                <h3>工作区设置</h3>
                <p>这些值会随项目保存。</p>
              </div>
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
              <label className="switch-row">
                <span>
                  <span className="field-label">紧凑行高</span>
                  <span className="choice-hint">在列表中显示更多条目。</span>
                </span>
                <input className="switch" type="checkbox" role="switch" name="compact" defaultChecked />
              </label>
              <div className="settings-actions">
                <Button type="reset" data-variant="ghost" data-size="sm">重置</Button>
                <Button type="submit" data-variant="primary" data-size="sm">保存设置</Button>
              </div>
            </form>
            {saveNote && <p className="save-note" role="status">{saveNote}</p>}
          </Demo>
          <Snippet code={'<label className="field">\n  <span className="field-label">项目名称</span>\n  <input className="input" name="projectName" />\n  <span className="field-hint">显示在侧栏和页面标题上。</span>\n</label>'} />
        </Section>

        <Section id="choices" title="选择控件" note="复选框、单选和开关都用原生输入；悬停加深边界，选中悬停加深强调色，按下有回弹。">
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
              <label className="switch-row">
                <span>
                  <span className="field-label">桌面通知</span>
                  <span className="choice-hint">只在被提及时提醒。</span>
                </span>
                <input className="switch" type="checkbox" role="switch" defaultChecked />
              </label>
              <label className="switch-row">
                <span>
                  <span className="field-label">自动归档</span>
                  <span className="choice-hint">完成 30 天后收进归档。</span>
                </span>
                <input className="switch" type="checkbox" role="switch" />
              </label>
            </div>
          </Demo>
          <Snippet code={'<label className="choice">\n  <input className="checkbox" type="checkbox" />\n  <span>在列表中显示图标</span>\n</label>\n\n<label className="switch-row">\n  <span className="field-label">桌面通知</span>\n  <input className="switch" type="checkbox" role="switch" />\n</label>'} />
        </Section>

        <Section id="dialog" title="对话框" note="只在需要确认或补充信息时打断；打开、Esc、遮罩关闭和焦点返回都由 SDK 负责。">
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
          <Snippet code={'<Dialog>\n  <DialogTrigger data-variant="danger">删除项目</DialogTrigger>\n  <DialogBackdrop />\n  <DialogContent>\n    <DialogTitle>删除「设计系统」？</DialogTitle>\n    <DialogDescription>此操作无法撤销。</DialogDescription>\n    <DialogClose data-variant="danger">确认删除</DialogClose>\n  </DialogContent>\n</Dialog>'} />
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

        <Section id="dates" title="日期" note="内联日历和日期选择都使用 SDK 的网格与键盘行为；输入框仍可手动输入，表单里提交 ISO 值。">
          <Demo label="内联日历">
            <Calendar defaultValue="2026-11-12" locale="zh-CN" weekStartsOn={1} min="2026-11-10" max="2027-01-31" showOutsideDays={false}>
              <div className="calendar-head">
                <CalendarPrevious aria-label="上个月">‹</CalendarPrevious>
                <CalendarHeading />
                <CalendarNext aria-label="下个月">›</CalendarNext>
              </div>
              <CalendarGrid />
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
                    <CalendarPrevious aria-label="上个月">‹</CalendarPrevious>
                    <CalendarHeading />
                    <CalendarNext aria-label="下个月">›</CalendarNext>
                  </div>
                  <CalendarGrid />
                </DatePickerContent>
              </DatePicker>
              <FieldDescription>可直接输入，也可以从日历选择；范围外日期不可选。</FieldDescription>
            </Field>
            <span className="hint">当前：{due || '未选择'}</span>
          </Demo>
          <Snippet code={'<DatePicker value={due} onValueChange={setDue} locale="zh-CN" min="2026-11-05">\n  <span className="input-group">\n    <DatePickerInput className="input" />\n    <DatePickerTrigger className="input-action" aria-label="打开日历" />\n  </span>\n  <DatePickerContent side="bottom" align="start" />\n</DatePicker>'} />
        </Section>
      </main>
    </div>
  );
}
