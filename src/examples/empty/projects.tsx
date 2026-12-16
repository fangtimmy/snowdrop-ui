import { Button } from '@ui-sdk/react/button';
import { LayoutGrid, Plus } from 'lucide-react';

export const meta = {
  order: 1,
  label: '没有项目',
  note: '空态给原因、给下一步：一个主按钮新建，一个弱按钮先看看示例。',
};

export default function EmptyProjects() {
  return (
    <div className="empty-state">
      <span className="empty-state-icon"><LayoutGrid aria-hidden="true" /></span>
      <p className="empty-state-title">还没有项目</p>
      <p className="empty-state-description">新建项目后，成员、文件和部署会出现在这里。</p>
      <div className="empty-state-actions">
        <Button data-size="sm" data-variant="primary"><Plus aria-hidden="true" />新建项目</Button>
        <Button data-size="sm" data-variant="ghost">查看示例</Button>
      </div>
    </div>
  );
}
