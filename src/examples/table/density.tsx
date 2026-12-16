import { useState } from 'react';
import { Avatar, AvatarFallback } from '@ui-sdk/react/avatar';
import { Button } from '@ui-sdk/react/button';
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from '@ui-sdk/react/menu';
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control';
import { Ellipsis } from 'lucide-react';

export const meta = {
  order: 2,
  label: '密度与选择',
  note: '紧凑密度减少行内留白；选中行默认中性灰，这里取主题色（表格级 data-selection）；行尾菜单是唯一放破坏性操作的地方。',
};

const projects = [
  { name: '设计系统', owner: '林知', status: '进行中', tone: undefined, updated: '今天 10:24', budget: 48000, selected: true },
  { name: '手册改版', owner: '陈默', status: '已完成', tone: 'success', updated: '昨天 16:02', budget: 12500, selected: false },
  { name: '移动端工作台', owner: '周野', status: '风险', tone: 'warning', updated: '11月19日', budget: 96000, selected: false },
  { name: '计费后台', owner: '林知', status: '进行中', tone: undefined, updated: '11月18日', budget: 64000, selected: true },
  { name: '成员目录', owner: '陈默', status: '草稿', tone: undefined, updated: '11月16日', budget: null, selected: false },
  { name: '审计日志', owner: '周野', status: '已完成', tone: 'success', updated: '11月12日', budget: 8400, selected: false },
  { name: '通知中心', owner: '林知', status: '已暂停', tone: 'danger', updated: '11月08日', budget: 21000, selected: false },
] as const;

const money = (value: number | null) => value === null ? '—' : value.toLocaleString('en-US');
const total = projects.reduce((sum, { budget }) => sum + (budget ?? 0), 0);

export default function TableDensity() {
  const [density, setDensity] = useState('comfortable');

  return (
    <div className="stack">
      <div className="spread">
        <span className="field-hint">两行已选，选中色取主题色；合计落在表尾。</span>
        <div className="row">
          <Button data-variant="outline" data-size="sm">导出</Button>
          <SegmentedControl
            value={density}
            onValueChange={(next) => next && setDensity(next)}
            aria-label="表格密度"
          >
            <SegmentedControlIndicator />
            <SegmentedControlItem value="comfortable">舒适</SegmentedControlItem>
            <SegmentedControlItem value="compact">紧凑</SegmentedControlItem>
          </SegmentedControl>
        </div>
      </div>
      <div className="table-frame">
        <table className="table" data-density={density === 'compact' ? 'compact' : undefined} data-selection="accent" data-sticky>
          <caption className="visually-hidden">项目列表</caption>
          <thead>
            <tr>
              <th scope="col" className="table-check"><span className="visually-hidden">选择</span></th>
              <th scope="col">项目</th>
              <th scope="col">状态</th>
              <th scope="col">负责人</th>
              <th scope="col">更新</th>
              <th scope="col" className="table-num">预算（元）</th>
              <th scope="col" className="table-actions"><span className="visually-hidden">操作</span></th>
            </tr>
          </thead>
          <tbody>
            {projects.map(({ name, owner, status, tone, updated, budget, selected }) => (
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
                <td>{updated}</td>
                <td className="table-num">{money(budget)}</td>
                <td className="table-actions">
                  <Menu>
                    <MenuTrigger data-variant="ghost" data-size="icon-sm" aria-label={`${name}的操作`}>
                      <Ellipsis aria-hidden="true" />
                    </MenuTrigger>
                    <MenuContent side="bottom" align="end">
                      <MenuItem value="open">打开</MenuItem>
                      <MenuItem value="duplicate">创建副本</MenuItem>
                      <MenuSeparator />
                      <MenuItem value="delete" destructive>删除</MenuItem>
                    </MenuContent>
                  </Menu>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={5}>共 {projects.length} 个项目</td>
              <td className="table-num">{money(total)}</td>
              <td />
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
