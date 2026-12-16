import ListView from '../../../templates/blocks/list-view';

export const meta = {
  order: 2,
  label: '无结果',
  note: '搜一个不在目录里的名字：说清是筛选太窄，并给「清除筛选」；还没接受邀请的人不在这份目录里。',
};

export default function ListViewEmpty() {
  return <ListView initialQuery="品牌组" />;
}
