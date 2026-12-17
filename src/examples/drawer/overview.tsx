import { Button } from '@ui-sdk/react/button';
import {
  Drawer, DrawerBackdrop, DrawerClose, DrawerContent, DrawerDescription,
  DrawerTitle, DrawerTrigger,
} from '@ui-sdk/react/drawer';
import { X } from 'kubai-icons-react/line';

export const meta = {
  order: 1,
  label: '项目页',
  note: '抽屉是窗口层，不点开就不存在：这一格是它打开之前的那一页，右上角是真正的触发器。',
};

const facts = [
  ['负责人', '林知'],
  ['评审人', '陈默'],
  ['截止日期', '2026-11-12'],
  ['发布通道', '移动端工作台 · 计费后台'],
];

export default function DrawerOverview({
  side = 'end', closeOnOutsidePress = true, readOnly = false,
}: {
  side?: 'end' | 'start' | 'bottom';
  closeOnOutsidePress?: boolean;
  readOnly?: boolean;
}) {
  return (
    <div className="panel">
      <div className="panel-head">
        <div>
          <p className="panel-title">发布面板</p>
          <p className="panel-description">设计系统团队 · 下一次发布 2026-11-12</p>
        </div>
        <div className="panel-actions">
          <Drawer side={side} closeOnOutsidePress={closeOnOutsidePress}>
            <DrawerTrigger render={<Button data-size="sm" />}>编辑项目</DrawerTrigger>
            <DrawerBackdrop />
            <DrawerContent>
              <div className="drawer-head">
                <div>
                  <DrawerTitle>编辑「发布面板」</DrawerTitle>
                  <DrawerDescription>四个字段，改完保存，这一页跟着变。</DrawerDescription>
                </div>
                <DrawerClose render={<Button data-size="icon-sm" aria-label="关闭抽屉" />}>
                  <X trigger="auto" />
                </DrawerClose>
              </div>
              <div className="drawer-body">
                <div className="stack">
                  {facts.map(([label, value]) => (
                    <label className="field" key={label}>
                      <span className="field-label">{label}</span>
                      <input className="input" readOnly={readOnly} defaultValue={value} />
                    </label>
                  ))}
                </div>
              </div>
              <div className="drawer-actions">
                <DrawerClose render={<Button />}>取消</DrawerClose>
                {!readOnly && <DrawerClose render={<Button data-variant="primary" />}>保存修改</DrawerClose>}
              </div>
            </DrawerContent>
          </Drawer>
        </div>
      </div>
      <div className="panel-body">
        <div className="settings-list">
          {facts.map(([label, value]) => (
            <div className="settings-row" key={label}>
              <span>{label}</span>
              <span>{value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
