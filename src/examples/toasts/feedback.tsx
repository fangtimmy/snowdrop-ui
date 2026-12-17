import { useEffect, useState } from 'react';
import { Button } from '@ui-sdk/react/button';
import { X } from 'kubai-icons-react/line';
import { createToaster, Toast, ToastAction, ToastClose, ToastDescription, ToastRegion, ToastTitle } from '@ui-sdk/react/toast';

export const meta = {
  order: 2,
  label: '类型与位置',
  note: '选择通知出现的位置，再点反馈类型。最多同时显示 3 条，悬停时暂停计时。',
};

type Kind = 'success' | 'info' | 'warning' | 'error';

const copy: Record<Kind, { title: string; description: string }> = {
  success: { title: '设置已保存', description: '工作区设置已同步给 3 位成员。' },
  info: { title: '有新版本可用', description: '刷新页面即可使用 0.8.0。' },
  warning: { title: '存储空间接近上限', description: '已使用 92%，建议清理历史版本。' },
  error: { title: '同步失败', description: '网络连接中断，稍后会自动重试。' },
};

export default function ToastKinds() {
  const [side, setSide] = useState<'top' | 'bottom'>('bottom');
  const [align, setAlign] = useState<'start' | 'center' | 'end'>('end');
  const [toaster] = useState(() => createToaster());
  useEffect(() => () => toaster.dismiss(), [toaster]);

  const notify = (kind: Kind) => {
    const { title, description } = copy[kind];
    toaster(title, { type: kind, description });
  };

  return (
    <div className="stack">
      <div className="row" role="group" aria-label="通知位置">
        <label className="field">
          垂直位置
          <select className="input" value={side} onChange={(event) => setSide(event.target.value as typeof side)}>
            <option value="top">顶部</option>
            <option value="bottom">底部</option>
          </select>
        </label>
        <label className="field">
          水平位置
          <select className="input" value={align} onChange={(event) => setAlign(event.target.value as typeof align)}>
            <option value="start">靠左</option>
            <option value="center">居中</option>
            <option value="end">靠右</option>
          </select>
        </label>
      </div>
      <div className="row">
        <Button data-size="sm" onClick={() => notify('success')}>保存成功</Button>
        <Button data-size="sm" onClick={() => notify('info')}>新版本</Button>
        <Button data-size="sm" onClick={() => notify('warning')}>空间不足</Button>
        <Button data-size="sm" onClick={() => notify('error')}>同步失败</Button>
        <span className="field-hint">悬停或聚焦时暂停计时，划动可以提前关掉。</span>
      </div>
      <ToastRegion toaster={toaster} side={side} align={align} aria-label="通知">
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
