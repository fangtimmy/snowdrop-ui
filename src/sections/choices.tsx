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

/** The `choices` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'choices',
  group: '输入',
  order: 8,
  title: '选择控件',
  note: '原生与 SDK 的复选框和开关共用外观：复选框按住微缩，开关滑块向内拉长。',
};

export default function Demo_choices() {
  const demo = useDemoState();
  const { saved, setSaved, dense, setDense, toolbarFilter, setToolbarFilter, view, setView, due, setDue, showDone, setShowDone, density, setDensity, owner, setOwner, page, setPage, action, setAction, saveNote, setSaveNote, toaster, indeterminate, notify } = demo;
  void saved; void setSaved; void dense; void setDense; void toolbarFilter; void setToolbarFilter;
  void view; void setView; void due; void setDue; void showDone; void setShowDone;
  void density; void setDensity; void owner; void setOwner; void page; void setPage;
  void action; void setAction; void saveNote; void setSaveNote; void toaster;
  void indeterminate; void notify;
  return (
    <>
          <Demo label="复选">
            <div className="choice-stack">
              <label className="choice">
                <input className="checkbox" type="checkbox" defaultChecked />
                <span>在列表中显示图标</span>
              </label>
              <label className="choice">
                <input className="checkbox" type="checkbox" ref={indeterminate} />
                <span>选择全部成员</span>
              </label>
              <label className="choice">
                <input className="checkbox" type="checkbox" />
                <span>在卡片中显示摘要</span>
              </label>
              <label className="choice">
                <input className="checkbox" type="checkbox" disabled />
                <span>同步到团队（需要管理员）</span>
              </label>
            </div>
          </Demo>
          <Demo label="单选">
            <div className="choice-stack">
              {[
                ['comfortable', '舒适', '默认行高，适合阅读。'],
                ['compact', '紧凑', '一屏显示更多条目。'],
                ['detailed', '详细', '显示摘要和更新时间。'],
              ].map(([value, label, hint]) => (
                <label className="choice" key={value}>
                  <input className="radio" type="radio" name="density" value={value} defaultChecked={value === 'comfortable'} />
                  <span>
                    {label}
                    <span className="choice-hint">{hint}</span>
                  </span>
                </label>
              ))}
            </div>
          </Demo>
          <Demo label="开关">
            <div className="choice-stack">
              <label className="settings-row">
                <span className="settings-copy">
                  <span className="field-label">桌面通知</span>
                  <span className="field-hint">只在被提及时提醒。</span>
                </span>
                <input className="switch" type="checkbox" role="switch" defaultChecked />
              </label>
              <label className="settings-row">
                <span className="settings-copy">
                  <span className="field-label">自动归档</span>
                  <span className="field-hint">完成 30 天后收进归档。</span>
                </span>
                <input className="switch" type="checkbox" role="switch" />
              </label>
            </div>
          </Demo>
          <Demo label="SDK 选择控件">
            <div className="choice-stack">
              <label className="choice"><Checkbox defaultChecked><CheckboxIndicator /></Checkbox><span>显示日程</span></label>
              <label className="choice"><Checkbox defaultChecked="indeterminate"><CheckboxIndicator /></Checkbox><span>部分日历已选</span></label>
              <label className="settings-row"><span className="field-label">全天日程</span><Switch><SwitchThumb /></Switch></label>
            </div>
          </Demo>
          <Snippet code={'<label className="choice">\n  <input className="checkbox" type="checkbox" />\n  <span>在列表中显示图标</span>\n</label>\n\n<label className="settings-row">\n  <span className="settings-copy">\n    <span className="field-label">桌面通知</span>\n    <span className="field-hint">只在被提及时提醒。</span>\n  </span>\n  <input className="switch" type="checkbox" role="switch" />\n</label>'} />
        
    </>
  );
}
