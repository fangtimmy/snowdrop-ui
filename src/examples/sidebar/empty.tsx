import Sidebar from '../../../templates/blocks/sidebar';

export const meta = {
  order: 3,
  label: '空态',
  note: '工作区还没有项目时，条目区给出原因和一个入口；顶部的账户和分组标题不走。',
};

export default function SidebarEmpty() {
  return <Sidebar state="empty" />;
}
