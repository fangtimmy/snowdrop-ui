import { createRoot } from 'react-dom/client';
import { Button } from '@ui-sdk/react/button';
import {
  Drawer, DrawerBackdrop, DrawerClose, DrawerContent, DrawerHandle,
  DrawerTitle, DrawerTrigger,
} from '@ui-sdk/react/drawer';
import { X } from 'lucide-react';

// Mirror of `hero/drawer.jsx`: same copy, same rows, same two edges. The head is
// a row with the close in it, so the title cannot run under the disc; the body
// is the only part that scrolls, which is why it is a class and not the sheet.
const side = location.pathname.slice(1) === 'bottom' ? 'bottom' : 'end';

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
  <Drawer side={side}>
    <DrawerTrigger render={<Button />}>编辑项目</DrawerTrigger>
    <DrawerBackdrop />
    <DrawerContent>
      {side === 'bottom' && <DrawerHandle aria-label="拖动抽屉" />}
      <div className="drawer-head">
        <DrawerTitle>编辑「设计系统」</DrawerTitle>
        <DrawerClose render={<Button data-size="icon-sm" aria-label="关闭抽屉" />}>
          <X aria-hidden="true" />
        </DrawerClose>
      </div>
      <div className="drawer-body">
        <div style={column}>
          <p style={paragraph}>成员和发布节奏都在这一屏里改，保存后立即生效。</p>
          {rows.map(([label, value]) => (
            <div style={row} key={label}><span>{label}</span><span>{value}</span></div>
          ))}
        </div>
      </div>
      <div className="drawer-actions">
        <DrawerClose render={<Button />}>取消</DrawerClose>
        <DrawerClose render={<Button data-variant="primary" />}>保存修改</DrawerClose>
      </div>
    </DrawerContent>
  </Drawer>,
);
