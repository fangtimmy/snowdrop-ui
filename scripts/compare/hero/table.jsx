// HeroUI 3.2.9 reference for the table suite. Same copy, same six projects, same
// viewport as scripts/compare/table.jsx; the selected row is React Aria's own
// selection state, because that is where HeroUI paints the row highlight. Cells
// are three columns of plain text: at the harness's 356px frame the reference's
// own four-column table wraps inside every cell, which would measure the wrap
// rather than the row rhythm. The handbook examples carry the full width.
import { createRoot } from 'react-dom/client';
import { Table } from '@heroui/react';

const projects = [
  { name: '设计系统', owner: '林知', budget: '48,000' },
  { name: '发布面板', owner: '陈默', budget: '12,500' },
  { name: '手册改版', owner: '周野', budget: '96,000' },
  { name: '移动端工作台', owner: '林知', budget: '64,000' },
  { name: '计费后台', owner: '陈默', budget: '—' },
  { name: '成员目录', owner: '吴桐', budget: '8,400' },
];

const view = location.pathname.slice(1);

function Empty() {
  return (
    <div className="tbl-empty">
      <p>没有符合「移动端」的项目</p>
      <p>当前条件：状态「进行中」、负责人「周野」。</p>
      <a href="#全部">清除筛选</a>
    </div>
  );
}

function App() {
  return (
    <div style={{ maxWidth: 760, margin: '0 auto' }}>
      <Table>
        <Table.ScrollContainer>
          <Table.Content aria-label="项目列表" selectionMode="multiple" selectedKeys={['设计系统']}>
            <Table.Header>
              <Table.Column isRowHeader>项目</Table.Column>
              <Table.Column>负责人</Table.Column>
              <Table.Column>预算（元）</Table.Column>
            </Table.Header>
            <Table.Body renderEmptyState={() => <Empty />}>
              {view === 'empty' ? [] : projects.map((project) => (
                <Table.Row key={project.name} id={project.name}>
                  <Table.Cell>{project.name}</Table.Cell>
                  <Table.Cell>{project.owner}</Table.Cell>
                  <Table.Cell>{project.budget}</Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>
    </div>
  );
}

createRoot(document.querySelector('main')).render(<App />);
