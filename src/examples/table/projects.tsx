import { Avatar, AvatarFallback } from '@ui-sdk/react/avatar';

export const meta = {
  order: 1,
  label: '项目列表',
  note: '六行真实数据：勾选一行即选中整行，负责人带头像，金额右对齐。',
};

const projects = [
  { name: '设计系统', owner: '林知', status: '进行中', tone: undefined, budget: 48000, selected: true },
  { name: '手册改版', owner: '陈默', status: '已完成', tone: 'success', budget: 12500, selected: false },
  { name: '移动端工作台', owner: '周野', status: '风险', tone: 'warning', budget: 96000, selected: false },
  { name: '计费后台', owner: '林知', status: '进行中', tone: undefined, budget: 64000, selected: true },
  { name: '成员目录', owner: '陈默', status: '草稿', tone: undefined, budget: null, selected: false },
  { name: '审计日志', owner: '周野', status: '已完成', tone: 'success', budget: 8400, selected: false },
] as const;

const money = (value: number | null) => value === null ? '—' : value.toLocaleString('en-US');

export default function TableProjects({ compact = false, accent = false }: { compact?: boolean; accent?: boolean }) {
  return (
    <div className="table-frame">
      <table className="table" data-sticky
        data-density={compact ? 'compact' : undefined}
        data-selection={accent ? 'accent' : undefined}
      >
        <caption className="visually-hidden">项目列表</caption>
        <thead>
          <tr>
            <th scope="col" className="table-check"><span className="visually-hidden">选择</span></th>
            <th scope="col">项目</th>
            <th scope="col">状态</th>
            <th scope="col">负责人</th>
            <th scope="col" className="table-num">预算（元）</th>
          </tr>
        </thead>
        <tbody>
          {projects.map(({ name, owner, status, tone, budget, selected }) => (
            <tr key={name}>
              <td className="table-check">
                <input className="checkbox" type="checkbox" aria-label={`选择${name}`} defaultChecked={selected} />
              </td>
              <td>{name}</td>
              <td><span className="badge" data-tone={tone}>{status}</span></td>
              <td>
                <span className="row">
                  <Avatar data-size="xs"><AvatarFallback>{owner.slice(0, 1)}</AvatarFallback></Avatar>
                  {owner}
                </span>
              </td>
              <td className="table-num">{money(budget)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
