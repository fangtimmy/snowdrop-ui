import AppShell from '../../../templates/blocks/app-shell';

export const meta = {
  order: 1,
  label: '内嵌侧栏',
  note: '侧栏和内容在同一个平面上，只隔一条线；顶栏横跨整行，内容区自己滚动。',
};

export default function AppShellInset({
  sidebarVariant = 'inset', scrollMode = 'content',
}: {
  sidebarVariant?: 'inset' | 'floating';
  scrollMode?: 'content' | 'page';
}) {
  return <AppShell sidebarVariant={sidebarVariant} scrollMode={scrollMode} />;
}
