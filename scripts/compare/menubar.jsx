// The Snowdrop side of the menubar / navigation-menu comparison. Same copy and
// same open item as hero/menubar.jsx; the two views are picked by the pathname,
// like the pickers fixture. See suites/menubar.mjs.
import { createRoot } from 'react-dom/client';
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuShortcut, MenuTrigger } from '@ui-sdk/react/menu';
import { Menubar } from '@ui-sdk/react/menubar';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuIndicator,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from '@ui-sdk/react/navigation-menu';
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

const MenubarView = () => (
  <Menubar aria-label="编辑器菜单">
    {menus.map((menu) => (
      <Menu key={menu.label} defaultOpen={menu.open}>
        <MenuTrigger>{menu.label}</MenuTrigger>
        <MenuContent side="bottom" align="start" sideOffset={8}>
          {menu.items.map((item, index) => item.separator
            ? <MenuSeparator key={'separator-' + index} />
            : (
              <MenuItem key={item.label} value={item.label} disabled={item.disabled}>
                {item.label}
                <MenuShortcut>{item.keys}</MenuShortcut>
              </MenuItem>
            ))}
        </MenuContent>
      </Menu>
    ))}
  </Menubar>
);

const NavigationView = () => (
  <NavigationMenu aria-label="产品导航" defaultValue="产品">
    <NavigationMenuList>
      {nav.map((item) => (
        <NavigationMenuItem key={item.label} value={item.label}>
          <NavigationMenuTrigger>
            {item.label}
            <ChevronDown aria-hidden="true" />
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul>
              {item.links.map((link) => (
                <li key={link.title}>
                  <NavigationMenuLink href={'#' + link.title}>
                    <span>{link.title}</span>
                    <span data-slot="hint">{link.hint}</span>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      ))}
    </NavigationMenuList>
    <NavigationMenuIndicator />
    <NavigationMenuViewport sideOffset={8} />
  </NavigationMenu>
);

createRoot(document.querySelector('main')).render(view === 'navigation' ? <NavigationView /> : <MenubarView />);
