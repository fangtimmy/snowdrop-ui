import { Button } from '@ui-sdk/react/button';
import {
  Drawer, DrawerBackdrop, DrawerClose, DrawerContent, DrawerDescription,
  DrawerTitle, DrawerTrigger,
} from '@ui-sdk/react/drawer';
import { X } from 'lucide-react';

export const meta = {
  order: 3,
  label: '长表单',
  note: '12 个字段装不下一屏：抽屉自己滚动，页面停在原地，关闭后回到触发按钮。',
};

const fields = [
  { label: '项目名称', value: '设计系统' },
  { label: '所属工作区', value: '设计系统团队' },
  { label: '负责人', value: '林知' },
  { label: '评审人', value: '陈默' },
  { label: '观察人', value: '周野' },
  { label: '开始日期', value: '2026-11-12' },
  { label: '截止日期', value: '2026-11-12' },
  { label: '季度预算', value: '96,000' },
  { label: '已用额度', value: '48,000' },
  { label: '剩余额度', value: '12,500' },
  { label: '发布通道', value: '移动端工作台 / 计费后台' },
  { label: '审计日志保留', value: '180 天' },
];

export default function DrawerLong() {
  return (
    <div className="stack">
      <div className="row">
        <Drawer side="end">
          <DrawerTrigger render={<Button data-size="sm" data-variant="ghost" />}>编辑项目</DrawerTrigger>
          <DrawerBackdrop />
          <DrawerContent>
            <div className="drawer-head">
              <div>
                <DrawerTitle>编辑「设计系统」</DrawerTitle>
                <DrawerDescription>12 个字段，改完一起提交。</DrawerDescription>
              </div>
              <DrawerClose render={<Button data-size="icon-sm" data-variant="ghost" aria-label="关闭抽屉" />}>
                <X aria-hidden="true" />
              </DrawerClose>
            </div>
            <div className="stack">
              {fields.map((field) => (
                <label className="field" key={field.label}>
                  <span className="field-label">{field.label}</span>
                  <input className="input" defaultValue={field.value} />
                </label>
              ))}
            </div>
            <div className="drawer-actions">
              <DrawerClose render={<Button data-variant="ghost" />}>取消</DrawerClose>
              <DrawerClose render={<Button data-variant="primary" />}>保存修改</DrawerClose>
            </div>
          </DrawerContent>
        </Drawer>
      </div>
      <p className="field-hint">12 个字段 · 抽屉内部滚动，页面不动；底部两个动作跟着内容一起滚。</p>
    </div>
  );
}
