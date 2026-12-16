import { Avatar, AvatarFallback, AvatarImage } from '@ui-sdk/react/avatar';

export const meta = {
  order: 3,
  label: '缺图',
  note: '没有头像就退回姓名首字，圆还是 40；姓名比圆宽时只在圆里折行，这一组不会跟着跳。',
};

/** A stand-in portrait so this file runs on its own; any image URL goes here. */
const portrait = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#4b5bd6"/><circle cx="20" cy="15" r="7" fill="#dfe3ff"/><path d="M6 40c1-9 7-13 14-13s13 4 14 13" fill="#dfe3ff"/></svg>');

export default function AvatarFallbackExample() {
  return (
    <div className="stack">
      <div className="row">
        <span className="avatar-group">
          <Avatar>
            <AvatarImage src={portrait} alt="林知" />
            <AvatarFallback>林</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarImage src={portrait} alt="陈默" />
            <AvatarFallback>陈</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarImage src={portrait} alt="周野" />
            <AvatarFallback>周</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>吴</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>欧阳知远</AvatarFallback>
          </Avatar>
        </span>
      </div>
      <span className="field-hint">吴桐的头像随离职清掉了，只剩首字；欧阳知远四个字在 40 的圆里折成两行，圆和这一行都不动。</span>
    </div>
  );
}
