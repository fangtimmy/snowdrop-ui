import {
  ScrollArea,
  ScrollAreaContent,
  ScrollAreaScrollbar,
  ScrollAreaScrollToEnd,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from '@ui-sdk/react/scroll-area';
import type { CSSProperties } from 'react';
import { Demo, Snippet } from './parts';

/** The `scroll-area` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'scroll-area',
  group: '结构',
  order: 35,
  title: '滚动区',
  note: '滚动仍然是原生滚动，我们只画那 6px 的条：静止时 4px 浅色，指针进入区域后变粗变深，不会藏起来挡住内容。',
};

const releases = [
  { version: 'v1.12.0', date: '10 月 28 日', size: '4.3 MB' },
  { version: 'v1.11.2', date: '10 月 14 日', size: '4.2 MB' },
  { version: 'v1.11.1', date: '10 月 2 日', size: '4.2 MB' },
  { version: 'v1.11.0', date: '9 月 23 日', size: '4.2 MB' },
  { version: 'v1.10.3', date: '9 月 9 日', size: '4.1 MB' },
  { version: 'v1.10.2', date: '8 月 27 日', size: '4.1 MB' },
  { version: 'v1.10.1', date: '8 月 18 日', size: '4.1 MB' },
  { version: 'v1.10.0', date: '8 月 5 日', size: '4.0 MB' },
  { version: 'v1.9.4', date: '7 月 21 日', size: '3.9 MB' },
  { version: 'v1.9.3', date: '7 月 8 日', size: '3.9 MB' },
  { version: 'v1.9.2', date: '6 月 24 日', size: '3.9 MB' },
  { version: 'v1.9.1', date: '6 月 10 日', size: '3.8 MB' },
] as const;

const channels = [
  { name: 'stable', builds: '1,284 次构建' },
  { name: 'beta', builds: '486 次构建' },
  { name: 'canary', builds: '2,931 次构建' },
  { name: 'nightly', builds: '7,402 次构建' },
  { name: 'release-1.11', builds: '318 次构建' },
  { name: 'release-1.10', builds: '904 次构建' },
  { name: 'release-1.9', builds: '1,207 次构建' },
  { name: 'docs-preview', builds: '86 次构建' },
  { name: 'mobile', builds: '412 次构建' },
  { name: 'infra', builds: '2,140 次构建' },
  { name: 'edge', builds: '1,894 次构建' },
  { name: 'sandbox', builds: '63 次构建' },
] as const;

const log = [
  { time: '10:24:03', text: '同步成员目录 · 18 条记录' },
  { time: '10:24:07', text: '拉取设计资源 · 4 个文件' },
  { time: '10:24:11', text: '写入预览图 · 已完成' },
  { time: '10:24:16', text: '校验校验和 · 通过' },
  { time: '10:24:21', text: '上传版本 v1.12.0 · 4.3 MB' },
  { time: '10:24:29', text: '通知 3 位维护者 · 已发送' },
  { time: '10:24:33', text: '刷新搜索索引 · 约 40 秒' },
  { time: '10:24:41', text: '清理过期预览 · 12 个文件' },
  { time: '10:24:47', text: '写入审计日志 · 8 条记录' },
  { time: '10:24:52', text: '校验权限 · 2 处变更' },
  { time: '10:24:58', text: '同步完成 · 无冲突' },
] as const;

const item: CSSProperties = {
  display: 'flex',
  alignItems: 'baseline',
  justifyContent: 'space-between',
  gap: 'var(--space-3)',
  paddingBlock: 'var(--space-2)',
  paddingInline: 'var(--space-3)',
  fontSize: 'var(--text-sm)',
};
const caption: CSSProperties = { color: 'var(--color-muted)', fontSize: 'var(--text-xs)', fontVariantNumeric: 'tabular-nums' };
const strip: CSSProperties = { display: 'flex', gap: 'var(--space-2)', padding: '0 var(--space-3) var(--space-3)' };
const chip: CSSProperties = {
  flex: '0 0 auto',
  display: 'grid',
  gap: '2px',
  padding: 'var(--space-2) var(--space-3)',
  border: '1px solid var(--color-line)',
  borderRadius: 'var(--radius-control)',
  background: 'var(--color-subtle)',
  fontSize: 'var(--text-sm)',
  whiteSpace: 'nowrap',
};
const logList: CSSProperties = { display: 'grid', gap: 'var(--space-2)', margin: 0, paddingInline: 'var(--space-3)', paddingBlock: 0, listStyle: 'none' };
const logRow: CSSProperties = { display: 'flex', alignItems: 'baseline', gap: 'var(--space-3)', fontSize: 'var(--text-sm)' };
const clock: CSSProperties = { color: 'var(--color-faint)', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)' };

export default function Demo_scroll_area() {
  return (
    <>
          <Demo label="纵向滚动">
            <ScrollArea type="auto" style={{ blockSize: '320px' }}>
              <ScrollAreaViewport role="region" aria-label="发布记录">
                <ScrollAreaContent>
                  {releases.map((release) => (
                    <div key={release.version} style={item}>
                      <span>{release.version}</span>
                      <span style={caption}>{release.date} · {release.size}</span>
                    </div>
                  ))}
                </ScrollAreaContent>
              </ScrollAreaViewport>
              <ScrollAreaScrollbar><ScrollAreaThumb /></ScrollAreaScrollbar>
            </ScrollArea>
          </Demo>
          <Demo label="横向滚动">
            <ScrollArea type="auto">
              <ScrollAreaViewport role="region" aria-label="构建通道">
                <ScrollAreaContent>
                  <div style={strip}>
                    {channels.map((channel) => (
                      <div key={channel.name} style={chip}>
                        <span>{channel.name}</span>
                        <span style={caption}>{channel.builds}</span>
                      </div>
                    ))}
                  </div>
                </ScrollAreaContent>
              </ScrollAreaViewport>
              <ScrollAreaScrollbar orientation="horizontal"><ScrollAreaThumb /></ScrollAreaScrollbar>
            </ScrollArea>
          </Demo>
          <Demo label="跟随到末尾">
            <ScrollArea type="auto" stickToEnd style={{ blockSize: '240px' }}>
              <ScrollAreaViewport role="region" aria-label="同步日志">
                <ScrollAreaContent>
                  <ol style={logList}>
                    {log.map((entry) => (
                      <li key={entry.time} style={logRow}>
                        <span style={clock}>{entry.time}</span>
                        <span>{entry.text}</span>
                      </li>
                    ))}
                  </ol>
                </ScrollAreaContent>
              </ScrollAreaViewport>
              <ScrollAreaScrollbar><ScrollAreaThumb /></ScrollAreaScrollbar>
              <ScrollAreaScrollToEnd>回到最新</ScrollAreaScrollToEnd>
            </ScrollArea>
            <p style={{ margin: 'var(--space-3) 0 0', color: 'var(--color-muted)', fontSize: 'var(--text-xs)' }}>
              新内容到达时视图贴在末尾；向上滚开后，底部出现「回到最新」。
            </p>
          </Demo>
          <Snippet code={`import {
  ScrollArea, ScrollAreaContent, ScrollAreaScrollbar, ScrollAreaThumb, ScrollAreaViewport,
} from "@ui-sdk/react/scroll-area";

export const ReleaseLog = () => (
  <ScrollArea style={{ blockSize: "320px" }}>
    <ScrollAreaViewport role="region" aria-label="发布记录">
      <ScrollAreaContent>
        <p>v1.12.0 · 10 月 28 日</p>
        <p>v1.11.2 · 10 月 14 日</p>
      </ScrollAreaContent>
    </ScrollAreaViewport>
    <ScrollAreaScrollbar><ScrollAreaThumb /></ScrollAreaScrollbar>
  </ScrollArea>
);`} />
        
    </>
  );
}
