import Kpi from '../../../templates/blocks/kpi';

export const meta = {
  order: 3,
  label: '逐行',
  note: '一行一个读数，名称可以长；超出上限的指标不再画条，只把差额说清楚。',
};

export default function KpiList() {
  return (
    <Kpi
      title="配额与限额"
      note="按项目统计，2026-11"
      layout="list"
      stats={[
        {
          label: '设计系统 · 每月 API 调用上限',
          value: '33.1K',
          unit: '/ 40K',
          note: '25 日重置',
          quota: { value: 83, max: 100, label: '设计系统 API 调用配额已用 83%' },
        },
        {
          label: '计费后台 · 存储',
          value: '460',
          unit: '/ 500 GB',
          note: '剩余 40 GB',
          quota: { value: 92, max: 100, label: '计费后台存储配额已用 92%' },
        },
        {
          label: '发布面板 · 每月构建设置分钟数',
          value: '1,280',
          unit: '分钟',
          trend: { label: '↑ 已超出 280', tone: 'bad' },
          note: '超出部分按每 100 分钟 6 元计费',
        },
      ]}
    />
  );
}
