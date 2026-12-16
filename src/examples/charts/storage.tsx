import Charts from '../../../templates/blocks/charts';

export const meta = {
  order: 3,
  label: '环形',
  note: '三段构成加一圈：占比在圆心，图例带百分比，颜色只从一个强调色取三档。',
};

export default function ChartsStorage() {
  return (
    <Charts
      kind="donut"
      title="存储构成"
      note="计费后台 · 500 GB 配额"
      summary={{ value: '460 GB', label: '已用 92%', change: '本月 +18 GB' }}
      segments={[
        { label: '图片与原型', value: 211 },
        { label: '文档', value: 147 },
        { label: '归档与备份', value: 102 },
      ]}
    />
  );
}
