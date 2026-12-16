import { Button } from '@ui-sdk/react/button';
import { SearchX } from 'lucide-react';

export const meta = {
  order: 3,
  label: '没有结果',
  note: '筛选后没有项目：表头和表体结构不变，表体给原因和清除筛选，用户不用回头找筛选器。',
};

export default function TableEmpty() {
  return (
    <div className="table-frame">
      <table className="table">
        <caption className="visually-hidden">项目列表，筛选「移动端」</caption>
        <thead>
          <tr>
            <th scope="col">项目</th>
            <th scope="col">状态</th>
            <th scope="col">负责人</th>
            <th scope="col" className="table-num">预算（元）</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colSpan={4}>
              <div className="empty-state">
                <span className="empty-state-icon"><SearchX aria-hidden="true" /></span>
                <p className="empty-state-title">没有符合「移动端」的项目</p>
                <p className="empty-state-description">
                  当前条件：状态「进行中」、负责人「周野」。清除筛选后可以看到全部 48 个项目。
                </p>
                <div className="empty-state-actions">
                  <Button data-size="sm" data-variant="ghost">清除筛选</Button>
                </div>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
