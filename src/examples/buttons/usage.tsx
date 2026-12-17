import { Button } from '@ui-sdk/react/button';

export const meta = {
  order: 0,
  label: '用法',
  note: '点击保存会等待提交结束，也可以用 pending 预览由外部请求控制的等待状态。',
};

export default function SaveButton({
  variant = 'primary', size = 'md', disabled = false, pending = false, fullWidth = false,
}: {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'text' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  pending?: boolean;
  fullWidth?: boolean;
}) {
  return (
    <Button
      data-variant={variant}
      data-size={size}
      data-block={fullWidth || undefined}
      disabled={disabled || pending}
      aria-busy={pending || undefined}
      onClick={() => new Promise((resolve) => setTimeout(resolve, 1400))}
    >
      保存项目
    </Button>
  );
}
