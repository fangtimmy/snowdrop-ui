import { Button } from '@ui-sdk/react/button';
import { LayoutGrid, Plus } from 'kubai-icons-react/line';

export const meta = {
  order: 1,
  label: '没有项目',
  note: '空态给原因、给下一步：一个主按钮新建，一个弱按钮先看看示例。',
};

export default function EmptyProjects({
  showIcon = true, description = true, actions = true,
}: {
  showIcon?: boolean;
  description?: boolean;
  actions?: boolean;
}) {
  return (
    <div className="empty-state">
      {showIcon && <span className="empty-state-icon"><LayoutGrid trigger="auto" /></span>}
      <p className="empty-state-title">还没有项目</p>
      {description && <p className="empty-state-description">新建项目后，成员、文件和部署会出现在这里。</p>}
      {actions && (
        <div className="empty-state-actions">
          <Button data-size="sm" data-variant="primary"><Plus trigger="auto" />新建项目</Button>
          <Button data-size="sm" data-variant="ghost">查看示例</Button>
        </div>
      )}
    </div>
  );
}
