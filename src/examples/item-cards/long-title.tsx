import ItemCards, { cards } from '../../../templates/blocks/item-cards';

const titles = [
  '把组件卡片墙的截图换成 3:2 比例，并按分组重新排序，第一张自动出图',
  '灰度发布的比例要按项目分别设置，不再共用一套默认值',
  '订阅升级与降级走同一个确认弹窗，价格差异逐项列出',
  '成员目录支持按项目筛选，并记住上次的选择',
];

const longTitles = cards.map((card, index) => ({
  ...card,
  title: titles[index] ?? card.title,
  description: '说明保持一行，超出用省略号收尾，卡片不会被撑高。',
}));

export const meta = {
  order: 3,
  label: '长标题',
  note: '标题最多两行，说明固定一行；同排的卡片因此等高，底部的更新时间和操作对齐。',
};

export default function ItemCardsLongTitle() {
  return <ItemCards items={longTitles} />;
}
