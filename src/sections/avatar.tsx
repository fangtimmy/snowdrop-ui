import { Avatar, AvatarFallback, AvatarImage } from '@ui-sdk/react/avatar';
import { useDemoState, Demo, Snippet, portrait } from './parts';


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
  const demo = useDemoState();
  const { saved, setSaved, dense, setDense, toolbarFilter, setToolbarFilter, view, setView, due, setDue, showDone, setShowDone, density, setDensity, owner, setOwner, page, setPage, action, setAction, saveNote, setSaveNote, toaster, indeterminate, notify } = demo;
  void saved; void setSaved; void dense; void setDense; void toolbarFilter; void setToolbarFilter;
  void view; void setView; void due; void setDue; void showDone; void setShowDone;
  void density; void setDensity; void owner; void setOwner; void page; void setPage;
  void action; void setAction; void saveNote; void setSaveNote; void toaster;
  void indeterminate; void notify;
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
          <Snippet code={'<Avatar data-size="lg">\n  <AvatarImage src={portrait} alt="林知" />\n  <AvatarFallback>林</AvatarFallback>\n</Avatar>'} />
        
    </>
  );
}
