import { Avatar, AvatarFallback } from '@ui-sdk/react/avatar';

export const meta = {
  order: 2,
  label: '尺寸',
  note: '常规头像为 32 / 40 / 48，紧凑行用 24，随整体缩放变化，不受行距影响。',
};

export default function AvatarSizes() {
  return (
    <div className="row">
      <Avatar data-size="xs"><AvatarFallback>林</AvatarFallback></Avatar>
      <Avatar data-size="sm"><AvatarFallback>林</AvatarFallback></Avatar>
      <Avatar><AvatarFallback>林</AvatarFallback></Avatar>
      <Avatar data-size="lg"><AvatarFallback>林</AvatarFallback></Avatar>
    </div>
  );
}
