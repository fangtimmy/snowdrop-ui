import FileTreeBlock from '../../../templates/blocks/file-tree';

export const meta = {
  order: 1,
  label: '仓库',
  note: '展开三层，当前打开的 tokens.css 带强调色左条；⋯ 是当前文件的操作。',
};

export default function FileTreeRepository() {
  return <FileTreeBlock />;
}
