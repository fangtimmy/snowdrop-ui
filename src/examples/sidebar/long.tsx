import { CreditCard, Layers, Rocket, Users } from 'kubai-icons-react/line';
import Sidebar, { type NavGroup } from '../../../templates/blocks/sidebar';

export const meta = {
  order: 4,
  label: '长名称',
  note: '项目名和分组标题都会长：行省略，分组标题也省略，行高和图标不动。',
};

const groups: NavGroup[] = [
  {
    id: 'q4',
    label: '2026 年第四季度项目管理',
    items: [
      { id: 'design-system', label: '设计系统 · 组件、文档与发布流程', icon: Layers },
      { id: 'release-board', label: '发布面板 · 每周发布窗口与回滚记录', icon: Rocket },
      { id: 'billing', label: '计费后台 · 订阅、发票与对账', icon: CreditCard, badge: '3', tone: 'warning' },
    ],
  },
  {
    id: 'team',
    label: '团队',
    items: [{ id: 'members', label: '成员目录与权限邀请记录', icon: Users, badge: '12' }],
  },
];

export default function SidebarLong() {
  return <Sidebar groups={groups} current="billing" />;
}
