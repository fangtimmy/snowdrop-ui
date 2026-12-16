import {
  ScrollArea,
  ScrollAreaContent,
  ScrollAreaScrollToEnd,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from '@ui-sdk/react/scroll-area';
import type { CSSProperties } from 'react';

export const meta = {
  order: 3,
  label: '跟随到末尾',
  note: '新内容到达时视图贴在末尾；向上滚开之后底部才出现「回到最新」，点了再跟回去。',
};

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
];

const list: CSSProperties = { gap: 'var(--space-2)', margin: 0, paddingInline: 'var(--space-3)', paddingBlock: 0, listStyle: 'none' };
const entry: CSSProperties = { fontSize: 'var(--text-sm)' };
const clock: CSSProperties = { color: 'var(--color-faint)', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)' };
const caption: CSSProperties = { color: 'var(--color-muted)', fontSize: 'var(--text-xs)' };

export default function ScrollAreaFollow() {
  return (
    <div className="stack">
      <ScrollArea type="auto" stickToEnd style={{ blockSize: '240px' }}>
        <ScrollAreaViewport role="region" aria-label="同步日志">
          <ScrollAreaContent>
            <ol className="stack" style={list}>
              {log.map((line) => (
                <li key={line.time} className="row" style={entry}>
                  <span style={clock}>{line.time}</span>
                  <span>{line.text}</span>
                </li>
              ))}
            </ol>
          </ScrollAreaContent>
        </ScrollAreaViewport>
        <ScrollAreaScrollbar><ScrollAreaThumb /></ScrollAreaScrollbar>
        <ScrollAreaScrollToEnd>回到最新</ScrollAreaScrollToEnd>
      </ScrollArea>
      <p style={{ ...caption, margin: 0 }}>新内容到达时视图贴在末尾；向上滚开后，底部出现「回到最新」。</p>
    </div>
  );
}
