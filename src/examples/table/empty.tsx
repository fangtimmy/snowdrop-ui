import { useState } from 'react';
import { Button } from '@ui-sdk/react/button';
import { SearchX } from 'kubai-icons-react/line';

export const meta = {
  order: 3,
  label: '没有结果',
  note: '筛选后没有项目：表头和表体结构不变，表体给原因和清除筛选，用户不用回头找筛选器。',
};

const projects = [
  { name: '设计系统', status: '进行中', owner: '林知', budget: '48,000' },
  { name: '移动端工作台', status: '风险', owner: '周野', budget: '96,000' },
  { name: '发布面板', status: '进行中', owner: '陈默', budget: '64,000' },
];

export default function TableEmpty() {
  const [filtered, setFiltered] = useState(true);
  const rows = filtered ? projects.filter((project) => project.status === '进行中' && project.owner === '周野') : projects;
  return (
    <div className="table-frame">
      <table className="table">
        <caption className="visually-hidden">项目列表</caption>
        <thead>
          <tr>
            <th scope="col">项目</th>
            <th scope="col">状态</th>
            <th scope="col">负责人</th>
            <th scope="col" className="table-num">预算（元）</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((project) => (
            <tr key={project.name}>
              <td>{project.name}</td><td>{project.status}</td><td>{project.owner}</td>
              <td className="table-num">{project.budget}</td>
            </tr>
          ))}
          {!rows.length && <tr>
            <td colSpan={4}>
              <div className="empty-state">
                <span className="empty-state-icon"><SearchX trigger="auto" /></span>
                <p className="empty-state-title">没有符合条件的项目</p>
                <p className="empty-state-description">
                  当前条件：状态「进行中」、负责人「周野」。清除筛选后可以看到全部 {projects.length} 个项目。
                </p>
                <div className="empty-state-actions">
                  <Button data-size="sm" data-variant="ghost" onClick={() => setFiltered(false)}>清除筛选</Button>
                </div>
              </div>
            </td>
          </tr>}
        </tbody>
      </table>
    </div>
  );
}
