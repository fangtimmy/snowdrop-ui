import { Button } from '@ui-sdk/react/button';

export const meta = {
  order: 2,
  label: '撑满宽度并保留主操作',
  note: '导航在左、主操作在右，中间的空隙吃满剩余宽度；放不下时整组换行，按钮本身不压缩。',
};

export default function ToolbarProject() {
  return (
    <div className="toolbar-region">
      <div className="toolbar" data-block role="toolbar" aria-label="项目工具栏">
        <div className="toolbar-group">
          <Button data-variant="ghost" data-size="sm">概览</Button>
          <Button data-variant="ghost" data-size="sm">成员</Button>
          <span className="toolbar-separator" role="separator" aria-orientation="vertical" />
        </div>
        <span className="toolbar-spacer" />
        <div className="toolbar-group">
          <Button data-size="sm">邀请成员</Button>
          <Button data-variant="primary" data-size="sm">发布</Button>
        </div>
      </div>
    </div>
  );
}
