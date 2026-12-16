import FileTreeBlock from '../../../templates/blocks/file-tree';

export const meta = {
  order: 2,
  label: '紧凑',
  note: '行高从 34 降到 30，同一个面板多放三行，长名字照样收成省略号。',
};

export default function FileTreeCompact() {
  return <FileTreeBlock density="compact" current="snapshot" />;
}
