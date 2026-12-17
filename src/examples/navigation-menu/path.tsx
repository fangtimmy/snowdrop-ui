import { ChevronRight } from 'kubai-icons-react/line';

export const meta = {
  order: 4,
  label: '面包屑',
  note: '上级路径用链接，当前页标记 aria-current；长标题自然换行，分隔符不参与朗读。',
};

export default function ProjectPath() {
  return (
    <nav className="breadcrumbs" aria-label="当前位置">
      <a href="../components">组件总览</a>
      <ChevronRight trigger="auto" />
      <a href="./navigation-menu">导航菜单</a>
      <ChevronRight trigger="auto" />
      <span aria-current="page">页面路径 · 支持长标题自动换行</span>
    </nav>
  );
}
