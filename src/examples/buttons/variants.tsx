import { Button } from '@ui-sdk/react/button';

export const meta = {
  order: 1,
  label: '变体',
  note: '同一次保存里只有一个主按钮；危险操作单独放在右侧。',
};

export default function ButtonVariants() {
  return (
    <div className="stack">
      <div className="row">
        <Button>取消</Button>
        <Button data-variant="primary">保存更改</Button>
        <Button data-variant="outline">导出</Button>
        <Button data-variant="ghost">更多</Button>
        <Button data-variant="primary" data-tone="danger">删除项目</Button>
      </div>
      <div className="row">
        <span className="field-hint">变更会在两分钟后自动保存。</span>
        <Button data-variant="text">查看变更</Button>
      </div>
    </div>
  );
}
