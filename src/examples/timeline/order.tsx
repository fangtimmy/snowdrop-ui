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
  order: 1,
  label: '订单状态',
  note: '四步里有三步走完：status 决定点的样子，当前那一步是强调点，还没到的那步只是线上的位置。',
};

const steps = [
  {
    value: 'placed',
    status: 'complete',
    title: '下单',
    time: '11月20日 09:12',
    dateTime: '2026-11-20T09:12',
    description: '订单 #8402 · 3 件商品 · 支付宝',
  },
  {
    value: 'packed',
    status: 'complete',
    title: '打包',
    time: '11月20日 14:05',
    dateTime: '2026-11-20T14:05',
    description: '1 个包裹，等待快递揽收。',
  },
  {
    value: 'shipped',
    status: 'current',
    title: '发货',
    time: '11月21日 08:30',
    dateTime: '2026-11-21T08:30',
    description: '顺丰 SF1234567890 · 预计明天送达。',
  },
  {
    value: 'signed',
    status: 'upcoming',
    title: '签收',
    time: '预计 11月22日',
    dateTime: '2026-11-22',
    description: '收件人 陈默 · 杭州市西湖区。',
  },
] as const;

const frame: CSSProperties = { maxInlineSize: '420px' };

export default function TimelineOrder({
  showTime = true, description = true,
}: {
  showTime?: boolean;
  description?: boolean;
}) {
  return (
    <Timeline aria-label="订单 #8402 的状态" style={frame}>
      {steps.map((step) => (
        <TimelineItem key={step.value} status={step.status}>
          <TimelineMarker />
          <TimelineConnector />
          {showTime && <TimelineTime dateTime={step.dateTime}>{step.time}</TimelineTime>}
          <TimelineTitle>{step.title}</TimelineTitle>
          {description && <TimelineDescription>{step.description}</TimelineDescription>}
        </TimelineItem>
      ))}
    </Timeline>
  );
}
