import { Button } from '@ui-sdk/react/button';
import { Plus, SlidersHorizontal, Trash2 } from 'lucide-react';

/**
 * Every button the system can draw, in one grid.
 *
 * The live pending cell is the only one that needs a press: it starts an action
 * that never settles, so the state is the SDK's own, not a painted attribute.
 */
export default {
  groups: [
    {
      label: '强调层级',
      note: '同一次保存里只有一个主按钮；次级、幽灵和文本依次降低重量。',
      items: [
        { label: 'primary', node: <Button data-variant="primary">保存更改</Button> },
        { label: 'secondary', node: <Button>取消</Button> },
        { label: 'outline', node: <Button data-variant="outline">导出</Button> },
        { label: 'ghost', node: <Button data-variant="ghost">更多</Button> },
        { label: 'text', node: <Button data-variant="text">查看全部</Button> },
      ],
    },
    {
      label: '语义',
      note: '危险动作可以用实心主色，也可以只让文字带颜色。',
      items: [
        { label: 'primary · danger', node: <Button data-variant="primary" data-tone="danger">删除项目</Button> },
        { label: 'danger', node: <Button data-variant="danger">永久删除</Button> },
        { label: 'ghost · danger', node: <Button data-variant="ghost" data-tone="danger">移出列表</Button> },
        { label: 'outline · danger', node: <Button data-variant="outline" data-tone="danger">撤销归档</Button> },
        { label: 'tone accent', node: <Button data-tone="accent">分配给林知</Button> },
      ],
    },
    {
      label: '尺寸',
      note: '小号用于工具栏，默认用于正文，大号用于独立动作；图标按钮与同排文字按钮等高。',
      items: [
        { label: 'sm', node: <Button data-size="sm">筛选</Button> },
        { label: 'md', node: <Button>保存</Button> },
        { label: 'lg', node: <Button data-size="lg">开始使用</Button> },
        { label: 'icon', node: <Button data-size="icon" data-variant="ghost" aria-label="新建项目"><Plus aria-hidden="true" /></Button> },
        { label: 'icon-sm', node: <Button data-size="icon-sm" data-variant="ghost" aria-label="筛选"><SlidersHorizontal aria-hidden="true" /></Button> },
      ],
    },
    {
      label: '内容',
      note: '一个动作最多一个图标；图标在左，危险动作在右。',
      items: [
        { label: '带图标', node: <Button data-variant="primary"><Plus aria-hidden="true" />新建项目</Button> },
        { label: '带图标 · 危险', node: <Button data-variant="ghost" data-tone="danger"><Trash2 aria-hidden="true" />删除</Button> },
        { label: '长标签不换行', node: <Button data-variant="primary">同步到所有工作区成员</Button> },
      ],
    },
    {
      label: '状态',
      note: '禁用降低透明度，等待保留原尺寸；等待是 SDK 的真实状态，点一下即可看到。',
      items: [
        { label: '禁用', node: <Button disabled>保存更改</Button> },
        { label: '禁用 · 主操作', node: <Button data-variant="primary" disabled>保存更改</Button> },
        { label: '等待', node: <Button data-variant="primary" onClick={() => new Promise(() => {})}>保存更改</Button> },
      ],
    },
    {
      label: '布局',
      note: '占满宽度是布局决定，不是按钮变体。',
      items: [
        { label: 'block', node: <div style={{ inlineSize: '100%' }}><Button data-block data-variant="primary">创建工作区</Button></div> },
      ],
    },
  ],
};
