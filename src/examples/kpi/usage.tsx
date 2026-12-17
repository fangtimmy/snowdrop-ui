import Kpi from '../../../templates/blocks/kpi';

export const meta = {
  order: 1,
  label: '本月用量',
  note: '三个读数一行：数字最大，趋势跟着数字，存储多一条配额条。',
};

export default function KpiUsage({
  layout = 'grid', loading = false,
}: {
  layout?: 'grid' | 'list';
  loading?: boolean;
}) {
  return (
    <Kpi
      layout={layout}
      loading={loading}
      title="本月用量"
      note="2026-11-01 至今"
      stats={[
        {
          label: 'API 调用',
          value: '33.1K',
          trend: { label: '↑ 12.4%', tone: 'good' },
          note: '较上月整月',
          spark: [21, 24, 22, 27, 26, 30, 33],
        },
        {
          label: '输入 tokens',
          value: '98.2M',
          trend: { label: '↑ 8.6%', tone: 'good' },
          note: '较上月整月',
          spark: [61, 66, 64, 72, 78, 84, 98],
        },
        {
          label: '存储',
          value: '460',
          unit: 'GB',
          note: '配额 500 GB',
          quota: { value: 460, max: 500, label: '存储配额已用 460 GB，共 500 GB' },
        },
      ]}
      foot="数据每 15 分钟同步一次 · 10:09"
    />
  );
}
