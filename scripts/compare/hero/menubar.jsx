// HeroUI 3.2.9 ships a Menu and a Dropdown, not a menubar and not a navigation
// menu. Both fixtures here are compositions of the reference primitives: the
// menubar is a Toolbar holding three Dropdowns, and the navigation row is three
// Popovers holding a link list. They are not HeroUI components and must not be
// read as one — what they compare is the trigger, panel and row geometry of the
// primitives a menubar would be built from. See suites/menubar.mjs.
import { createRoot } from 'react-dom/client';
import { Button, Description, Dropdown, Kbd, Label, Link, Popover, Separator, Toolbar } from '@heroui/react';
import { ChevronDown } from 'lucide-react';

const view = location.pathname.slice(1) || 'menubar';

const menus = [
  {
    label: '文件',
    items: [
      { label: '新建项目', keys: '⌘N' },
      { label: '打开…', keys: '⌘O' },
      { separator: true },
      { label: '导出为 PDF…', keys: '⇧⌘E' },
    ],
  },
  {
    label: '编辑',
    open: true,
    items: [
      { label: '撤销', keys: '⌘Z', disabled: true },
      { label: '重做', keys: '⇧⌘Z' },
      { separator: true },
      { label: '剪切', keys: '⌘X' },
      { label: '复制', keys: '⌘C' },
      { label: '粘贴', keys: '⌘V' },
    ],
  },
  {
    label: '视图',
    items: [
      { label: '看板', keys: '⌘1' },
      { label: '列表', keys: '⌘2' },
      { separator: true },
      { label: '进入全屏', keys: '⌃⌘F' },
    ],
  },
];

const nav = [
  {
    label: '产品',
    open: true,
    links: [
      { title: '项目工作台', hint: '看板、今天的截止项和最近一次发布。' },
      { title: '设计系统', hint: '组件版本与 token 变更，按季度归档。' },
      { title: '路线图', hint: '林知维护的功能计划，排到 2026 年底。' },
    ],
  },
  {
    label: '资源',
    links: [
      { title: '文档', hint: '安装、主题与浏览器下限。' },
      { title: '更新日志', hint: '每个版本的破坏性变更。' },
    ],
  },
  {
    label: '支持',
    links: [{ title: '帮助中心', hint: '常见问题与人工入口。' }],
  },
];

// A link row in a navigation panel has no HeroUI equivalent: it is a menu-sized
// row around a Link, so this is the composition's geometry, taken from
// `.menu-item` (min-height 36, inset 6/8, radius 16) to give the row something
// to be compared with.
const row = {
  display: 'grid',
  gap: 2,
  minHeight: 36,
  padding: '6px 8px',
  borderRadius: 16,
  color: 'var(--foreground)',
  fontSize: 14,
  fontWeight: 500,
  lineHeight: 1.35,
  textDecoration: 'none',
};

const Menubar = () => (
  <Toolbar isAttached aria-label="编辑器菜单">
    {menus.map((menu) => (
      <Dropdown key={menu.label} defaultOpen={menu.open}>
        <Button variant="ghost" size="sm">{menu.label}</Button>
        <Dropdown.Popover placement="bottom start">
          <Dropdown.Menu aria-label={menu.label}>
            {menu.items.map((item, index) => item.separator
              ? <Separator key={'separator-' + index} />
              : (
                <Dropdown.Item key={item.label} id={item.label} textValue={item.label} isDisabled={item.disabled}>
                  <Label>{item.label}</Label>
                  <Kbd variant="light" style={{ marginInlineStart: 'auto' }}>
                    <Kbd.Content>{item.keys}</Kbd.Content>
                  </Kbd>
                </Dropdown.Item>
              ))}
          </Dropdown.Menu>
        </Dropdown.Popover>
      </Dropdown>
    ))}
  </Toolbar>
);

const Navigation = () => (
  <div data-compare="nav" role="navigation" aria-label="产品导航" style={{ display: 'flex', alignItems: 'center', gap: 4, width: 'fit-content' }}>
    {nav.map((item) => (
      <Popover key={item.label} defaultOpen={item.open}>
        {/* Default control size: a header nav item is a full-size control. */}
        <Button variant="ghost" style={{ gap: 8 }}>
          {item.label}
          <ChevronDown size={14} aria-hidden />
        </Button>
        <Popover.Content placement="bottom start">
          <div style={{ display: 'grid', gap: 2, padding: 4 }}>
            {item.links.map((link) => (
              <Link key={link.title} href={'#' + link.title} style={row}>
                <span>{link.title}</span>
                <Description>{link.hint}</Description>
              </Link>
            ))}
          </div>
        </Popover.Content>
      </Popover>
    ))}
  </div>
);

createRoot(document.querySelector('main')).render(view === 'navigation' ? <Navigation /> : <Menubar />);
