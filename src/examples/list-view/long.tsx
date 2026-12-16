import ListView from '../../../templates/blocks/list-view';

export const meta = {
  order: 3,
  label: '长文案',
  note: '名字和说明都超长时截断成一行，徽标与时间不被挤走；没有状态和时间的行也站得直。',
};

export default function ListViewLong() {
  return (
    <ListView
      title="进行中的工作"
      note="设计系统 · 跨团队"
      rows={[
        {
          id: 'migration',
          name: '把设计系统的颜色变量从 oklch 迁到语义令牌（第二批，含深色模式覆盖）',
          detail: '陈默 · 需要评审 14 个文件与 3 个皮肤，迁移后先跑一遍对比截图',
          meta: '11-12 09:41',
          initials: '迁',
          open: true,
          status: { label: '风险', tone: 'danger' },
        },
        {
          id: 'tokens',
          name: '令牌命名收口',
          detail: '林知 · 等待品牌组确认',
          meta: '11-11 17:30',
          initials: '令',
          open: true,
        },
      ]}
    />
  );
}
