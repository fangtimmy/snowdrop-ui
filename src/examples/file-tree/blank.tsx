import FileTreeBlock from '../../../templates/blocks/file-tree';

export const meta = {
  order: 3,
  label: '空仓储',
  note: '刚建的仓库没有文件，空状态说明来源并给出第一个动作。',
};

export default function FileTreeBlank() {
  return <FileTreeBlock empty />;
}
