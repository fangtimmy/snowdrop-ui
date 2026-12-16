import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Button } from '@ui-sdk/react/button';
import {
  createToaster,
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastRegion,
  ToastTitle,
} from '@ui-sdk/react/toast';
import { X } from 'lucide-react';

// Mirror of `scripts/compare/hero/toast.jsx`: same copy, same trigger, same
// corner. The parts are the ones the handbook examples render, so the crop
// measures what an author of this library actually gets.
const view = location.pathname.slice(1);

const copy = {
  success: {
    trigger: '保存设置',
    title: '设置已保存',
    description: '工作区设置已同步给 3 位成员。',
  },
  error: {
    trigger: '同步设计系统',
    title: '同步失败',
    description: '「设计系统」的 12,500 条图例没写进工作区：连接在 14:20 断开。',
    action: '重试',
  },
};

const tenMinutes = 600000;

function App() {
  const [toaster] = useState(() => createToaster({ duration: tenMinutes }));
  useEffect(() => () => toaster.dismiss(), [toaster]);

  const show = (item) => toaster(item.title, {
    type: item.action ? 'error' : 'success',
    duration: tenMinutes,
    description: item.description,
    action: item.action ? { label: item.action, dismiss: false } : undefined,
  });

  const notify = () => {
    if (view === 'stack') {
      show(copy.success);
      show(copy.error);
      return;
    }
    show(copy[view]);
  };

  return (
    <div>
      <Button data-size="sm" onClick={notify}>{copy[view]?.trigger ?? copy.success.trigger}</Button>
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
    </div>
  );
}

createRoot(document.querySelector('main')).render(<App />);
