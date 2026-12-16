import ListView from '../../../templates/blocks/list-view';

export const meta = {
  order: 1,
  label: '项目',
  note: '工具条在顶上，行可选；选中的行是底色，底部报数与选中项。',
};

export default function ListViewProjects() {
  return (
    <ListView
      title="项目"
      note="工作区 · 3 个进行中"
      defaultSelected="release"
      rows={[
        { id: 'release', name: '发布面板', detail: '组件与文档 · 林知', meta: '今天 10:24', initials: '发', open: true, status: { label: '进行中' } },
        { id: 'system', name: '设计系统', detail: '颜色与尺度 · 陈默', meta: '今天 09:02', initials: '设', open: true, status: { label: '待评审', tone: 'warning' } },
        { id: 'billing', name: '计费后台', detail: '订阅与发票 · 周野', meta: '昨天 16:02', initials: '计', status: { label: '已完成', tone: 'success' } },
      ]}
    />
  );
}
