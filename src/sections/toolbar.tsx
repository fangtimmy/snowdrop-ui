import { Button } from '@ui-sdk/react/button';
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from '@ui-sdk/react/menu';
import { Popover, PopoverClose, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from '@ui-sdk/react/popover';
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control';
import { Tooltip, TooltipContent, TooltipTrigger } from '@ui-sdk/react/tooltip';
import { Ellipsis, PanelLeft, Plus, SlidersHorizontal } from 'lucide-react';
import { Demo, Snippet, useDemoState, views } from './parts';


/** The `toolbar` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'toolbar',
  group: '动作',
  order: 5,
  title: '工具栏',
  note: '一排 32px 控件组成的操作带：图标按钮、分段控制和浮层共用一套外观与交互。',
};

export default function Demo_toolbar() {
  const demo = useDemoState();
  const { toolbarFilterDraft, setToolbarFilterDraft, saved, setSaved, dense, setDense, toolbarFilter, setToolbarFilter, view, setView, due, setDue, showDone, setShowDone, density, setDensity, owner, setOwner, page, setPage, action, setAction, saveNote, setSaveNote, toaster, indeterminate, notify } = demo;
  void saved; void setSaved; void dense; void setDense; void toolbarFilter; void setToolbarFilter;
  void view; void setView; void due; void setDue; void showDone; void setShowDone;
  void density; void setDensity; void owner; void setOwner; void page; void setPage;
  void action; void setAction; void saveNote; void setSaveNote; void toaster;
  void indeterminate; void notify;
  return (
    <>
          <Demo label="工作台工具栏" bodyClassName="toolbar-region">
            <div className="toolbar" role="toolbar" aria-label="工作台工具栏">
              <div className="toolbar-group">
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
                  <TooltipContent>切换侧栏</TooltipContent>
                </Tooltip>
              </div>
              <div className="toolbar-group">
                <span className="toolbar-separator" role="separator" aria-orientation="vertical" />
                <SegmentedControl defaultValue="week" aria-label="时间范围">
                  <SegmentedControlIndicator />
                  {views.map(([value, label]) => (
                    <SegmentedControlItem key={value} value={value}>{label}</SegmentedControlItem>
                  ))}
                </SegmentedControl>
              </div>
              <div className="toolbar-group">
                <span className="toolbar-separator" role="separator" aria-orientation="vertical" />
                <Popover onOpenChange={(open) => { if (open) setToolbarFilterDraft(toolbarFilter); }}>
                  <span className="popover-anchor" id="filter-anchor">
                    <PopoverTrigger data-variant="ghost" data-size="icon" aria-label="筛选">
                      <SlidersHorizontal aria-hidden="true" />
                    </PopoverTrigger>
                  </span>
                  <PopoverContent anchor="#filter-anchor" side="bottom" align="end">
                    <PopoverTitle>筛选</PopoverTitle>
                    <PopoverDescription>选择筛选条件，再应用到工具栏预览。</PopoverDescription>
                    <label className="choice">
                      <input className="checkbox" type="checkbox" checked={toolbarFilterDraft} onChange={(event) => setToolbarFilterDraft(event.target.checked)} />
                      <span>只看我负责的项目</span>
                    </label>
                    <div className="popover-actions">
                      <PopoverClose data-variant="ghost">取消</PopoverClose>
                      <PopoverClose data-variant="primary" onClick={() => setToolbarFilter(toolbarFilterDraft)}>应用</PopoverClose>
                    </div>
                  </PopoverContent>
                </Popover>
                <span className="popover-anchor" id="toolbar-more">
                  <Menu>
                    <MenuTrigger data-variant="ghost" data-size="icon" aria-label="更多操作">
                      <Ellipsis aria-hidden="true" />
                    </MenuTrigger>
                    <MenuContent anchor="#toolbar-more" side="bottom" align="end">
                      <MenuItem value="export" onSelect={() => setAction('导出')}>导出</MenuItem>
                      <MenuItem value="duplicate" onSelect={() => setAction('创建副本')}>创建副本</MenuItem>
                      <MenuSeparator />
                      <MenuItem value="delete" destructive onSelect={() => setAction('删除')}>删除</MenuItem>
                    </MenuContent>
                  </Menu>
                </span>
              </div>
            </div>
            <p className="hint" role="status">{toolbarFilter ? '已筛选：我负责的项目' : '当前显示全部项目'}</p>
          </Demo>
          <Demo label="撑满宽度并保留主操作" bodyClassName="toolbar-region">
            <div className="toolbar" data-block role="toolbar" aria-label="项目工具栏">
              <div className="toolbar-group">
                <Button data-variant="ghost" data-size="sm">概览</Button>
                <Button data-variant="ghost" data-size="sm">成员</Button>
                <span className="toolbar-separator" role="separator" aria-orientation="vertical" />
              </div>
              <span className="toolbar-spacer" />
              <div className="toolbar-group">
                <Button data-size="sm" onClick={() => setAction('邀请成员')}>邀请成员</Button>
                <Button data-variant="primary" data-size="sm" onClick={() => setAction('发布')}>发布</Button>
              </div>
            </div>
          </Demo>
          <Snippet code={'<div className="toolbar-region">\n  <div className="toolbar" role="toolbar" aria-label="工作台工具栏">\n    <div className="toolbar-group">\n      <Button data-variant="ghost" data-size="icon" aria-label="新建项目">…</Button>\n    </div>\n    <div className="toolbar-group">\n      <span className="toolbar-separator" role="separator" aria-orientation="vertical" />\n      <SegmentedControl …>…</SegmentedControl>\n    </div>\n  </div>\n</div>'} />
        
    </>
  );
}
