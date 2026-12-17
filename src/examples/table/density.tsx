import { useState } from 'react';
import { Avatar, AvatarFallback } from '@ui-sdk/react/avatar';
import { Button } from '@ui-sdk/react/button';
import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox';
import { Input, InputClear, InputGroup } from '@ui-sdk/react/input';
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from '@ui-sdk/react/menu';
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control';
import { MoreHorizontal, Search, X } from 'kubai-icons-react/line';

export const meta = {
  order: 2,
  label: '密度与选择',
  note: '按项目或负责人筛选，表头只切换当前结果。改变密度、排序和筛选时保留勾选。',
};

type Project = { id: number; name: string; owner: string; status: string; tone?: string; updated: string; budget: number | null };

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
const initial = projects.map((project, id) => ({ ...project, id }));

export default function TableDensity() {
  const [density, setDensity] = useState('comfortable');
  const [rows, setRows] = useState<Project[]>(initial);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<'ascending' | 'descending' | 'none'>('none');
  const [selected, setSelected] = useState(initial.filter((row) => row.selected).map((row) => row.id));
  const [detail, setDetail] = useState<number | null>(null);
  const [removed, setRemoved] = useState<(Project & { wasSelected: boolean }) | null>(null);
  const visible = rows.filter((row) => (row.name + ' ' + row.owner).toLowerCase().includes(query.trim().toLowerCase()));
  if (sort !== 'none') {
    visible.sort((a, b) => {
      if (a.budget === null || b.budget === null) return Number(a.budget === null) - Number(b.budget === null);
      return (a.budget - b.budget) * (sort === 'ascending' ? 1 : -1);
    });
  }
  const picked = rows.filter((row) => selected.includes(row.id));
  const count = visible.filter((row) => selected.includes(row.id)).length;
  const total = visible.reduce((sum, row) => sum + (row.budget ?? 0), 0);
  const current = rows.find((row) => row.id === detail);

  function selectVisible(checked: boolean) {
    const ids = visible.map((row) => row.id);
    const rest = selected.filter((id) => !ids.includes(id));
    setSelected(checked ? [...rest, ...ids] : rest);
  }

  function act(action: string, row: Project) {
    if (action === 'open') setDetail(row.id);
    if (action === 'duplicate') {
      const copy = { ...row, id: Math.max(...rows.map((item) => item.id), removed?.id ?? -1) + 1, name: row.name + ' · 副本' };
      setRows([...rows, copy]);
      setDetail(copy.id);
    }
    if (action === 'delete') {
      setRemoved({ ...row, wasSelected: selected.includes(row.id) });
      if (row.id === detail) setDetail(null);
      setRows(rows.filter((item) => item.id !== row.id));
      setSelected(selected.filter((id) => id !== row.id));
    }
  }

  function exportRows() {
    const lines = picked.map(({ name, owner, budget }) => [name, owner, budget].join(','));
    const csv = ['项目,负责人,预算（元）', ...lines].join('\r\n');
    const link = document.createElement('a');
    link.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent('\uFEFF' + csv);
    link.download = '已选项目.csv';
    link.click();
  }

  return (
    <div className="stack">
      <div className="row">
        <InputGroup>
          <Search trigger="auto" />
          <Input aria-label="筛选项目" placeholder="项目或负责人" value={query} onValueChange={setQuery} />
          <InputClear aria-label="清空搜索"><X trigger="auto" /></InputClear>
        </InputGroup>
        <SegmentedControl value={density} onValueChange={(next) => next && setDensity(next)} aria-label="表格密度">
          <SegmentedControlIndicator />
          <SegmentedControlItem value="comfortable">舒适</SegmentedControlItem>
          <SegmentedControlItem value="compact">紧凑</SegmentedControlItem>
        </SegmentedControl>
        <Button data-variant="outline" data-size="sm" disabled={!picked.length} onClick={exportRows}>
          导出已选（{picked.length}）
        </Button>
      </div>
      {picked.length > count && (
        <span className="field-hint" role="status">已选项目中有 {picked.length - count} 项在筛选结果之外，导出时一并包含。</span>
      )}
      {removed && (
        <div className="row" role="status">
          <span className="field-hint">已移除 {removed.name}</span>
          <Button data-variant="text" onClick={() => {
            setRows([...rows, removed].sort((a, b) => a.id - b.id));
            if (removed.wasSelected) setSelected([...selected, removed.id]);
            setRemoved(null);
          }}>撤销</Button>
        </div>
      )}
      <div className="table-frame">
        <table className="table" data-density={density === 'compact' ? 'compact' : undefined} data-selection="accent" data-sticky>
          <caption className="visually-hidden">项目列表</caption>
          <thead>
            <tr>
              <th scope="col" className="table-check">
                <Checkbox aria-label="选择所有匹配项目" disabled={!visible.length}
                  checked={count === 0 ? false : count === visible.length ? true : 'indeterminate'}
                  onCheckedChange={(checked) => selectVisible(checked === true)}>
                  <CheckboxIndicator />
                </Checkbox>
              </th>
              <th scope="col">项目</th>
              <th scope="col">状态</th>
              <th scope="col">负责人</th>
              <th scope="col">更新</th>
              <th scope="col" className="table-num" aria-sort={sort}>
                <Button data-variant="text" data-size="sm" onClick={() => setSort(sort === 'ascending' ? 'descending' : 'ascending')}>
                  预算（元）{sort === 'ascending' ? '↑' : sort === 'descending' ? '↓' : ''}
                </Button>
              </th>
              <th scope="col" className="table-actions"><span className="visually-hidden">操作</span></th>
            </tr>
          </thead>
          <tbody>
            {!visible.length && (
              <tr><td colSpan={7}>
                <div className="empty-state">
                  <p className="empty-state-title">{rows.length ? '没有匹配的项目' : '没有项目'}</p>
                  {query && <Button data-size="sm" onClick={() => setQuery('')}>清除筛选</Button>}
                </div>
              </td></tr>
            )}
            {visible.map((row) => {
              const { id, name, owner, status, tone, updated, budget } = row;
              return (
                <tr key={id}>
                  <td className="table-check">
                    <input className="checkbox" type="checkbox" aria-label={`选择${name}`} checked={selected.includes(id)}
                      onChange={(e) => setSelected(e.currentTarget.checked ? [...selected, id] : selected.filter((key) => key !== id))} />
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
                    <Menu onAction={(action) => act(action, row)}>
                      <MenuTrigger data-variant="ghost" data-size="icon-sm" aria-label={`${name}的操作`}>
                        <MoreHorizontal trigger="auto" />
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
              );
            })}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={5}>共 {visible.length} 个项目</td>
              <td className="table-num">{money(total)}</td>
              <td />
            </tr>
          </tfoot>
        </table>
      </div>
      {current && (
        <div className="row" role="status">
          <span>{current.name} · {current.owner} · {money(current.budget)} 元 · {current.status}</span>
          <Button data-size="sm" data-variant="ghost" onClick={() => setDetail(null)}>收起详情</Button>
        </div>
      )}
    </div>
  );
}
