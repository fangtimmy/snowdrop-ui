import { Avatar, AvatarFallback } from '@ui-sdk/react/avatar';

export const meta = {
  order: 2,
  label: '尺寸',
  note: '头像使用 24 / 32 / 40 三档，随整体缩放变化，不受行距影响。',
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
