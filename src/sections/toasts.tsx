import { Button } from '@ui-sdk/react/button';
import {
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastRegion,
  ToastTitle,
} from '@ui-sdk/react/toast';
import { useDemoState, Demo, Snippet } from './parts';


/** The `toasts` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'toasts',
  group: '反馈与数据',
  order: 20,
  title: '通知',
  note: '操作结果的短暂反馈；堆叠、计时暂停、划动关闭和屏幕阅读器播报都由 SDK 管理。',
};

export default function Demo_toasts() {
  const demo = useDemoState();
  const { saved, setSaved, dense, setDense, toolbarFilter, setToolbarFilter, view, setView, due, setDue, showDone, setShowDone, density, setDensity, owner, setOwner, page, setPage, action, setAction, saveNote, setSaveNote, toaster, indeterminate, notify } = demo;
  void saved; void setSaved; void dense; void setDense; void toolbarFilter; void setToolbarFilter;
  void view; void setView; void due; void setDue; void showDone; void setShowDone;
  void density; void setDensity; void owner; void setOwner; void page; void setPage;
  void action; void setAction; void saveNote; void setSaveNote; void toaster;
  void indeterminate; void notify;
  return (
    <>
          <Demo label="反馈类型">
            <div className="row">
              <Button data-size="sm" onClick={() => notify('success')}>保存成功</Button>
              <Button data-size="sm" onClick={() => notify('info')}>新版本</Button>
              <Button data-size="sm" onClick={() => notify('warning')}>空间不足</Button>
              <Button data-size="sm" onClick={() => notify('error')}>同步失败</Button>
              <span className="hint">最多同时显示 3 条；悬停或聚焦时暂停计时。</span>
            </div>
          </Demo>
          <Demo label="带操作">
            <div className="row">
              <Button data-variant="primary" data-size="sm" onClick={() => notify('success')}>保存设置</Button>
              <span className="hint">成功通知带一个“撤销”操作，执行后关闭。</span>
            </div>
          </Demo>
          <Snippet code={'<ToastRegion toaster={toaster} side="bottom" align="end" aria-label="通知">\n  {() => (\n    <Toast>\n      <div className="toast-copy">\n        <ToastTitle />\n        <ToastDescription />\n      </div>\n      <ToastAction data-variant="ghost" data-size="sm" />\n      <ToastClose data-variant="ghost" data-size="icon-sm" aria-label="关闭通知">…</ToastClose>\n    </Toast>\n  )}\n</ToastRegion>\n\n// 保存完成后\ntoaster.success("设置已保存", {\n  description: "工作区设置已同步给 3 位成员。",\n  action: { label: "撤销", onAction: undo },\n});'} />
        
    </>
  );
}
