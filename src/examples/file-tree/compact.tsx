import FileTreeBlock from '../../../templates/blocks/file-tree';

export const meta = {
  order: 2,
  label: '紧凑',
  note: '紧凑行高让同一个面板容纳更多文件，长名字照样收成省略号。',
};

export default function FileTreeCompact() {
  return <FileTreeBlock density="compact" current="snapshot" />;
}
