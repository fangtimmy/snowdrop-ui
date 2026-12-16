import ListView from '../../../templates/blocks/list-view';

export const meta = {
  order: 2,
  label: '空态',
  note: '整个列表为空和筛不到是两句话：这边说清工作区还没有项目，以及怎么开始。',
};

export default function ListViewEmpty() {
  return (
    <ListView
      title="最近访问"
      note="工作区 · 2026-11"
      rows={[]}
      empty={{
        title: '这个工作区还没有项目',
        description: '从模板新建一个，或把现有的仓库接进来；两者都会出现在这里。',
      }}
    />
  );
}
