import { Button } from '@ui-sdk/react/button';
import Widget from '../../../templates/blocks/widget';

export const meta = {
  order: 3,
  label: '空态',
  note: '空态说清缺什么、怎么才会出现，并在同一块面板里给出下一步。',
};

export default function WidgetEmpty() {
  return (
    <Widget
      title="最近部署"
      note="计费后台 · 生产环境"
      rows={[]}
      empty={{
        title: '这个项目还没有部署记录',
        description: '合入 main 之后，第一次部署会出现在这里；也可以手动触发一次。',
        action: <Button data-size="sm" data-variant="ghost">手动部署</Button>,
      }}
    />
  );
}
