import Kpi from '../../../templates/blocks/kpi';

export const meta = {
  order: 2,
  label: '等待',
  note: '面板和标题先到，读数用等高占位，数字落下时页面不跳。',
};

export default function KpiLoading() {
  return <Kpi title="本月用量" note="2026-11-01 至 2026-11-12" stats={[]} loading />;
}
