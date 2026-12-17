import Sidebar from '../../../templates/blocks/sidebar';

export const meta = {
  order: 1,
  label: '工作区',
  note: '分组标题只在需要区分工作区和团队时出现；当前页用中性底色，计数挂在行尾。',
};

export default function SidebarWorkspace({
  collapsed = false, state = 'ready',
}: {
  collapsed?: boolean;
  state?: 'ready' | 'empty';
}) {
  return <Sidebar collapsed={collapsed} state={state} />;
}
