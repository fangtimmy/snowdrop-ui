import { useState } from 'react';
import { Button } from '@ui-sdk/react/button';
import { Popover, PopoverClose, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from '@ui-sdk/react/popover';
import { Tooltip, TooltipContent, TooltipTrigger } from '@ui-sdk/react/tooltip';
import { Check, PanelLeft, Plus, Search, SlidersHorizontal } from 'lucide-react';
import { Demo, Snippet } from './parts';

/** The `overlays` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'overlays',
  group: '结构',
  order: 23,
  title: '浮层',
  note: '提示和面板都由 UI SDK 定位；按钮、焦点返回和关闭逻辑不再自己实现。',
};

export default function Demo_overlays() {
  const [dense, setDense] = useState(true);

  return (
    <>
          <Demo label="工具提示">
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
                  <kbd>⌘K</kbd>
                </TooltipTrigger>
                <TooltipContent side="top">打开命令面板</TooltipContent>
              </Tooltip>
            </div>
          </Demo>
          <Demo label="弹出面板">
            <div className="row">
              <Popover>
                <span className="popover-anchor" id="view-options-anchor">
                  <PopoverTrigger data-variant="primary" onMouseDown={(event) => {
                    // WebKit blurs the popup before click, which would immediately reopen it.
                    if (event.button === 0 && event.currentTarget.ariaExpanded === 'true') event.preventDefault();
                  }}>
                    <SlidersHorizontal aria-hidden="true" />
                    视图选项
                  </PopoverTrigger>
                </span>
                <PopoverContent anchor="#view-options-anchor" side="bottom" align="start">
                  <div>
                    <PopoverTitle>视图选项</PopoverTitle>
                    <PopoverDescription>调整列表密度，立即生效。</PopoverDescription>
                  </div>
                  <div className="popover-list">
                    <Button
                      data-variant="ghost"
                      data-size="sm"
                      aria-pressed={dense}
                      onClick={() => setDense(!dense)}
                    >
                      <Check aria-hidden="true" style={{ opacity: dense ? 1 : 0 }} />
                      紧凑行高
                    </Button>
                  </div>
                  <div className="popover-actions">
                    <PopoverClose data-variant="primary">完成</PopoverClose>
                  </div>
                </PopoverContent>
              </Popover>
              <span className="hint">当前：{dense ? '紧凑' : '舒适'}</span>
            </div>
          </Demo>
          <Snippet code={`import {
  Popover, PopoverClose, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger,
} from "@ui-sdk/react/popover";

export const ViewOptions = () => (
  <Popover>
    <PopoverTrigger data-variant="primary" onMouseDown={(event) => {
      if (event.button === 0 && event.currentTarget.ariaExpanded === "true") event.preventDefault();
    }}>视图选项</PopoverTrigger>
    <PopoverContent side="bottom" align="start">
      <PopoverTitle>视图选项</PopoverTitle>
      <PopoverDescription>当前按更新时间排序。</PopoverDescription>
      <PopoverClose>关闭</PopoverClose>
    </PopoverContent>
  </Popover>
);`} />
        
    </>
  );
}
