/**
 * The navigation registry: the one list of pages the docs site can show.
 *
 * It lives in one place because the sidebar, the prev/next footer and the
 * `<Route>` table all read it — three copies drift as soon as a page is added.
 *
 * The component entries are not here: they come from `src/sections/`, where every
 * component is one file. This file only lists the hand-written pages.
 */
import {
  Accessibility as AccessibilityIcon,
  Book as BookIcon,
  Blocks as BlocksIcon,
  Droplet as DropletIcon,
  Moon as MoonIcon,
  Pipette as PipetteIcon,
  Rocket as RocketIcon,
} from 'kubai-icons-react/duotone';

export type DocsIcon = typeof BookIcon;

export type DocsPage = {
  id: string;
  label: string;
  icon: DocsIcon;
  path: string;
  /** One line the palette and the page footer can show. */
  hint: string;
};

export type DocsNavGroup = { label: string; items: DocsPage[] };

/** Pages with a route of their own, in sidebar order. */
export const PAGES: DocsPage[] = [
  {
    id: 'start',
    label: '开始',
    icon: RocketIcon,
    path: '/',
    hint: '装包、导入样式表、给根元素加 data-ui',
  },
  {
    id: 'theming',
    label: '主题与皮肤',
    icon: MoonIcon,
    path: '/theming',
    hint: '皮肤文件、公开变量、深浅色',
  },
  {
    id: 'skins',
    label: '皮肤工坊',
    icon: PipetteIcon,
    path: '/skins',
    hint: '调出你自己的强调色、圆角和密度，复制 CSS',
  },
  {
    id: 'accessibility',
    label: '可访问性',
    icon: AccessibilityIcon,
    path: '/accessibility',
    hint: 'SDK 负责什么，你需要提供什么',
  },
  {
    id: 'components',
    label: '组件',
    icon: BlocksIcon,
    path: '/components',
    hint: '手册里的全部部件、状态和尺寸',
  },
  {
    id: 'reference',
    label: 'Token 参考',
    icon: DropletIcon,
    path: '/reference',
    hint: '由样式生成的变量、公开类和 data-* 清单',
  },
];

export function page(id: string): DocsPage {
  const found = PAGES.find((item) => item.id === id);
  if (!found) throw new Error(`unknown docs page: ${id}`);
  return found;
}

/** The page before and after `id` in sidebar order, for the footer links. */
export function siblings(id: string): { previous?: DocsPage; next?: DocsPage } {
  const index = PAGES.findIndex((item) => item.id === id);
  if (index < 0) return {};
  return { previous: PAGES[index - 1], next: PAGES[index + 1] };
}
