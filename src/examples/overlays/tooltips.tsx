import { Tooltip, TooltipContent, TooltipTrigger } from '@ui-sdk/react/tooltip';
import { PanelLeft, Plus, Search } from 'lucide-react';

export const meta = {
  order: 2,
  label: '工具提示',
  note: '悬停或用 Tab 聚焦按钮时显示提示；移开指针或按 Esc 关闭。',
};

export default function OverlayTooltips() {
  return (
    <div className="row">
      <Tooltip>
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
