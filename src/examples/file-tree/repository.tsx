import FileTreeBlock from '../../../templates/blocks/file-tree';

export const meta = {
  order: 1,
  label: '仓库',
  note: '展开三层到 button.css：每行带大小和修改时间，过长的名字收成省略号；素材库是空的，吴桐 的交接归档只读。',
};

export default function FileTreeRepository({
  density = 'comfortable', empty = false,
}: {
  density?: 'comfortable' | 'compact';
  empty?: boolean;
}) {
  return <FileTreeBlock density={density} empty={empty} />;
}
