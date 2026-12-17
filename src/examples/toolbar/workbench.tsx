import { useState } from 'react';
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from '@ui-sdk/react/menu';
import { Popover, PopoverClose, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from '@ui-sdk/react/popover';
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control';
import { Tooltip, TooltipContent, TooltipTrigger } from '@ui-sdk/react/tooltip';
import { MoreHorizontal, SidebarIcon, Plus, Sliders } from 'kubai-icons-react/line';

export const meta = {
  order: 1,
  label: '工作台工具栏',
  note: '图标按钮带提示、时间范围是分段控制、筛选和更多是浮层；一条操作带装下三组操作。',
};

const views = [
  { value: 'day', label: '日' },
  { value: 'week', label: '周' },
  { value: 'month', label: '月' },
];

export default function ToolbarWorkbench({
  fullWidth = false, showRange = true, disabled = false,
}: {
  fullWidth?: boolean;
  showRange?: boolean;
  disabled?: boolean;
}) {
  const [filter, setFilter] = useState(false);

  return (
    <div className="stack">
      {/* The region is the container the toolbar queries: without this wrapper the
          composition's `@container toolbar` rule can never match, because the
          nearest container is the page's list column. */}
      <div className="toolbar-region">
        <div className="toolbar" data-block={fullWidth || undefined} role="toolbar" aria-label="工作台工具栏">
          <div className="toolbar-group">
            <Tooltip>
              <TooltipTrigger disabled={disabled} data-variant="ghost" data-size="icon" aria-label="新建项目">
                <Plus trigger="auto" />
              </TooltipTrigger>
              <TooltipContent>新建项目</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger disabled={disabled} data-variant="ghost" data-size="icon" aria-label="切换侧栏">
                <SidebarIcon trigger="auto" />
              </TooltipTrigger>
              <TooltipContent>切换侧栏</TooltipContent>
            </Tooltip>
          </div>
          {showRange && (
            <div className="toolbar-group">
              <span className="toolbar-separator" role="separator" aria-orientation="vertical" />
              <SegmentedControl disabled={disabled} defaultValue="week" aria-label="时间范围">
                <SegmentedControlIndicator />
                {views.map(({ value, label }) => (
                  <SegmentedControlItem key={value} value={value}>{label}</SegmentedControlItem>
                ))}
              </SegmentedControl>
            </div>
          )}
          <div className="toolbar-group">
            <span className="toolbar-separator" role="separator" aria-orientation="vertical" />
            <Popover>
              <PopoverTrigger disabled={disabled} data-variant="ghost" data-size="icon" aria-label="筛选">
                <Sliders trigger="auto" />
              </PopoverTrigger>
              <PopoverContent side="bottom" align="end">
                <PopoverTitle>筛选</PopoverTitle>
                <PopoverDescription>勾选后立刻应用到工具栏下方的预览。</PopoverDescription>
                <label className="choice">
                  <input className="checkbox" type="checkbox" checked={filter} onChange={(event) => setFilter(event.target.checked)} />
                  <span>只看我负责的项目</span>
                </label>
                <PopoverClose data-variant="ghost" data-size="sm">完成</PopoverClose>
              </PopoverContent>
            </Popover>
            <Menu>
              <MenuTrigger disabled={disabled} data-variant="ghost" data-size="icon" aria-label="更多操作">
                <MoreHorizontal trigger="auto" />
              </MenuTrigger>
              <MenuContent side="bottom" align="end">
                <MenuItem value="export">导出</MenuItem>
                <MenuItem value="duplicate">创建副本</MenuItem>
                <MenuSeparator />
                <MenuItem value="delete" destructive>删除</MenuItem>
              </MenuContent>
            </Menu>
          </div>
        </div>
      </div>
      <p className="field-hint" role="status">{filter ? '已筛选：我负责的项目' : '当前显示全部项目'}</p>
    </div>
  );
}
