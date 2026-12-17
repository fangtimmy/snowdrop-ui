import { Tooltip, TooltipContent, TooltipTrigger } from '@ui-sdk/react/tooltip';
import { SidebarIcon, Plus, Search } from 'kubai-icons-react/line';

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
          <Plus trigger="auto" />
        </TooltipTrigger>
        <TooltipContent>新建项目</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger data-variant="ghost" data-size="icon" aria-label="切换侧栏">
          <SidebarIcon trigger="auto" />
        </TooltipTrigger>
        <TooltipContent side="bottom">切换侧栏</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger data-size="sm">
          <Search trigger="auto" />
          搜索
          <kbd className="kbd">⌘K</kbd>
        </TooltipTrigger>
        <TooltipContent side="top">打开命令面板</TooltipContent>
      </Tooltip>
    </div>
  );
}
