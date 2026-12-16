import { useState, type CSSProperties } from 'react';
import {
  visibleWaterfallRows,
  Waterfall,
  WaterfallAxis,
  WaterfallBar,
  WaterfallCell,
  WaterfallColumnHeader,
  WaterfallHeaderRow,
  WaterfallIndicator,
  WaterfallMark,
  WaterfallRow,
  WaterfallRowHeader,
  type WaterfallBarLabelDetails,
  type WaterfallData,
  type WaterfallDataItem,
} from '@ui-sdk/react/waterfall';
import { ChevronRight } from 'lucide-react';
import { Demo, Snippet } from './parts';

/** The `waterfall` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'waterfall',
  group: '反馈与数据',
  order: 49,
  title: '瀑布流时间轴',
  note: '一组带开始和时长的 span 排在同一条时间轴上：页面请求、一次 trace、一段构建。读的是刻度，不是形状。',
};

// 发布面板首屏：文档、样式、脚本、字体、接口、头像。
const pageLoad: WaterfallData = [
  { value: 'document', label: '/', start: 0, duration: 182 },
  { value: 'styles', label: 'app.css', start: 190, duration: 96 },
  {
    value: 'script',
    label: 'app.js',
    start: 192,
    duration: 410,
    children: [
      { value: 'vendor', label: 'vendor.js', start: 300, duration: 120 },
      { value: 'routes', label: 'routes.js', start: 440, duration: 120 },
    ],
  },
  { value: 'font', label: 'geist-mono-var-latin-ext.woff2', start: 300, duration: 220 },
  { value: 'board', label: 'api/board', start: 610, duration: 240 },
  { value: 'avatar', label: 'avatar-林知.png', start: 860, duration: 150 },
];

const sizes: Record<string, string> = {
  document: '14 kB',
  styles: '8.0 kB',
  script: '212 kB',
  vendor: '148 kB',
  routes: '64 kB',
  font: '48 kB',
  board: '1.2 kB',
  avatar: '36 kB',
};

// 一次慢请求：先等首字节，再传内容。整条是 3040 ms 的轴。
const slow: WaterfallData = [{ value: 'board', label: 'POST /api/board', start: 0, duration: 2860 }];
const slowRange: [number, number] = [0, 3040];
const timeToFirstByte = 1600;
const slowOwn = `${((2860 - timeToFirstByte) / slowRange[1]) * 100}%`;

/** How much of a span it spent on its own work, as a share of the axis. The data
 *  knows it; CSS only draws it, which is why the bar takes it as a variable. */
const ownShare = (item: WaterfallDataItem, end: number) => {
  if (!item.children?.length) return undefined;
  const from = Math.min(...item.children.map((child) => child.start));
  const to = Math.max(...item.children.map((child) => child.start + child.duration));
  const own = Math.max(0, item.duration - (to - from));
  return `${(own / end) * 100}%`;
};

const barStyle = (own: string | undefined) =>
  own ? ({ '--waterfall-own': own } as CSSProperties) : undefined;

const sayTimes = (item: WaterfallDataItem, times: WaterfallBarLabelDetails) =>
  `${item.label}：${times.start} 开始，持续 ${times.duration}`;

function PageLoad() {
  const [expanded, setExpanded] = useState(['script']);
  const rows = visibleWaterfallRows(pageLoad, expanded);
  return (
    <Waterfall
      aria-label="发布面板首屏请求"
      items={pageLoad}
      range={[0, 1010]}
      expanded={expanded}
      onExpandedChange={setExpanded}
      getBarLabel={sayTimes}
    >
      <WaterfallHeaderRow>
        <WaterfallColumnHeader>请求</WaterfallColumnHeader>
        <WaterfallColumnHeader>大小</WaterfallColumnHeader>
        <WaterfallColumnHeader aria-label="时间轴">
          <WaterfallAxis maxTicks={5} />
          <WaterfallMark time={300}>DOMContentLoaded 300 ms</WaterfallMark>
        </WaterfallColumnHeader>
      </WaterfallHeaderRow>
      {rows.map(({ item }) => (
        <WaterfallRow key={item.value} value={item.value}>
          <WaterfallRowHeader>
            {item.children && (
              <WaterfallIndicator>
                <ChevronRight aria-hidden="true" />
              </WaterfallIndicator>
            )}
            {item.label}
          </WaterfallRowHeader>
          <WaterfallCell>{sizes[item.value]}</WaterfallCell>
          <WaterfallBar style={barStyle(ownShare(item, 1010))} />
        </WaterfallRow>
      ))}
    </Waterfall>
  );
}

export default function Demo_waterfall() {
  return (
    <>
      <Demo label="发布面板首屏">
        <PageLoad />
        <p className="field-hint">
          6 个请求共用 0–1010 ms 的轴；app.js 展开了它拉起的两个脚本。点箭头收起，方向键在行之间移动。
        </p>
      </Demo>

      <Demo label="一次慢请求">
        <Waterfall
          aria-label="慢请求"
          items={slow}
          range={slowRange}
          getBarLabel={sayTimes}
        >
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
            <WaterfallBar style={barStyle(slowOwn)} />
          </WaterfallRow>
        </Waterfall>
        <p className="field-hint">
          浅色的 40% 是等服务端，实色是传输本身；竖线标出首字节落在 1.60 s。
        </p>
      </Demo>

      <Demo label="没有请求">
        <Waterfall aria-label="发布面板首屏请求（空）" items={[]} getBarLabel={sayTimes}>
          <WaterfallHeaderRow>
            <WaterfallColumnHeader>请求</WaterfallColumnHeader>
            <WaterfallColumnHeader>大小</WaterfallColumnHeader>
          </WaterfallHeaderRow>
        </Waterfall>
        <p className="field-hint">
          还没有请求记录。在发布面板里刷新一次首屏，或者打开一次构建，请求会按时间排进来。
        </p>
      </Demo>

      <Snippet
        code={`import {
  Waterfall, WaterfallAxis, WaterfallBar, WaterfallColumnHeader,
  WaterfallHeaderRow, WaterfallRow, WaterfallRowHeader, type WaterfallData,
} from "@ui-sdk/react/waterfall";

const requests: WaterfallData = [
  { value: "document", label: "/", start: 0, duration: 182 },
  { value: "head", label: "app.css", start: 190, duration: 96,
    children: [{ value: "font", label: "inter.woff2", start: 300, duration: 220 }] },
];

export const PageLoad = () => (
  <Waterfall aria-label="首屏请求" items={requests} range={[0, 520]}>
    <WaterfallHeaderRow>
      <WaterfallColumnHeader>请求</WaterfallColumnHeader>
      <WaterfallColumnHeader aria-label="时间轴"><WaterfallAxis maxTicks={5} /></WaterfallColumnHeader>
    </WaterfallHeaderRow>
    {requests.map((request) => (
      <WaterfallRow key={request.value} value={request.value}>
        <WaterfallRowHeader>{request.label}</WaterfallRowHeader>
        <WaterfallBar />
      </WaterfallRow>
    ))}
  </Waterfall>
);`}
      />
    </>
  );
}
