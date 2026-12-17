import { Button } from '@ui-sdk/react/button';
import { FolderPlus } from 'kubai-icons-react/line';
import AppShell from '../../../templates/blocks/app-shell';

export const meta = {
  order: 3,
  label: '空态',
  note: '一个项目都没有时，内容区给原因和一个新建入口，侧栏和顶栏留在原位。',
};

export default function AppShellEmpty() {
  return (
    <AppShell>
      <div className="empty-state">
        <span className="empty-state-icon"><FolderPlus trigger="auto" /></span>
        <p className="empty-state-title">还没有项目</p>
        <p className="empty-state-description">新建项目后，成员、文件和部署会出现在发布面板里。</p>
        <div className="empty-state-actions">
          <Button data-size="sm" data-variant="primary">新建项目</Button>
        </div>
      </div>
    </AppShell>
  );
}
