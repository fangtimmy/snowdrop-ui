import { useState, type ReactNode } from 'react';
import { Button } from '@ui-sdk/react/button';
import { ArrowUpDown, Columns, Download, Filter } from 'kubai-icons-react/line';
import { Empty, Modal, SearchBox, useSaved } from './workspace';

export function download(name: string, content: string) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([content], { type: 'text/plain;charset=utf-8' }));
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

export type RecordRow = { id: string; cells: string[] };

export function Grid({ name, headers, rows, edit, bulk }: {
  name: string; headers: string[]; rows: RecordRow[]; edit: (id: string) => void;
  bulk?: (ids: string[], clear: () => void) => ReactNode;
}) {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState(0);
  const [page, setPage] = useState(0);
  const [filters, setFilters] = useState<Record<number, string>>({});
  const [panel, setPanel] = useState('');
  const [hidden, setHidden] = useSaved<number[]>('hidden:' + name, []);
  const [saved, save] = useSaved<Record<number, string>>('filters:' + name, {});
  const [selected, select] = useState<string[]>([]);
  const filtered = rows.filter(({ cells }) => cells.join(' ').toLowerCase().includes(query.trim().toLowerCase()) &&
    cells.every((cell, index) => !filters[index] || cell === filters[index]));
  const index = Math.abs(sort) - 1;
  if (sort) filtered.sort((left, right) => Math.sign(sort) * left.cells[index]!.localeCompare(right.cells[index]!, 'zh', { numeric: true }));
  const current = Math.min(page, Math.max(0, Math.ceil(filtered.length / 8) - 1));
  const visible = filtered.slice(current * 8, current * 8 + 8);
  const chosen = filtered.filter(row => selected.includes(row.id));
  const all = visible.length > 0 && visible.every(row => selected.includes(row.id));
  const active = headers.map((_, position) => position).filter(position => !hidden.includes(position));
  const close = () => setPanel('');
  const clear = () => select([]);
  function filter(next: Record<number, string>) { setFilters(next); setPage(0); clear(); }
  function exportRows() {
    const data = [headers, ...(chosen.length ? chosen : filtered).map(row => row.cells)];
    download(name + '.csv', '\ufeff' + data.map(cells => active.map(position => {
      const value = cells[position]!.replaceAll('"', '""');
      return '"' + (/^\s*[=+@-]/.test(value) ? "'" : '') + value + '"';
    }).join(',')).join('\r\n'));
  }
  return <>
    <div className="atlas-tools">
      <Button data-size="sm" onClick={() => setPanel('筛选')}><Filter trigger="auto" />筛选</Button>
      <Button data-size="sm" onClick={() => setPanel('显示列')}><Columns trigger="auto" />显示列</Button>
      <Button data-size="sm" disabled={!filtered.length} onClick={exportRows}><Download trigger="auto" />导出{chosen.length || ''}</Button>
      {Object.keys(saved).length > 0 && <Button data-size="sm" onClick={() => filter(saved)}>已存视图</Button>}
      <SearchBox value={query} change={value => { setQuery(value); setPage(0); clear(); }} label={'搜索' + name} />
    </div>
    {Object.entries(filters).some(([, value]) => value) && <div className="row">
      {Object.entries(filters).map(([key, value]) => value && <Button key={key} data-size="sm" onClick={() => filter({ ...filters, [key]: '' })}>{headers[Number(key)]} · {value} ×</Button>)}
      <Button data-variant="text" onClick={() => filter({})}>清除全部</Button>
    </div>}
    {chosen.length > 0 && <div className="atlas-card row">已选 {chosen.length} 项 {bulk?.(chosen.map(row => row.id), clear)}<Button data-size="sm" onClick={clear}>取消选择</Button></div>}
    {visible.length ? <div className="table-frame"><table className="table" aria-label={name}>
      <thead><tr><th className="table-check"><input className="checkbox" aria-label="选择本页" type="checkbox" checked={all} onChange={() => {
        const rest = selected.filter(id => !visible.some(row => row.id === id));
        select(all ? rest : [...rest, ...visible.map(row => row.id)]);
      }} /></th>{active.map(position => <th key={position} aria-sort={position !== index ? 'none' : sort > 0 ? 'ascending' : 'descending'}>
        <Button data-variant="ghost" data-size="sm" onClick={() => { setSort(position === index ? -sort : position + 1); setPage(0); }}>
          {headers[position]}<ArrowUpDown trigger="auto" />
        </Button></th>)}</tr></thead>
      <tbody>{visible.map(({ id, cells }) => <tr key={id}>
        <td className="table-check"><input className="checkbox" aria-label={'选择' + cells[0]} type="checkbox" checked={selected.includes(id)}
          onChange={event => select(event.target.checked ? [...selected, id] : selected.filter(item => item !== id))} /></td>
        {active.map(position => <td key={position}>{position === 0 ? <Button data-variant="text" onClick={() => edit(id)}>{cells[0]}</Button> : cells[position]}</td>)}
      </tr>)}</tbody>
    </table></div> : <Empty>没有匹配的记录。<Button onClick={() => { setQuery(''); filter({}); }}>清除筛选</Button></Empty>}
    <div className="spread atlas-muted">共 {filtered.length} 项<div className="row">
      <Button data-size="sm" disabled={!current} onClick={() => setPage(current - 1)}>上一页</Button>{current + 1}
      <Button data-size="sm" disabled={(current + 1) * 8 >= filtered.length} onClick={() => setPage(current + 1)}>下一页</Button>
    </div></div>
    {panel && <Modal title={panel} close={close}>
      {headers.map((header, position) => position > 0 && (panel === '显示列' ? <label key={header} className="row">
        <input type="checkbox" className="checkbox" checked={!hidden.includes(position)} onChange={event => setHidden(event.target.checked ? hidden.filter(item => item !== position) : [...hidden, position])} />{header}
      </label> : <label key={header} className="field">{header}<select className="input" value={filters[position] ?? ''} onChange={event => filter({ ...filters, [position]: event.target.value })}>
        <option value="">全部</option>{[...new Set(rows.map(row => row.cells[position]))].filter(Boolean).map(cell => <option key={cell}>{cell}</option>)}
      </select></label>))}
      {panel === '筛选' && <Button onClick={() => { save(filters); close(); }}>保存当前视图</Button>}
      <Button data-variant="primary" onClick={close}>完成</Button>
    </Modal>}
  </>;
}
