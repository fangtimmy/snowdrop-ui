import { Button } from '@ui-sdk/react/button';

export const meta = {
  order: 1,
  label: '变体',
  note: '保存用主按钮，取消和导出降低强调，删除项目用危险色。',
};

export default function ButtonVariants({
  size = 'md', disabled = false,
}: { size?: 'sm' | 'md' | 'lg'; disabled?: boolean }) {
  return (
    <div className="stack" style={{ justifyItems: 'center' }}>
      <div className="row">
        <Button data-size={size} disabled={disabled} data-variant="primary">保存更改</Button>
        <Button data-size={size} disabled={disabled}>取消</Button>
        <Button data-size={size} disabled={disabled} data-variant="outline">导出</Button>
      </div>
      <div className="row">
        <Button data-size={size} disabled={disabled} data-variant="ghost">更多</Button>
        <Button data-size={size} disabled={disabled} data-variant="text">查看变更</Button>
        <Button data-size={size} disabled={disabled} data-variant="danger">删除项目</Button>
      </div>
    </div>
  );
}
