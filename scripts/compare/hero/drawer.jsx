import { createRoot } from 'react-dom/client';
import { Button, Drawer } from '@heroui/react';

// The same copy as `scripts/compare/drawer.jsx`. `bottom` and `right` are the
// same sheet, opened from a different edge: the side is the only variable, so a
// difference in the corner that faces the page is the edge's doing.
const placement = location.pathname.slice(1) === 'bottom' ? 'bottom' : 'right';

const rows = [
  ['负责人', '林知'],
  ['评审人', '陈默'],
  ['截止日期', '2026-11-12'],
  ['发布通道', '移动端工作台 · 计费后台'],
];

const column = { display: 'grid', gap: 12 };
const paragraph = { margin: 0 };
const row = { display: 'flex', justifyContent: 'space-between', gap: 12 };

createRoot(document.querySelector('main')).render(
  <div>
    <Drawer>
      {/* The reference's trigger carries no button look of its own; the button
          classes are what make it the same control our fixture renders. */}
      <Drawer.Trigger className="button button--tertiary">编辑项目</Drawer.Trigger>
      <Drawer.Backdrop>
        <Drawer.Content placement={placement}>
          <Drawer.Dialog>
            {placement === 'bottom' && <Drawer.Handle />}
            <Drawer.Header>
              <Drawer.Heading>编辑「设计系统」</Drawer.Heading>
            </Drawer.Header>
            <Drawer.Body>
              <div style={column}>
                <p style={paragraph}>成员和发布节奏都在这一屏里改，保存后立即生效。</p>
                {rows.map(([label, value]) => (
                  <div style={row} key={label}><span>{label}</span><span>{value}</span></div>
                ))}
              </div>
            </Drawer.Body>
            <Drawer.Footer>
              <Button variant="tertiary">取消</Button>
              <Button>保存修改</Button>
            </Drawer.Footer>
            <Drawer.CloseTrigger />
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer.Backdrop>
    </Drawer>
  </div>,
);
