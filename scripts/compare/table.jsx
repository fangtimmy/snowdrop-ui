// Snowdrop side of the table suite: the published classes a handbook reader
// copies, in the same six rows as scripts/compare/hero/table.jsx. Row selection
// is the attribute the stylesheet documents for row-only selection. Cells are
// three columns of plain text on purpose: at the harness's 356px frame a wider
// table wraps inside a cell, which would measure the wrap rather than the row
// rhythm. The handbook examples carry the full width and the rich cells.
import { createRoot } from 'react-dom/client';
import { Button } from '@ui-sdk/react/button';
import { SearchX } from 'lucide-react';

const projects = [
  { name: '设计系统', owner: '林知', budget: '48,000', selected: true },
  { name: '发布面板', owner: '陈默', budget: '12,500' },
  { name: '手册改版', owner: '周野', budget: '96,000' },
  { name: '移动端工作台', owner: '林知', budget: '64,000' },
  { name: '计费后台', owner: '陈默', budget: '—' },
  { name: '成员目录', owner: '吴桐', budget: '8,400' },
];

const view = location.pathname.slice(1);

function Empty() {
  return (
    <div className="empty-state">
      <span className="empty-state-icon"><SearchX aria-hidden="true" /></span>
      <p className="empty-state-title">没有符合「移动端」的项目</p>
      <p className="empty-state-description">当前条件：状态「进行中」、负责人「周野」。</p>
      <div className="empty-state-actions">
        <Button data-size="sm" data-variant="ghost">清除筛选</Button>
      </div>
    </div>
  );
}

function App() {
  return (
    <div style={{ maxWidth: 760, margin: '0 auto' }}>
      <div className="table-frame">
        <table className="table">
          <caption className="visually-hidden">项目列表</caption>
          <thead>
            <tr>
              <th scope="col">项目</th>
              <th scope="col">负责人</th>
              <th scope="col" className="table-num">预算（元）</th>
            </tr>
          </thead>
          <tbody>
            {view === 'empty' ? (
              <tr>
                <td colSpan={3}><Empty /></td>
              </tr>
            ) : projects.map((project) => (
              <tr key={project.name} data-selected={project.selected ? 'true' : undefined}>
                <td>{project.name}</td>
                <td>{project.owner}</td>
                <td className="table-num">{project.budget}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

createRoot(document.querySelector('main')).render(<App />);
