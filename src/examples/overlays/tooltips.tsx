import { Tooltip, TooltipContent, TooltipTrigger } from '@ui-sdk/react/tooltip';
import { PanelLeft, Plus, Search } from 'lucide-react';

export const meta = {
  order: 1,
  label: '工具提示',
  note: '第一个提示一开始就打开：气泡贴着它的按钮出现，三个触发器都是同一档尺寸。',
};

export default function OverlayTooltips() {
  return (
    <div className="row">
      <Tooltip defaultOpen>
        <TooltipTrigger data-variant="ghost" data-size="icon" aria-label="新建项目">
          <Plus aria-hidden="true" />
        </TooltipTrigger>
        <TooltipContent>新建项目</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger data-variant="ghost" data-size="icon" aria-label="切换侧栏">
          <PanelLeft aria-hidden="true" />
        </TooltipTrigger>
        <TooltipContent side="bottom">切换侧栏</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger data-size="sm">
          <Search aria-hidden="true" />
          搜索
          <kbd className="kbd">⌘K</kbd>
        </TooltipTrigger>
        <TooltipContent side="top">打开命令面板</TooltipContent>
      </Tooltip>
    </div>
  );
}
