import { useState } from 'react';
import { Button } from '@ui-sdk/react/button';
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from '@ui-sdk/react/popover';
import { Check, Sliders } from 'kubai-icons-react/line';

export const meta = {
  order: 1,
  label: '弹出面板',
  note: '面板一开始就打开；按下「紧凑行高」时勾随之出现，面板不会因此移动。',
};

export default function OverlayViewOptions({
  align = 'start', sideOffset = 4, showIcon = true,
}: {
  align?: 'start' | 'center' | 'end';
  sideOffset?: 4 | 8 | 12;
  showIcon?: boolean;
}) {
  const [dense, setDense] = useState(true);

  return (
    <div className="stack">
      <span className="field-hint">当前：{dense ? '紧凑' : '舒适'}</span>
      <span className="popover-anchor" id="view-options-anchor">
        <Popover defaultOpen>
          <PopoverTrigger
            data-variant="primary"
            onMouseDown={(event) => {
              // WebKit blurs the popup before click, which would immediately reopen it.
              if (event.button === 0 && event.currentTarget.ariaExpanded === 'true') event.preventDefault();
            }}
          >
            {showIcon && <Sliders trigger="auto" />}
            视图选项
          </PopoverTrigger>
          <PopoverContent anchor="#view-options-anchor" side="bottom" align={align} sideOffset={sideOffset}>
            <div>
              <PopoverTitle>视图选项</PopoverTitle>
              <PopoverDescription>调整列表密度，立即生效。</PopoverDescription>
            </div>
            <div className="spread">
              <Button
                data-variant="ghost"
                data-size="sm"
                aria-pressed={dense}
                onClick={() => setDense(!dense)}
              >
                {dense && <Check trigger="auto" />}
                紧凑行高
              </Button>
              <PopoverClose data-variant="primary">完成</PopoverClose>
            </div>
          </PopoverContent>
        </Popover>
      </span>
    </div>
  );
}
