import Charts from '../../../templates/blocks/charts';

export const meta = {
  order: 2,
  label: '折线',
  note: '两条线看趋势差；点标在每一处读数上，所以只有两个点也读得出来。',
};

export default function ChartsLatency() {
  return (
    <Charts
      kind="line"
      title="平均响应"
      note="发布面板 · 最近 12 小时"
      summary={{ value: '184', label: '毫秒 · p50', change: '较昨日 ↓ 6.2%' }}
      axis={['10:00', '12:00', '14:00', '16:00', '18:00', '20:00']}
      series={[
        { label: '生产', values: [186, 192, 178, 205, 184, 190] },
        { label: '预发', values: [204, 210, 198, 221, 206, 199] },
      ]}
    />
  );
}
