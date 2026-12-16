import Sidebar from '../../../templates/blocks/sidebar';

export const meta = {
  order: 2,
  label: '收起',
  note: '收起后只剩图标，宽度从 208 收到 56；名字留在 title 里，内容区多出 152px。',
};

export default function SidebarCollapsed() {
  return <Sidebar collapsed />;
}
