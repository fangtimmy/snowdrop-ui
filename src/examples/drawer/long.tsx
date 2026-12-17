import { Button } from '@ui-sdk/react/button';
import {
  Drawer, DrawerBackdrop, DrawerClose, DrawerContent, DrawerDescription,
  DrawerTitle, DrawerTrigger,
} from '@ui-sdk/react/drawer';
import { X } from 'kubai-icons-react/line';

export const meta = {
  order: 4,
  label: '长表单',
  note: '12 个字段长过一屏：只有中间那段滚动，标题和两个动作留在原处，关闭后焦点回到触发按钮。',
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
              <DrawerClose render={<Button data-size="icon-sm" aria-label="关闭抽屉" />}>
                <X trigger="auto" />
              </DrawerClose>
            </div>
            <div className="drawer-body" tabIndex={0}>
              <div className="stack">
                {fields.map((field) => (
                  <label className="field" key={field.label}>
                    <span className="field-label">{field.label}</span>
                    <input className="input" defaultValue={field.value} />
                  </label>
                ))}
              </div>
            </div>
            <div className="drawer-actions">
              <DrawerClose render={<Button />}>取消</DrawerClose>
              <DrawerClose render={<Button data-variant="primary" />}>保存修改</DrawerClose>
            </div>
          </DrawerContent>
        </Drawer>
      </div>
      <p className="field-hint">12 个字段 · 抽屉自己滚动，页面停在原地；两个动作一直可见。</p>
    </div>
  );
}
