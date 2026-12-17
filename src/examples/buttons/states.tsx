import { Button } from '@ui-sdk/react/button';

export const meta = {
  order: 3,
  label: '等待',
  note: '提交返回 Promise 时按钮自己进入等待：宽度不变，连点不会发两次。',
};

const settle = () => new Promise((resolve) => setTimeout(resolve, 1400));

export default function ButtonStates({
  variant = 'primary', fullWidth = false,
}: { variant?: 'primary' | 'outline' | 'ghost'; fullWidth?: boolean }) {
  return (
    <div className="row">
      <Button disabled>不可用</Button>
      <Button data-variant={variant} data-block={fullWidth || undefined} onClick={settle}>保存更改</Button>
      <Button data-variant="danger" onClick={settle}>删除项目</Button>
    </div>
  );
}
