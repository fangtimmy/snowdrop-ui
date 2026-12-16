import { Avatar, AvatarFallback } from '@ui-sdk/react/avatar';
import { Button } from '@ui-sdk/react/button';

export const meta = {
  order: 4,
  label: '宽表溢出',
  note: '列多、名字长时表框内部横向滚动，页面不横向滚动；表头保持在表框顶部。',
};

const projects = [
  { name: '移动端工作台 · 二期埋点与离线缓存', stage: '开发', owner: '周野', status: '进行中', budget: 96000, spent: 61400, cost: '客户端', updated: '2026-11-12' },
  { name: '设计系统 · 表格与分页的密度阶梯', stage: '设计', owner: '林知', status: '进行中', budget: 48000, spent: 31200, cost: '设计系统', updated: '2026-11-11' },
  { name: '发布面板 · 灰度发布与回滚演练', stage: '验收', owner: '陈默', status: '已完成', budget: 12500, spent: 12500, cost: '基础设施', updated: '2026-11-08' },
  { name: '计费后台 · 对账导出', stage: '开发', owner: '林知', status: '风险', budget: 64000, spent: 58900, cost: '计费', updated: '2026-11-05' },
  { name: '成员目录 · 组织架构同步', stage: '暂停', owner: '吴桐', status: '已暂停', budget: 8400, spent: 2100, cost: '基础设施', updated: '2026-10-30' },
] as const;

const money = (value: number) => value.toLocaleString('en-US');
const toneOf = (status: string) => status === '风险' ? 'danger' : status === '已完成' ? 'success' : undefined;

export default function TableWide() {
  return (
    <div className="stack">
      <div className="spread">
        <span className="field-hint">十列放不进一屏：滚动发生在表框里，页面本身不动。</span>
        <Button data-variant="outline" data-size="sm">导出 CSV</Button>
      </div>
      <div className="table-frame">
        <table className="table" data-sticky>
          <caption className="visually-hidden">项目预算与支出</caption>
          <thead>
            <tr>
              <th scope="col">项目</th>
              <th scope="col">阶段</th>
              <th scope="col">状态</th>
              <th scope="col">负责人</th>
              <th scope="col" className="table-num">预算（元）</th>
              <th scope="col" className="table-num">已用（元）</th>
              <th scope="col" className="table-num">剩余（元）</th>
              <th scope="col">成本中心</th>
              <th scope="col">更新</th>
              <th scope="col" className="table-actions"><span className="visually-hidden">操作</span></th>
            </tr>
          </thead>
          <tbody>
            {projects.map(({ name, stage, owner, status, budget, spent, cost, updated }) => (
              <tr key={name}>
                <td>{name}</td>
                <td>{stage}</td>
                <td><span className="badge" data-tone={toneOf(status)}>{status}</span></td>
                <td>
                  <span className="row">
                    <Avatar data-size="xs"><AvatarFallback>{owner.slice(0, 1)}</AvatarFallback></Avatar>
                    {owner}
                  </span>
                </td>
                <td className="table-num">{money(budget)}</td>
                <td className="table-num">{money(spent)}</td>
                <td className="table-num">{money(budget - spent)}</td>
                <td>{cost}</td>
                <td>{updated}</td>
                <td className="table-actions">
                  <Button data-variant="ghost" data-size="sm">明细</Button>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={4}>共 {projects.length} 个项目</td>
              <td className="table-num">{money(projects.reduce((sum, p) => sum + p.budget, 0))}</td>
              <td className="table-num">{money(projects.reduce((sum, p) => sum + p.spent, 0))}</td>
              <td className="table-num">{money(projects.reduce((sum, p) => sum + p.budget - p.spent, 0))}</td>
              <td colSpan={3} />
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
