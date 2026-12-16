import {
  Timeline,
  TimelineConnector,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from '@ui-sdk/react/timeline';
import { Demo, Snippet } from './parts';

/** The `timeline` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'timeline',
  group: '结构',
  order: 32,
  title: '时间线',
  note: '按时间排的事件；当前那一步用强调点标出来，其余的点只是线的一部分。',
};

const order = [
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

const activity = [
  { value: 'merge', title: '林知 合并了 2 条样式规则', time: '今天 10:24', dateTime: '2026-11-21T10:24', description: '选择器计数、浮层边线。' },
  { value: 'tokens', title: '周野 把 4 个硬编码颜色换成变量', time: '今天 09:47', dateTime: '2026-11-21T09:47', description: 'tokens.css 之外不再出现色值。' },
  { value: 'baseline', title: '吴桐 新增 7 张视觉基线', time: '昨天 16:02', dateTime: '2026-11-20T16:02', description: '在 Linux 上生成后提交。' },
] as const;

const frame = { maxInlineSize: '420px' } as const;

export default function Demo_timeline() {
  return (
    <>
          <Demo label="订单状态">
            <Timeline aria-label="订单 #8402 的状态" style={frame}>
              {order.map((step) => (
                <TimelineItem key={step.value} status={step.status}>
                  <TimelineMarker />
                  <TimelineConnector />
                  <TimelineTime dateTime={step.dateTime}>{step.time}</TimelineTime>
                  <TimelineTitle>{step.title}</TimelineTitle>
                  <TimelineDescription>{step.description}</TimelineDescription>
                </TimelineItem>
              ))}
            </Timeline>
          </Demo>
          <Demo label="活动记录">
            <Timeline aria-label="设计系统活动" style={frame}>
              {activity.map((event) => (
                <TimelineItem key={event.value}>
                  <TimelineMarker />
                  <TimelineConnector />
                  <TimelineTime dateTime={event.dateTime}>{event.time}</TimelineTime>
                  <TimelineTitle>{event.title}</TimelineTitle>
                  <TimelineDescription>{event.description}</TimelineDescription>
                </TimelineItem>
              ))}
            </Timeline>
          </Demo>
          <Snippet code={`import {
  Timeline, TimelineConnector, TimelineDescription, TimelineItem,
  TimelineMarker, TimelineTime, TimelineTitle,
} from "@ui-sdk/react/timeline";

export const OrderStatus = () => (
  <Timeline aria-label="订单 #8402 的状态">
    <TimelineItem status="complete">
      <TimelineMarker />
      <TimelineConnector />
      <TimelineTime dateTime="2026-11-20T09:12">11月20日 09:12</TimelineTime>
      <TimelineTitle>下单</TimelineTitle>
      <TimelineDescription>订单 #8402 · 3 件商品</TimelineDescription>
    </TimelineItem>
    <TimelineItem status="current">
      <TimelineMarker />
      <TimelineConnector />
      <TimelineTime dateTime="2026-11-21T08:30">11月21日 08:30</TimelineTime>
      <TimelineTitle>发货</TimelineTitle>
      <TimelineDescription>顺丰 SF1234567890 · 预计明天送达</TimelineDescription>
    </TimelineItem>
  </Timeline>
);`} />
        
    </>
  );
}
