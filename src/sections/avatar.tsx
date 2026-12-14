import { Avatar, AvatarFallback, AvatarImage } from '@ui-sdk/react/avatar';
import { Demo, Snippet, portrait } from './parts';

/** The `avatar` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'avatar',
  group: '反馈与数据',
  order: 24,
  title: '头像',
  note: '图片加载完成前显示首字母；同组头像可以叠放，边界用画布色隔开。',
};

export default function Demo_avatar() {
  return (
    <>
          <Demo label="成员">
            <div className="row">
              <span className="avatar-group">
                <Avatar data-size="lg">
                  <AvatarImage src={portrait} alt="林知" />
                  <AvatarFallback>林</AvatarFallback>
                </Avatar>
                <Avatar><AvatarFallback>陈</AvatarFallback></Avatar>
                <Avatar><AvatarFallback>周</AvatarFallback></Avatar>
                <Avatar><AvatarFallback>+3</AvatarFallback></Avatar>
              </span>
              <span className="hint">图片失败或被延迟时保留回退。</span>
            </div>
          </Demo>
          <Demo label="尺寸">
            <div className="row">
              <Avatar data-size="sm"><AvatarFallback>林</AvatarFallback></Avatar>
              <Avatar><AvatarFallback>林</AvatarFallback></Avatar>
              <Avatar data-size="lg"><AvatarFallback>林</AvatarFallback></Avatar>
            </div>
          </Demo>
          <Snippet code={`import { Avatar, AvatarFallback, AvatarImage } from "@ui-sdk/react/avatar";

export const MemberAvatar = ({ src }: { src?: string }) => (
  <Avatar data-size="lg">
    {src && <AvatarImage src={src} alt="林知" />}
    <AvatarFallback>林</AvatarFallback>
  </Avatar>
);`} />
        
    </>
  );
}
