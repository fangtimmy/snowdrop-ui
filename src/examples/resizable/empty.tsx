import { Button } from '@ui-sdk/react/button';
import { Resizable, ResizableHandle, ResizablePanel } from '@ui-sdk/react/resizable';
import { FilePlus2, FolderOpen } from 'lucide-react';

export const meta = {
  order: 2,
  label: '空工作区',
  note: '导航停在自己的最小宽度 140px 不再变窄，工作区还没有打开文件：空态给原因，也给下一步。',
};

const projects = ['设计系统', '手册改版', '移动端工作台', '审计日志'];

export default function ResizableEmptyWorkspace() {
  return (
    <Resizable className="panel">
      <ResizablePanel defaultSize="140px" minSize="140px" maxSize="260px">
        <div className="panel-body">
          <div className="stack">
            <span className="field-label">项目</span>
            {projects.map((project) => <span key={project}>{project}</span>)}
          </div>
        </div>
      </ResizablePanel>
      <ResizableHandle aria-label="调整项目列表宽度" />
      <ResizablePanel minSize={40}>
        <div className="empty-state">
          <span className="empty-state-icon"><FolderOpen aria-hidden="true" /></span>
          <p className="empty-state-title">还没有打开的文件</p>
          <p className="empty-state-description">从左侧项目里选一个文件，或新建一份空白页。</p>
          <div className="empty-state-actions">
            <Button data-size="sm" data-variant="primary">
              <FilePlus2 aria-hidden="true" />
              新建文件
            </Button>
          </div>
        </div>
      </ResizablePanel>
    </Resizable>
  );
}
