import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Accordion, AccordionHeader, AccordionItem, AccordionPanel, AccordionTrigger } from '@ui-sdk/react/accordion';
import { AlertDialog, AlertDialogBackdrop, AlertDialogClose, AlertDialogContent, AlertDialogDescription, AlertDialogTitle, AlertDialogTrigger } from '@ui-sdk/react/alert-dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@ui-sdk/react/avatar';
import { Button } from '@ui-sdk/react/button';
import { Calendar } from '@ui-sdk/react/calendar';
import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox';
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible';
import {
  Combobox,
  ComboboxChip,
  ComboboxChipRemove,
  ComboboxChips,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxItemText,
  ComboboxLabel,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
} from '@ui-sdk/react/combobox';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandItemIcon,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '@ui-sdk/react/command';
import {
  CalendarDay,
  CalendarGrid,
  CalendarHeading,
  CalendarNext,
  CalendarPrevious,
  CalendarWeekday,
  CalendarWeekdays,
  CalendarWeeks,
  DatePicker,
  DatePickerContent,
  DatePickerInput,
  DatePickerTrigger,
} from '@ui-sdk/react/date-picker';
import { DateInput } from '@ui-sdk/react/date-input';
import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@ui-sdk/react/dialog';
import { Field, FieldDescription, FieldLabel } from '@ui-sdk/react/field';
import { Input, InputClear, InputGroup } from '@ui-sdk/react/input';
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuItemIndicator,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuTrigger,
} from '@ui-sdk/react/menu';
import { Popover, PopoverClose, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from '@ui-sdk/react/popover';
import {
  Pagination,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationList,
  PaginationNext,
  PaginationPrevious,
} from '@ui-sdk/react/pagination';
import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } from '@ui-sdk/react/progress';
import { Resizable, ResizableHandle, ResizablePanel, createResizableController } from '@ui-sdk/react/resizable';
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@ui-sdk/react/select';
import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack, SliderValue } from '@ui-sdk/react/slider';
import { Switch, SwitchThumb } from '@ui-sdk/react/switch';
import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from '@ui-sdk/react/tabs';
import { Textarea } from '@ui-sdk/react/textarea';
import { TimeInput } from '@ui-sdk/react/time-input';
import { Toast, ToastAction, ToastClose, ToastDescription, ToastRegion, ToastTitle, createToaster } from '@ui-sdk/react/toast';
import { Tooltip, TooltipContent, TooltipTrigger } from '@ui-sdk/react/tooltip';
import {
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  Copy,
  CircleX,
  Ellipsis,
  Info,
  Link2,
  LayoutGrid,
  Moon,
  PanelLeft,
  Pencil,
  Plus,
  Search,
  SlidersHorizontal,
  Sun,
  Trash2,
  TriangleAlert,
  X,
} from 'lucide-react';

import { Code } from '../docs/Code';
import { useDemoState, Section, Demo, Snippet } from './parts';

/** The `overlays` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'overlays',
  group: '结构',
  order: 14,
  title: '浮层',
  note: '提示和面板都由 UI SDK 定位；按钮、焦点返回和关闭逻辑不再自己实现。',
};

export default function Demo_overlays() {
  const demo = useDemoState();
  const { saved, setSaved, dense, setDense, toolbarFilter, setToolbarFilter, view, setView, due, setDue, showDone, setShowDone, density, setDensity, owner, setOwner, page, setPage, action, setAction, saveNote, setSaveNote, toaster, indeterminate, notify } = demo;
  void saved; void setSaved; void dense; void setDense; void toolbarFilter; void setToolbarFilter;
  void view; void setView; void due; void setDue; void showDone; void setShowDone;
  void density; void setDensity; void owner; void setOwner; void page; void setPage;
  void action; void setAction; void saveNote; void setSaveNote; void toaster;
  void indeterminate; void notify;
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
                  <PopoverTrigger data-variant="primary">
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
          <Snippet code={'<Popover>\n  <span className="popover-anchor" id="options">\n    <PopoverTrigger data-variant="primary">视图选项</PopoverTrigger>\n  </span>\n  <PopoverContent anchor="#options" side="bottom" align="start">\n    <PopoverTitle>视图选项</PopoverTitle>\n    <PopoverDescription>调整列表密度。</PopoverDescription>\n    <PopoverClose data-variant="primary">完成</PopoverClose>\n  </PopoverContent>\n</Popover>'} />
        
    </>
  );
}
