import { Accessibility, Blocks, Droplet, Layers, Moon, Pipette, Rocket } from 'kubai-icons-react/duotone';

/** Markdown and the static build use the same catalog without loading page modules. */
export const PAGES = [
  { id: 'start', path: '/', group: '开始', label: '快速开始', icon: Rocket, source: 'getting-started.md' },
  { id: 'architecture', path: '/architecture', group: '开始', label: '视觉原语', icon: Layers, source: 'architecture.md' },
  { id: 'accessibility', path: '/accessibility', group: '开始', label: '可访问性', icon: Accessibility, source: 'accessibility.md' },
  { id: 'theming', path: '/theming', group: '主题', label: '主题与皮肤', icon: Moon, source: 'theming.md' },
  { id: 'skins', path: '/skins', group: '主题', label: '皮肤工坊', icon: Pipette },
  { id: 'components', path: '/components', group: '组件', label: '组件总览', icon: Blocks },
  { id: 'templates', path: '/templates', group: '模板', label: '模板总览', icon: Layers },
  { id: 'reference', path: '/reference', group: '参考', label: 'Token 参考', icon: Droplet, source: 'reference.md' },
] as const;

export function sectionPath(id: string, block: boolean) {
  return (block ? '/templates/blocks/' : '/components/') + id;
}

export function appPath(id: string) {
  return '/templates/apps/' + id;
}

export function siblings(id: string) {
  const index = PAGES.findIndex((item) => item.id === id);
  if (index < 0) return {};
  return { previous: PAGES[index - 1], next: PAGES[index + 1] };
}
