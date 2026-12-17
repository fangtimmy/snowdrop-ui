import { Avatar, AvatarFallback, AvatarImage } from '@ui-sdk/react/avatar';

export const meta = {
  order: 1,
  label: '成员',
  note: '图片没回来就留下首字母；同组头像叠放，用画布色描边分开。',
};

/** A stand-in portrait so this file runs on its own; any image URL goes here. */
const portrait = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#4b5bd6"/><circle cx="20" cy="15" r="7" fill="#dfe3ff"/><path d="M6 40c1-9 7-13 14-13s13 4 14 13" fill="#dfe3ff"/></svg>');

export default function AvatarGroup({
  size = 'lg', showImage = true, grouped = true,
}: {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  showImage?: boolean;
  grouped?: boolean;
}) {
  return (
    <div className="row">
      <span className={grouped ? 'avatar-group' : 'row'}>
        <Avatar data-size={size}>
          {showImage && <AvatarImage src={portrait} alt="林知" />}
          <AvatarFallback>林</AvatarFallback>
        </Avatar>
        <Avatar><AvatarFallback>陈</AvatarFallback></Avatar>
        <Avatar><AvatarFallback>周</AvatarFallback></Avatar>
        <Avatar><AvatarFallback>+3</AvatarFallback></Avatar>
      </span>
      <span className="field-hint">设计系统项目还有 3 位成员没放进来。</span>
    </div>
  );
}
