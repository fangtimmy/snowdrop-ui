import { useState } from 'react';
import { Button } from '@ui-sdk/react/button';
import { X } from 'kubai-icons-react/line';
import {
  createToaster,
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastRegion,
  ToastTitle,
} from '@ui-sdk/react/toast';

export const meta = {
  order: 4,
  label: '失败',
  note: '失败通知写明原因、带一个「重试」，而且不自动收起；说明折成两行时，关闭按钮留在行尾。',
};

/**
 * One id for the failure on screen: pressing the button again updates that toast
 * instead of stacking a second copy of the same error. `duration: Infinity` is
 * the other half of the decision — a refused sync is not a five-second message,
 * so it waits for 重试 or 关闭. 重试 keeps it open because the retry has no answer
 * yet; a real one would replace this toast with its result.
 */
const failure = {
  id: 'sync-failure',
  type: 'error',
  duration: Number.POSITIVE_INFINITY,
  title: '同步失败',
  description: '「设计系统」的 12,500 条图例没写进工作区：连接在 14:20 断开。',
  action: { label: '重试', dismiss: false },
} as const;

export default function ToastError() {
  const [toaster] = useState(() => createToaster());

  return (
    <div className="stack">
      <div className="row">
        <Button data-size="sm" onClick={() => toaster(failure)}>同步设计系统</Button>
        <span className="field-hint">失败通知不自动收起：重试成功，或按关闭才消失。</span>
      </div>
      <ToastRegion toaster={toaster} side="bottom" align="end" aria-label="通知">
        {() => (
          <Toast>
            <div className="toast-copy">
              <ToastTitle />
              <ToastDescription />
            </div>
            <ToastAction data-variant="ghost" data-size="sm" />
            <ToastClose data-variant="ghost" data-size="icon-sm" aria-label="关闭通知">
              <X trigger="auto" />
            </ToastClose>
          </Toast>
        )}
      </ToastRegion>
    </div>
  );
}
