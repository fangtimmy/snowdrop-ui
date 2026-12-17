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
import { ChevronRight } from 'kubai-icons-react/line';

export const meta = {
  order: 1,
  label: '发布面板首屏',
  note: '六个请求共用 0–1010 ms 的轴；app.js 展开了它拉起的两个脚本，点箭头收起，方向键在行之间移动。',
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

export default function WaterfallPageLoad({
  maxTicks = 5, showMark = true,
}: {
  maxTicks?: 3 | 5 | 7;
  showMark?: boolean;
}) {
  const [expanded, setExpanded] = useState(['script']);
  const rows = visibleWaterfallRows(pageLoad, expanded);
  return (
    <div className="stack" style={{ inlineSize: '100%' }}>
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
            <WaterfallAxis maxTicks={maxTicks} />
            {showMark && <WaterfallMark time={300}>DOMContentLoaded 300 ms</WaterfallMark>}
          </WaterfallColumnHeader>
        </WaterfallHeaderRow>
        {rows.map(({ item }) => (
          <WaterfallRow key={item.value} value={item.value}>
            <WaterfallRowHeader>
              {item.children && (
                <WaterfallIndicator>
                  <ChevronRight trigger="auto" />
                </WaterfallIndicator>
              )}
              {item.label}
            </WaterfallRowHeader>
            <WaterfallCell>{sizes[item.value]}</WaterfallCell>
            <WaterfallBar style={barStyle(ownShare(item, 1010))} />
          </WaterfallRow>
        ))}
      </Waterfall>
    </div>
  );
}
