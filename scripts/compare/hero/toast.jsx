import { createRoot } from 'react-dom/client';
import { Button, Toast, ToastQueue } from '@heroui/react';

// Mirror of `scripts/compare/toast.jsx`: the same two messages in the same
// words, shown from the same real trigger, in the same corner. The view picks a
// saved setting, a refused sync, or both at once so the stack's spacing is the
// thing being looked at.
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

const queue = new ToastQueue();

// Ten minutes of timeout: the harness measures a settled toast, and a message
// that closes itself mid-measurement would be a different comparison.
function show(item, variant) {
  const id = queue.add({
    title: item.title,
    description: item.description,
    variant,
    actionProps: item.action
      ? { children: item.action, onPress: () => queue.close(id), variant: 'ghost', size: 'sm' }
      : undefined,
  }, { timeout: 600000 });
  return id;
}

function notify() {
  if (view === 'stack') {
    show(copy.success, 'success');
    show(copy.error, 'danger');
    return;
  }
  show(copy[view], view === 'error' ? 'danger' : 'success');
}

createRoot(document.querySelector('main')).render(
  <div>
    <Button variant="tertiary" size="sm" onPress={notify}>{copy[view]?.trigger ?? copy.success.trigger}</Button>
    <Toast.Provider placement="bottom end" queue={queue} aria-label="通知" />
  </div>,
);
