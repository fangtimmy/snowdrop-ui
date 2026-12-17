export const meta = {
  order: 1,
  label: '通知队列',
  note: '按收到的顺序查看通知，调整显示条数和说明。下面的示例可试用浮动、撤销与重试。',
};

const messages = [
  { type: 'success', title: '设置已保存', description: '工作区设置已同步给 3 位成员。' },
  { type: 'warning', title: '存储空间接近上限', description: '已使用 92%，建议清理历史版本。' },
  { type: 'error', title: '同步失败', description: '网络连接中断，稍后会自动重试。' },
];

export default function ToastStack({
  count = 3, description = true,
}: {
  count?: 3 | 1 | 2;
  description?: boolean;
}) {
  return (
    <div className="stack">
      {messages.slice(0, count).map(({ type, title, description: detail }) => (
        <div key={type} className="toast-copy" data-type={type}>
          <strong>{title}</strong>
          {description && <p>{detail}</p>}
        </div>
      ))}
    </div>
  );
}
