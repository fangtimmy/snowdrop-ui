import FileTreeBlock from '../../../templates/blocks/file-tree';

export const meta = {
  order: 2,
  label: '紧凑',
  note: '紧凑行高让同样的文件收进更矮的面板，大小和修改时间一列不落，长名字照样收成省略号。',
};

export default function FileTreeCompact() {
  return <FileTreeBlock density="compact" current="form-snapshot" blockSize={360} />;
}
