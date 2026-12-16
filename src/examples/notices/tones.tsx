import { CircleCheck, CircleX, Info, TriangleAlert } from 'lucide-react';

export const meta = {
  order: 1,
  label: '状态',
  note: '四种语气各就各位：图标和底色跟着 data-tone 走，正文始终是正文色。',
};

export default function NoticeTones() {
  return (
    <div className="stack">
      <div className="notice" data-tone="info" role="status">
        <Info className="notice-icon" aria-hidden="true" />
        <div className="notice-body">
          <p className="notice-title">有新版本可用</p>
          <p className="notice-description">刷新页面即可使用 0.8.0。</p>
        </div>
      </div>
      <div className="notice" data-tone="success">
        <CircleCheck className="notice-icon" aria-hidden="true" />
        <div className="notice-body">
          <p className="notice-title">成员邀请已发送</p>
          <p className="notice-description">对方接受后会出现在成员列表。</p>
        </div>
      </div>
      <div className="notice" data-tone="warning">
        <TriangleAlert className="notice-icon" aria-hidden="true" />
        <div className="notice-body">
          <p className="notice-title">存储空间接近上限</p>
          <p className="notice-description">已使用 92%，建议清理历史版本。</p>
        </div>
      </div>
      <div className="notice" data-tone="danger">
        <CircleX className="notice-icon" aria-hidden="true" />
        <div className="notice-body">
          <p className="notice-title">同步失败</p>
          <p className="notice-description">网络连接中断，稍后会自动重试。</p>
        </div>
      </div>
    </div>
  );
}
