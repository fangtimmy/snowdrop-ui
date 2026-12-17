import { useEffect, useState } from 'react';
import { Button } from '@ui-sdk/react/button';
import { X } from 'kubai-icons-react/line';
import { createToaster, Toast, ToastAction, ToastClose, ToastDescription, ToastRegion, ToastTitle } from '@ui-sdk/react/toast';

export const meta = {
  order: 3,
  label: '带操作',
  note: '成功通知里放一个“撤销”：执行后原通知关闭，并再发一条确认；动作是次要按钮，关闭是图标按钮。',
};

export default function ToastUndo() {
  const [toaster] = useState(() => createToaster());
  useEffect(() => () => toaster.dismiss(), [toaster]);

  const save = () => {
    toaster('设置已保存', {
      type: 'success',
      description: '工作区设置已同步给 3 位成员。',
      action: {
        label: '撤销',
        onAction: () => toaster('已撤销保存', {
          type: 'info',
          description: '工作区设置回到上一次保存的版本。',
        }),
      },
    });
  };

  return (
    <div className="stack">
      <div className="row">
        <Button data-variant="primary" data-size="sm" onClick={save}>保存设置</Button>
        <span className="field-hint">一条通知只能带一个动作，且这个动作必须能撤销刚才那次操作。</span>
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
