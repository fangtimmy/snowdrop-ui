import { Avatar, AvatarFallback } from '@ui-sdk/react/avatar';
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
  order: 3,
  label: '长记录',
  note: '最新的一条排在最上面；两行的长说明只把行撑高，时间和头像留在原位，不跟着缩。',
};

const events = [
  {
    value: 'rollback',
    who: '林知',
    title: '林知 把 发布面板 回滚到 v0.9.2',
    time: '16:40',
    dateTime: '2026-11-12T16:40',
    description: '移动端工作台 在 390 宽下侧栏压住内容，先回滚再修。',
  },
  {
    value: 'review',
    who: '陈默',
    title: '陈默 通过了 发布面板 v0.9.3 的冻结评审',
    time: '15:12',
    dateTime: '2026-11-12T15:12',
    description: '12 个组件、2 处尺寸调整，遗留问题记进了 审计日志。',
  },
  {
    value: 'build',
    who: '周野',
    title: '周野 构建了 发布面板 v0.9.3 预览',
    time: '11:05',
    dateTime: '2026-11-12T11:05',
    description: '从 设计系统 检出 tokens.css 与 47 个组件样式，产出 96,000 字节的发布包。',
  },
  {
    value: 'candidate',
    who: '林知',
    title: '林知 提交了 发布面板 v0.9.3 的冻结候选',
    time: '09:30',
    dateTime: '2026-11-12T09:30',
    description: '停掉 3 个未合入的分支，只留 tokens.css 的变更。',
  },
];

const frame: CSSProperties = { maxInlineSize: '420px' };

export default function TimelineLong() {
  return (
    <Timeline aria-label="发布面板 2026-11-12 的活动" style={frame}>
      {events.map((event) => (
        <TimelineItem key={event.value}>
          <TimelineMarker />
          <TimelineConnector />
          <TimelineTime dateTime={event.dateTime}>{event.time}</TimelineTime>
          <TimelineTitle>
            <span className="row">
              <Avatar data-size="xs" aria-hidden="true"><AvatarFallback>{event.who.slice(0, 1)}</AvatarFallback></Avatar>
              <span>{event.title}</span>
            </span>
          </TimelineTitle>
          <TimelineDescription>{event.description}</TimelineDescription>
        </TimelineItem>
      ))}
    </Timeline>
  );
}
