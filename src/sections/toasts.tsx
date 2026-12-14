import { Button } from '@ui-sdk/react/button';
import { X } from 'lucide-react';
import {
  createToaster,
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastRegion,
  ToastTitle,
} from '@ui-sdk/react/toast';
import { setAction, Demo, Snippet } from './parts';

const toaster = createToaster();

function notify(kind: 'success' | 'info' | 'warning' | 'error') {
  const copy: Record<
    'success' | 'info' | 'warning' | 'error',
    { title: string; description: string; action?: { label: string; onAction: () => void } }
  > = {
    success: {
      title: '设置已保存',
      description: '工作区设置已同步给 3 位成员。',
      action: { label: '撤销', onAction: () => setAction('撤销保存') },
    },
    info: { title: '有新版本可用', description: '刷新页面即可使用 0.6.0。' },
    warning: { title: '存储空间接近上限', description: '已使用 92%，建议清理历史版本。' },
    error: { title: '同步失败', description: '网络连接中断，稍后会自动重试。' },
  } as const;
  const { title, description, action } = copy[kind];
  toaster(title, { type: kind, description, ...(action ? { action } : {}) });
}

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
          <Snippet code={`import { Button } from "@ui-sdk/react/button";
import { createToaster, Toast, ToastClose, ToastRegion, ToastTitle } from "@ui-sdk/react/toast";

const toaster = createToaster();

export const SaveNotice = () => (
  <>
    <Button onClick={() => toaster.success("设置已保存")}>显示通知</Button>
    <ToastRegion toaster={toaster} side="bottom" align="end" aria-label="通知">
      {() => (
        <Toast>
          <div className="toast-copy"><ToastTitle /></div>
          <ToastClose data-variant="ghost" data-size="sm">关闭</ToastClose>
        </Toast>
      )}
    </ToastRegion>
  </>
);`} />
      <ToastRegion toaster={toaster} side="bottom" align="end" aria-label="通知">
        {() => (
          <Toast>
            <div className="toast-copy">
              <ToastTitle />
              <ToastDescription />
            </div>
            <ToastAction data-variant="ghost" data-size="sm" />
            <ToastClose data-variant="ghost" data-size="icon-sm" aria-label="关闭通知">
              <X aria-hidden="true" />
            </ToastClose>
          </Toast>
        )}
      </ToastRegion>
    </>
  );
}
