import {
  Waterfall,
  WaterfallColumnHeader,
  WaterfallHeaderRow,
  type WaterfallBarLabelDetails,
  type WaterfallDataItem,
} from '@ui-sdk/react/waterfall';

export const meta = {
  order: 3,
  label: '没有请求',
  note: '空的时候只剩表头：它说的是这个面板在等数据，不是坏了，所以不留一张空卡。',
};

const sayTimes = (item: WaterfallDataItem, times: WaterfallBarLabelDetails) =>
  `${item.label}：${times.start} 开始，持续 ${times.duration}`;

export default function WaterfallEmpty() {
  return (
    <Waterfall aria-label="发布面板首屏请求（空）" items={[]} getBarLabel={sayTimes}>
      <WaterfallHeaderRow>
        <WaterfallColumnHeader>请求</WaterfallColumnHeader>
        <WaterfallColumnHeader>大小</WaterfallColumnHeader>
      </WaterfallHeaderRow>
    </Waterfall>
  );
}
