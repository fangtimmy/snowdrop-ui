import ListView from '../../../templates/blocks/list-view';

export const meta = {
  order: 4,
  label: '角色筛选',
  note: '把角色收到「只读」：目录只剩两位，吴桐已停用，行还留着但勾选框不响应。',
};

export default function ListViewProjects() {
  return <ListView initialRole="只读" />;
}
