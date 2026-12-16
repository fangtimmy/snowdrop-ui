import ListView from '../../../templates/blocks/list-view';

export const meta = {
  order: 3,
  label: '长文案',
  note: '长姓名和长邮箱都截断成一行，勾选框、角色和状态不被挤走；已离职的吴桐按停用显示。',
};

export default function ListViewLong() {
  return (
    <ListView
      note="工作区 · 设计系统 · 外协与离职成员"
      defaultSelected={['chen']}
      members={[
        {
          id: 'chen',
          name: '陈默（外协，合同到 2026-12-31，只做发布面板的图标替换）',
          email: 'chen.mo.design-system-review@designsystem.cn',
          role: '管理员',
          active: '今天 09:41',
          initials: '陈',
        },
        {
          id: 'zhou',
          name: '周野',
          email: 'zhou.ye.mobile-workbench-2026@designsystem.cn',
          role: '编辑者',
          active: '昨天 18:20',
          initials: '周',
        },
        {
          id: 'wu',
          name: '吴桐',
          email: 'wu.tong@designsystem.cn',
          role: '只读',
          active: '2026-10-28',
          initials: '吴',
          suspended: true,
        },
      ]}
    />
  );
}
