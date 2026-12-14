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
import { useDemoState, Section, Demo, Snippet, commandLabels } from './parts';

/** The `command` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'command',
  group: '输入',
  order: 12,
  title: '命令',
  note: '常驻的搜索框加动作列表；输入筛选，↑ ↓ 移动，Enter 执行。放进对话框就是命令面板。',
};

export default function Demo_command() {
  const demo = useDemoState();
  const { saved, setSaved, dense, setDense, toolbarFilter, setToolbarFilter, view, setView, due, setDue, showDone, setShowDone, density, setDensity, owner, setOwner, page, setPage, action, setAction, saveNote, setSaveNote, toaster, indeterminate, notify } = demo;
  void saved; void setSaved; void dense; void setDense; void toolbarFilter; void setToolbarFilter;
  void view; void setView; void due; void setDue; void showDone; void setShowDone;
  void density; void setDensity; void owner; void setOwner; void page; void setPage;
  void action; void setAction; void saveNote; void setSaveNote; void toaster;
  void indeterminate; void notify;
  return (
    <>
          <Demo label="项目命令">
            <div className="command-demo">
              <Command onAction={(value) => setAction(commandLabels[value] ?? value)}>
                <div className="command-search">
                  <Search aria-hidden="true" />
                  <CommandInput aria-label="搜索命令" placeholder="搜索命令…" />
                </div>
                <CommandEmpty>没有匹配的命令。</CommandEmpty>
                <CommandList>
                  <CommandGroup>
                    <CommandGroupLabel>项目</CommandGroupLabel>
                    <CommandItem value="new-project" shortcut="mod+n">
                      <CommandItemIcon><Plus aria-hidden="true" /></CommandItemIcon>
                      <span>新建项目</span>
                      <CommandShortcut />
                    </CommandItem>
                    <CommandItem value="settings" shortcut="mod+,">
                      <CommandItemIcon><SlidersHorizontal aria-hidden="true" /></CommandItemIcon>
                      <span>打开设置</span>
                      <CommandShortcut />
                    </CommandItem>
                  </CommandGroup>
                  <CommandSeparator />
                  <CommandGroup>
                    <CommandGroupLabel>操作</CommandGroupLabel>
                    <CommandItem value="copy-link" shortcut="mod+shift+c">
                      <CommandItemIcon><Link2 aria-hidden="true" /></CommandItemIcon>
                      <span>复制链接</span>
                      <CommandShortcut />
                    </CommandItem>
                    <CommandItem value="delete">
                      <CommandItemIcon><Trash2 aria-hidden="true" /></CommandItemIcon>
                      <span>删除项目</span>
                    </CommandItem>
                  </CommandGroup>
                </CommandList>
              </Command>
              <span className="hint">上一次：{action}</span>
            </div>
          </Demo>
          <Snippet code={'<Command onAction={(value) => run(value)}>\n  <div className="command-search">\n    <Search aria-hidden="true" />\n    <CommandInput aria-label="搜索命令" placeholder="搜索命令…" />\n  </div>\n  <CommandEmpty>没有匹配的命令。</CommandEmpty>\n  <CommandList>\n    <CommandGroup>\n      <CommandGroupLabel>项目</CommandGroupLabel>\n      <CommandItem value="new-project" shortcut="mod+n">\n        <CommandItemIcon><Plus aria-hidden="true" /></CommandItemIcon>\n        <span>新建项目</span>\n        <CommandShortcut />\n      </CommandItem>\n    </CommandGroup>\n  </CommandList>\n</Command>'} />
        
    </>
  );
}
