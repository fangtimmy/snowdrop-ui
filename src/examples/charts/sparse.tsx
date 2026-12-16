import Charts from '../../../templates/blocks/charts';

export const meta = {
  order: 4,
  label: '空与单点',
  note: '没有数据时写清原因；只有一条数据时留一根居中的柱子和一个刻度，不塌成空白。',
};

export default function ChartsSparse() {
  return (
    <div className="stack">
      <Charts
        kind="bar"
        title="新增成员"
        note="计费后台 · 本周"
        summary={{ value: '0', label: '2026-11-09 至 11-12' }}
        axis={[]}
        series={[]}
        empty={{ title: '这几天没有新成员', description: '邀请链接在 11-12 之后没有再被使用。' }}
      />
      <Charts
        kind="line"
        title="构建时长"
        note="发布面板 · 仅一次构建"
        summary={{ value: '4:12', label: '2026-11-12 10:24', change: '仅一次构建' }}
        axis={['11-12']}
        series={[{ label: '构建', values: [252] }]}
      />
    </div>
  );
}
