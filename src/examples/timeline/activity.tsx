import {
  Timeline,
  TimelineConnector,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from '@ui-sdk/react/timeline';
import type { CSSProperties } from 'react';

export const meta = {
  order: 2,
  label: '活动记录',
  note: '不写 status 时每个点长得一样：没有「当前」，只有先后，适合流水账式的改动记录。',
};

const events = [
  { value: 'merge', title: '林知 合并了 2 条样式规则', time: '今天 10:24', dateTime: '2026-11-21T10:24', description: '选择器计数、浮层边线。' },
  { value: 'tokens', title: '周野 把 4 个硬编码颜色换成变量', time: '今天 09:47', dateTime: '2026-11-21T09:47', description: 'tokens.css 之外不再出现色值。' },
  { value: 'baseline', title: '吴桐 新增 7 张视觉基线', time: '昨天 16:02', dateTime: '2026-11-20T16:02', description: '在 Linux 上生成后提交。' },
];

const frame: CSSProperties = { maxInlineSize: '420px' };

export default function TimelineActivity() {
  return (
    <Timeline aria-label="设计系统活动" style={frame}>
      {events.map((event) => (
        <TimelineItem key={event.value}>
          <TimelineMarker />
          <TimelineConnector />
          <TimelineTime dateTime={event.dateTime}>{event.time}</TimelineTime>
          <TimelineTitle>{event.title}</TimelineTitle>
          <TimelineDescription>{event.description}</TimelineDescription>
        </TimelineItem>
      ))}
    </Timeline>
  );
}
