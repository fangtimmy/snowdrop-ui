import ListView from '../../../templates/blocks/list-view';

export const meta = {
  order: 1,
  label: '成员',
  note: '搜索、角色筛选与排序在顶上，列头一行标出角色、最近活跃和状态；停用的成员留在目录里但没有勾选框。',
};

export default function ListViewMembers({ pageSize = 4 }: { pageSize?: 4 | 2 | 6; }) {
  return <ListView pageSize={pageSize} />;
}
