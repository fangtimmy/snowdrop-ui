import { CircleCheck, CircleX, Info, TriangleAlert } from 'kubai-icons-react/line';

export const meta = {
  order: 0,
  label: '用法',
  note: '切换项目反馈，查看语气、图标与说明的组合。',
};

const messages = {
  info: { icon: Info, title: '有新版本可用', detail: '刷新页面即可使用 0.8.0。' },
  success: { icon: CircleCheck, title: '成员邀请已发送', detail: '对方接受后会出现在成员列表。' },
  warning: { icon: TriangleAlert, title: '存储空间接近上限', detail: '已使用 92%，建议清理历史版本。' },
  danger: { icon: CircleX, title: '同步失败', detail: '网络连接中断，稍后会自动重试。' },
};

export default function ProjectNotice({
  tone = 'info', showIcon = true, description = true,
}: { tone?: 'info' | 'success' | 'warning' | 'danger'; showIcon?: boolean; description?: boolean }) {
  const { icon: Icon, title, detail } = messages[tone];
  return (
    <div className="notice" data-tone={tone} role="status">
      {showIcon && <Icon className="notice-icon" trigger="auto" />}
      <div className="notice-body">
        <p className="notice-title">{title}</p>
        {description && <p className="notice-description">{detail}</p>}
      </div>
    </div>
  );
}
