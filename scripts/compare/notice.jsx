import { createRoot } from 'react-dom/client';
import { Button } from '@ui-sdk/react/button';
import { CircleCheck, CircleX, Info, TriangleAlert, X } from 'lucide-react';

// Mirror of `hero/notice.jsx`: same four tones, same copy, same four states.
// Icons are lucide glyphs against the reference's own default set — the probe
// compares the box and the ink, not the drawing.
const view = location.pathname.slice(1);

const icons = { info: Info, success: CircleCheck, warning: TriangleAlert, danger: CircleX };

const tones = [
  { id: 'info', title: '有新版本可用', description: '刷新页面即可使用 0.8.0。' },
  { id: 'success', title: '成员邀请已发送', description: '对方接受后会出现在成员列表。' },
  { id: 'warning', title: '存储空间接近上限', description: '已使用 92%，建议清理历史版本。' },
  { id: 'danger', title: '同步失败', description: '网络连接中断，稍后会自动重试。' },
];

const titled = tones.map(({ id, title, description }) => {
  const Icon = icons[id];
  return (
    <section id={id} key={id}>
      <div className="notice" data-tone={id}>
        <Icon className="notice-icon" aria-hidden="true" />
        <div className="notice-body">
          <p className="notice-title">{title}</p>
          <p className="notice-description">{description}</p>
        </div>
      </div>
    </section>
  );
});

const bare = [
  { id: 'bare-info', tone: 'info', Icon: Info, description: '已同步 12 个成员，最后更新 2026-11-12 14:20。' },
  { id: 'bare-warning', tone: 'warning', Icon: TriangleAlert, description: '历史版本将在 7 天后清理。' },
  { id: 'bare-danger', tone: 'danger', Icon: CircleX, description: '审计日志写入失败，正在重试。' },
].map(({ id, tone, Icon, description }) => (
  <section id={id} key={id}>
    <div className="notice" data-tone={tone}>
      <Icon className="notice-icon" aria-hidden="true" />
      <div className="notice-body">
        <p className="notice-description">{description}</p>
      </div>
    </div>
  </section>
));

const closable = (
  <>
    <section id="close-warning">
      <div className="notice" data-tone="warning">
        <TriangleAlert className="notice-icon" aria-hidden="true" />
        <div className="notice-body">
          <p className="notice-title">存储空间接近上限</p>
          <p className="notice-description">已使用 92%，建议清理历史版本。</p>
        </div>
        <Button data-size="icon-sm" data-variant="ghost" aria-label="关闭提示">
          <X aria-hidden="true" />
        </Button>
      </div>
    </section>
    <section id="close-info">
      <div className="notice" data-tone="info">
        <Info className="notice-icon" aria-hidden="true" />
        <div className="notice-body">
          <p className="notice-title">有新版本可用</p>
          <p className="notice-description">刷新页面即可使用 0.8.0。</p>
        </div>
        <Button data-size="icon-sm" data-variant="ghost" aria-label="关闭提示">
          <X aria-hidden="true" />
        </Button>
      </div>
    </section>
  </>
);

const narrow = (
  <section id="narrow">
    <div style={{ maxWidth: '280px' }}>
      <div className="notice" data-tone="danger" role="alert">
        <CircleX className="notice-icon" aria-hidden="true" />
        <div className="notice-body">
          <p className="notice-title">「发布面板」的构建被拒绝</p>
          <p className="notice-description">2026-11-12 12:40 的发布检查没有通过：审计日志里有 4 条阻断项。</p>
        </div>
        <Button data-size="sm" data-variant="ghost">查看日志</Button>
      </div>
    </div>
  </section>
);

const parts = { tones: titled, bare, closable, narrow };

createRoot(document.querySelector('main')).render(
  <div style={{ display: 'grid', gap: '16px', maxWidth: '420px', margin: '0 auto' }}>
    {parts[view] ?? titled}
  </div>,
);
