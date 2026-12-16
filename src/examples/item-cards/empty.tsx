import ItemCards from '../../../templates/blocks/item-cards';

export const meta = {
  order: 2,
  label: '空网格',
  note: '筛选没有结果时说清原因，并给出下一步；空态占满网格的宽度，不塌成一条线。',
};

export default function ItemCardsEmpty() {
  return <ItemCards items={[]} />;
}
