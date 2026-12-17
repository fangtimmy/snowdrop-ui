import ItemCards, { cards } from '../../../templates/blocks/item-cards';

export const meta = {
  order: 1,
  label: '卡片',
  note: '项目色块、标题、一行说明和最近更新；悬停只换边框和底色，卡片不移动。',
};

export default function ItemCardsGrid({ count = 4 }: { count?: 4 | 2 | 0; }) {
  return <ItemCards items={cards.slice(0, count)} />;
}
