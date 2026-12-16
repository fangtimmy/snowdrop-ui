import { Avatar, AvatarFallback } from '@ui-sdk/react/avatar';

export const meta = {
  order: 2,
  label: '尺寸',
  note: '24 / 28 / 36 三档都取自控件阶梯，和同排的按钮、徽标对齐。',
};

export default function AvatarSizes() {
  return (
    <div className="row">
      <Avatar data-size="sm"><AvatarFallback>林</AvatarFallback></Avatar>
      <Avatar><AvatarFallback>林</AvatarFallback></Avatar>
      <Avatar data-size="lg"><AvatarFallback>林</AvatarFallback></Avatar>
    </div>
  );
}
