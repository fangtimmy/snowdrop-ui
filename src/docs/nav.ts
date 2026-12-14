import { lazy } from 'react';
import { Accessibility, Blocks, Droplet, Moon, Pipette, Rocket } from 'kubai-icons-react/duotone';
import { AccessibilityPage, ReferencePage, StartPage, ThemingPage } from '../pages/prose';

/** Routes, search and page footers share the sidebar's reading order. */
export const PAGES = [
  { id: 'start', path: '/', label: '快速开始', icon: Rocket, Page: StartPage },
  { id: 'accessibility', path: '/accessibility', label: '可访问性', icon: Accessibility, Page: AccessibilityPage },
  { id: 'theming', path: '/theming', label: '主题与皮肤', icon: Moon, Page: ThemingPage },
  { id: 'skins', path: '/skins', label: '皮肤工坊', icon: Pipette, Page: lazy(() => import('../pages/Skins')) },
  { id: 'components', path: '/components', label: '组件总览', icon: Blocks, Page: lazy(() => import('../App')) },
  { id: 'reference', path: '/reference', label: 'Token 参考', icon: Droplet, Page: ReferencePage },
];

export function page(id: string) {
  const found = PAGES.find((item) => item.id === id);
  if (!found) throw new Error(`unknown docs page: ${id}`);
  return found;
}

export function siblings(id: string) {
  const index = PAGES.findIndex((item) => item.id === id);
  if (index < 0) return {};
  return { previous: PAGES[index - 1], next: PAGES[index + 1] };
}
