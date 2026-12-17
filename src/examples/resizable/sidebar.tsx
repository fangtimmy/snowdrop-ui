import { useRef, useState } from 'react';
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
  const sidebar = useRef<HTMLDivElement>(null);
  const transition = useRef<Animation | null>(null);
  const [open, setOpen] = useState(true);

  return (
    <Resizable
      className="panel"
      style={{ blockSize: 'calc(6 * var(--row-sm))' }}
      controller={controller}
      step={step}
      disabled={disabled}
      onLayoutChange={([size], { reason }) => {
        if (size === undefined) return;
        const expanded = size !== 0;
        setOpen(expanded);
        const panel = sidebar.current;
        if (!panel) return;
        const crossing = expanded === panel.hasAttribute('data-collapsed');
        if (!crossing && !expanded) return;
        const style = getComputedStyle(panel);
        const from = crossing ? style.width : '';
        transition.current?.cancel();
        if (!crossing || reason === 'resize' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const time = style.getPropertyValue('--motion-base').trim();
        const duration = parseFloat(time) * (time.endsWith('ms') ? 1 : 1000);
        if (!(duration > 0)) return;
        const motion = panel.animate([{ flexBasis: from }, { flexBasis: `${size}%` }], {
          duration, easing: style.getPropertyValue('--motion-ease').trim() || 'ease-out',
        });
        transition.current = motion;
        panel.setAttribute('data-resizing-transition', '');
        const finish = () => {
          if (transition.current !== motion) return;
          transition.current = null;
          panel.removeAttribute('data-resizing-transition');
        };
        void motion.finished.then(finish, finish);
      }}
    >
      <ResizablePanel
        id="demo-navigation"
        ref={sidebar}
        className="resizable-sidebar"
        defaultSize={35}
        minSize={27}
        maxSize={65}
        collapsible={collapsible}
      >
        <div className="resizable-sidebar-content panel-body" style={{ whiteSpace: 'nowrap' }}>
          <div className="stack">
            <span className="field-label">导航</span>
            {projects.map((project) => <span key={project}>{project}</span>)}
            <span className="field-hint">最近打开</span>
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
