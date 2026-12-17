import Charts from '../../../templates/blocks/charts';

export const meta = {
  order: 1,
  label: '柱状',
  note: '两根柱子对比本月与上月，摘要数字在标题行，刻度贴着柱底。',
};

export default function ChartsCalls({ kind = 'bar' }: { kind?: 'bar' | 'line'; }) {
  return (
    <Charts
      kind={kind}
      title="API 调用"
      note="设计系统 · 每两天一次统计"
      summary={{ value: '33.1K', label: '2026-11-01 至今', change: '较上月 +12.4%' }}
      axis={['11-02', '11-04', '11-06', '11-08', '11-10', '11-12']}
      series={[
        { label: '本月', values: [4.2, 5.1, 6.3, 5.8, 6.9, 4.8] },
        { label: '上月', values: [3.8, 4.4, 5.2, 4.9, 5.9, 4.1] },
      ]}
    />
  );
}
