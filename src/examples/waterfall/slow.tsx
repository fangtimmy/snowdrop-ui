import type { CSSProperties } from 'react';
import {
  Waterfall,
  WaterfallAxis,
  WaterfallBar,
  WaterfallCell,
  WaterfallColumnHeader,
  WaterfallHeaderRow,
  WaterfallMark,
  WaterfallRow,
  WaterfallRowHeader,
  type WaterfallBarLabelDetails,
  type WaterfallData,
  type WaterfallDataItem,
} from '@ui-sdk/react/waterfall';

export const meta = {
  order: 2,
  label: '一次慢请求',
  note: '浅色的那一段是等服务端，实色是传输本身；竖线标出首字节落在 1.60 s。',
};

// 一次慢请求：先等首字节，再传内容。整条是 3040 ms 的轴。
const slow: WaterfallData = [{ value: 'board', label: 'POST /api/board', start: 0, duration: 2860 }];
const slowRange: [number, number] = [0, 3040];
const timeToFirstByte = 1600;

/** How much of a span it spent on its own work, as a share of the axis. The data
 *  knows it; CSS only draws it, which is why the bar takes it as a variable. */
const ownShare = (item: WaterfallDataItem, end: number) => `${((item.duration - timeToFirstByte) / end) * 100}%`;

const sayTimes = (item: WaterfallDataItem, times: WaterfallBarLabelDetails) =>
  `${item.label}：${times.start} 开始，持续 ${times.duration}`;

export default function WaterfallSlow() {
  return (
    <Waterfall aria-label="慢请求" items={slow} range={slowRange} getBarLabel={sayTimes}>
      <WaterfallHeaderRow>
        <WaterfallColumnHeader>请求</WaterfallColumnHeader>
        <WaterfallColumnHeader>首字节</WaterfallColumnHeader>
        <WaterfallColumnHeader>总时长</WaterfallColumnHeader>
        <WaterfallColumnHeader aria-label="时间轴">
          <WaterfallAxis maxTicks={4} />
          <WaterfallMark time={timeToFirstByte}>首字节 1.60 s</WaterfallMark>
        </WaterfallColumnHeader>
      </WaterfallHeaderRow>
      <WaterfallRow value="board">
        <WaterfallRowHeader>POST /api/board</WaterfallRowHeader>
        <WaterfallCell>1.60 s</WaterfallCell>
        <WaterfallCell>2.86 s</WaterfallCell>
        <WaterfallBar style={{ '--waterfall-own': ownShare(slow[0]!, slowRange[1]) } as CSSProperties} />
      </WaterfallRow>
    </Waterfall>
  );
}
