import { createRoot } from 'react-dom/client';
import { Alert, Button, CloseButton } from '@heroui/react';

// The same four tones, the same copy, the same three states as `notice.jsx`.
// HeroUI's status names are its own: `accent` is the neutral informational one
// and has no `info` sibling, so it is the reference for our `info`.
// The `color` value on the tone sections is the class the indicator takes; it is
// written here only so the sheet's rows and ours name the same state.
const view = location.pathname.slice(1);

const tones = [
  { id: 'info', status: 'accent', title: '有新版本可用', description: '刷新页面即可使用 0.8.0。' },
  { id: 'success', status: 'success', title: '成员邀请已发送', description: '对方接受后会出现在成员列表。' },
  { id: 'warning', status: 'warning', title: '存储空间接近上限', description: '已使用 92%，建议清理历史版本。' },
  { id: 'danger', status: 'danger', title: '同步失败', description: '网络连接中断，稍后会自动重试。' },
];

const titled = tones.map(({ id, status, title, description }) => (
  <section id={id} key={id}>
    <Alert status={status}>
      <Alert.Indicator />
      <Alert.Content>
        <Alert.Title>{title}</Alert.Title>
        <Alert.Description>{description}</Alert.Description>
      </Alert.Content>
    </Alert>
  </section>
));

// Without a title the description is the whole sentence, so the row is one line
// tall and the indicator has to sit on it.
const bare = [
  { id: 'bare-info', status: 'accent', description: '已同步 12 个成员，最后更新 2026-11-12 14:20。' },
  { id: 'bare-warning', status: 'warning', description: '历史版本将在 7 天后清理。' },
  { id: 'bare-danger', status: 'danger', description: '审计日志写入失败，正在重试。' },
].map(({ id, status, description }) => (
  <section id={id} key={id}>
    <Alert status={status}>
      <Alert.Indicator />
      <Alert.Content>
        <Alert.Description>{description}</Alert.Description>
      </Alert.Content>
    </Alert>
  </section>
));

// Dismissible: the alert is the plane, the close button is the caller's. It is
// the same 24 hit area the toast close uses.
const closable = (
  <>
    <section id="close-warning">
      <Alert status="warning">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>存储空间接近上限</Alert.Title>
          <Alert.Description>已使用 92%，建议清理历史版本。</Alert.Description>
        </Alert.Content>
        <CloseButton aria-label="关闭提示" />
      </Alert>
    </section>
    <section id="close-info">
      <Alert status="accent">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>有新版本可用</Alert.Title>
          <Alert.Description>刷新页面即可使用 0.8.0。</Alert.Description>
        </Alert.Content>
        <CloseButton aria-label="关闭提示" />
      </Alert>
    </section>
  </>
);

// A sidebar-width column with a trailing action: the sentence wraps, and the
// question is whether the button holds its place on the row.
const narrow = (
  <section id="narrow">
    <div style={{ maxWidth: '280px' }}>
      <Alert status="danger">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>「发布面板」的构建被拒绝</Alert.Title>
          <Alert.Description>2026-11-12 12:40 的发布检查没有通过：审计日志里有 4 条阻断项。</Alert.Description>
        </Alert.Content>
        <Button size="sm" variant="ghost">查看日志</Button>
      </Alert>
    </div>
  </section>
);

const parts = { tones: titled, bare, closable, narrow };

createRoot(document.querySelector('main')).render(
  <div style={{ display: 'grid', gap: '16px', maxWidth: '420px', margin: '0 auto' }}>
    {parts[view] ?? titled}
  </div>,
);
