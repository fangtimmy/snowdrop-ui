import { useRef, useState } from 'react';
import { Button } from '@ui-sdk/react/button';
import { Resizable, ResizableHandle, ResizablePanel, createResizableController } from '@ui-sdk/react/resizable';
import { createResizableSidebarMotion } from '../../motion/resizable-sidebar.js';
import { Demo, Snippet } from './parts';

export const meta = {
  id: 'resizable',
  group: '结构',
  order: 30,
  title: '可拖拽分栏',
  note: '拖分隔线调整导航宽度，拖过阈值收起。聚焦分隔线后可用方向键调整，Enter 收起或恢复，拖动时 Escape 取消。',
};

function ResizableExample() {
  const panel = useRef<HTMLDivElement>(null);
  const [controller] = useState(createResizableController);
  // The closure captures the ref; it is called by the motion library on later
  // frames, never during render. Same pattern as src/docs/useDock.ts.
  // oxlint-disable-next-line react/refs
  const [motion] = useState(() => createResizableSidebarMotion(() => panel.current));
  const [open, setOpen] = useState(true);
  return (
    <Resizable className="resizable-demo" controller={controller} onLayoutChange={(layout, details) => {
      motion(layout, details);
      setOpen(layout[0] !== 0);
    }}>
      <ResizablePanel id="demo-navigation" ref={panel} className="resizable-sidebar" defaultSize={35} minSize={27} maxSize={65} collapsible>
        <div className="resizable-sidebar-content resizable-demo-pane">
          <strong>导航</strong>
          <div>项目与常用操作</div>
          <div className="field-hint">最近打开的项目</div>
        </div>
      </ResizablePanel>
      <ResizableHandle aria-label="调整示例导航宽度" />
      <ResizablePanel className="resizable-demo-pane" minSize={35}>
        <Button data-variant="ghost" data-size="sm" aria-controls="demo-navigation" aria-expanded={open}
          onClick={() => open ? controller.collapse('demo-navigation') : controller.expand('demo-navigation')}>
          {open ? '收起导航' : '打开导航'}
        </Button>
        <div className="field-hint">工作区占用剩余空间。</div>
      </ResizablePanel>
    </Resizable>
  );
}

export default function Demo_resizable() {
  return (
    <>
      <Demo label="可折叠侧栏"><ResizableExample /></Demo>
      <Snippet code={`import { Resizable, ResizableHandle, ResizablePanel } from "@ui-sdk/react/resizable";

export const Workspace = () => (
  <Resizable>
    <ResizablePanel defaultSize={35} minSize={27} maxSize={65} collapsible>
      导航
    </ResizablePanel>
    <ResizableHandle aria-label="调整导航宽度" />
    <ResizablePanel minSize={35}>工作区</ResizablePanel>
  </Resizable>
);`} />
    </>
  );
}
