import { useState } from 'react';
import { Button } from '@ui-sdk/react/button';
import { Resizable, ResizableHandle, ResizablePanel, createResizableController } from '@ui-sdk/react/resizable';

export const meta = {
  order: 1,
  label: '可折叠侧栏',
  note: '拖分隔线改宽度，拖过 27% 自己收起；聚焦分隔线后方向键微调、Enter 收起或恢复、拖动中 Escape 取消。',
};

const projects = ['设计系统', '手册改版', '计费后台', '通知中心'];

export default function ResizableSidebar({
  step = 1, collapsible = true, disabled = false,
}: {
  step?: 1 | 5 | 10;
  collapsible?: boolean;
  disabled?: boolean;
}) {
  const [controller] = useState(createResizableController);
  const [open, setOpen] = useState(true);

  return (
    <Resizable
      className="panel"
      controller={controller}
      step={step}
      disabled={disabled}
      onLayoutChange={(layout) => setOpen(layout[0] !== 0)}
    >
      <ResizablePanel
        id="demo-navigation"
        className="resizable-sidebar"
        defaultSize={35}
        minSize={27}
        maxSize={65}
        collapsible={collapsible}
      >
        <div className="resizable-sidebar-content panel-body">
          <div className="stack">
            <span className="field-label">导航</span>
            {projects.map((project) => <span key={project}>{project}</span>)}
            <span className="field-hint">最近打开的项目</span>
          </div>
        </div>
      </ResizablePanel>
      <ResizableHandle aria-label="调整示例导航宽度" />
      <ResizablePanel className="panel-body" minSize={35}>
        <div className="stack">
          <div className="row">
            <Button
              data-variant="ghost"
              data-size="sm"
              disabled={disabled || !collapsible}
              aria-controls="demo-navigation"
              aria-expanded={open}
              onClick={() => open ? controller.collapse('demo-navigation') : controller.expand('demo-navigation')}
            >
              {open ? '收起导航' : '打开导航'}
            </Button>
          </div>
          <span className="field-hint">工作区占用剩余空间，拖动分隔线调整导航宽度；拖过 27% 会收起。</span>
        </div>
      </ResizablePanel>
    </Resizable>
  );
}
