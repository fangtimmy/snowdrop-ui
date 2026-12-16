import AppShell from '../../../templates/blocks/app-shell';

export const meta = {
  order: 4,
  label: '长标题',
  note: '页面名和行标题按可用宽度省略；行里的日期先让位，侧栏的图标不动。',
};

type Row = { name: string; owner: string; status: string; tone?: 'success' | 'warning'; date: string };

const rows: Row[] = [
  { name: '企业版 · 24 个席位（按月付费，2026-11-01 生效）', owner: '周野', status: '待确认', tone: 'warning', date: '11-12' },
  { name: '团队版 · 8 个席位升级为企业版（差额补收）', owner: '陈默', status: '已开票', tone: 'success', date: '11-12' },
  { name: '设计系统 · 席位从 12 调整为 14（2026-11-10 起）', owner: '林知', status: '已开票', tone: 'success', date: '11-10' },
  { name: '移动端工作台 · 年度预付续约（2026-12-01 到期）', owner: '吴桐', status: '待确认', tone: 'warning', date: '11-06' },
];

export default function AppShellLong() {
  return (
    <AppShell>
      <header className="app-shell-head">
        <div className="app-shell-heading">
          <h3 className="app-shell-title">2026 年 11 月发票与订阅对账（含团队席位变更）</h3>
          <p className="app-shell-note">计费后台 · 吴桐 于 2026-11-12 提交</p>
        </div>
      </header>
      <div className="panel">
        <ul className="app-shell-rows">
          {rows.map((row) => (
            <li className="app-shell-row" key={row.name}>
              <span className="app-shell-row-name">{row.name}</span>
              <span className="app-shell-row-owner">{row.owner}</span>
              <span className="badge" data-tone={row.tone}>{row.status}</span>
              <span className="app-shell-row-date">{row.date}</span>
            </li>
          ))}
        </ul>
      </div>
    </AppShell>
  );
}
