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

/** The `dialog` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'dialog',
  group: '结构',
  order: 15,
  title: '对话框',
  note: '只在需要确认或补充信息时打断；Dialog 可以点遮罩关闭，AlertDialog 必须明确回答，焦点都由 SDK 管理。',
};

export default function Demo_dialog() {
  const demo = useDemoState();
  const { saved, setSaved, dense, setDense, toolbarFilter, setToolbarFilter, view, setView, due, setDue, showDone, setShowDone, density, setDensity, owner, setOwner, page, setPage, action, setAction, saveNote, setSaveNote, toaster, indeterminate, notify } = demo;
  void saved; void setSaved; void dense; void setDense; void toolbarFilter; void setToolbarFilter;
  void view; void setView; void due; void setDue; void showDone; void setShowDone;
  void density; void setDensity; void owner; void setOwner; void page; void setPage;
  void action; void setAction; void saveNote; void setSaveNote; void toaster;
  void indeterminate; void notify;
  return (
    <>
          <Demo label="危险操作确认">
            <div className="row">
              <Dialog>
                <DialogTrigger data-variant="danger" data-size="sm">
                  <Trash2 aria-hidden="true" />
                  删除项目
                </DialogTrigger>
                <DialogBackdrop />
                <DialogContent>
                  <div>
                    <DialogTitle>删除「设计系统」？</DialogTitle>
                    <DialogDescription>项目会移入回收站，30 天后永久删除。此操作无法撤销。</DialogDescription>
                  </div>
                  <div className="dialog-actions">
                    <DialogClose data-variant="ghost">取消</DialogClose>
                    <DialogClose data-variant="danger">确认删除</DialogClose>
                  </div>
                </DialogContent>
              </Dialog>
              <span className="hint">Esc 或点击遮罩关闭，焦点回到触发按钮。</span>
            </div>
          </Demo>
          <Demo label="不可撤销的确认">
            <div className="row">
              <AlertDialog>
                <AlertDialogTrigger data-variant="danger" data-size="sm">
                  <Trash2 aria-hidden="true" />
                  删除工作区
                </AlertDialogTrigger>
                <AlertDialogBackdrop />
                <AlertDialogContent>
                  <div>
                    <AlertDialogTitle>删除「设计系统」工作区？</AlertDialogTitle>
                    <AlertDialogDescription>所有项目、成员和集成会永久删除。此操作无法撤销。</AlertDialogDescription>
                  </div>
                  <div className="dialog-actions">
                    <AlertDialogClose data-variant="ghost">取消</AlertDialogClose>
                    <AlertDialogClose
                      data-variant="danger"
                      value="confirm"
                      action={() => setAction('确认删除工作区')}
                    >
                      确认删除
                    </AlertDialogClose>
                  </div>
                </AlertDialogContent>
              </AlertDialog>
              <span className="hint">点击遮罩不会关闭；Esc 关闭并把焦点还给触发按钮。</span>
              <span className="hint">上一次：{action}</span>
            </div>
          </Demo>
          <Snippet code={'<Dialog>\n  <DialogTrigger data-variant="danger">删除项目</DialogTrigger>\n  <DialogBackdrop />\n  <DialogContent>\n    <DialogTitle>删除「设计系统」？</DialogTitle>\n    <DialogDescription>此操作无法撤销。</DialogDescription>\n    <DialogClose data-variant="danger">确认删除</DialogClose>\n  </DialogContent>\n</Dialog>'} />
          <Snippet code={'<AlertDialog>\n  <AlertDialogTrigger data-variant="danger">删除工作区</AlertDialogTrigger>\n  <AlertDialogBackdrop />\n  <AlertDialogContent>\n    <AlertDialogTitle>删除工作区？</AlertDialogTitle>\n    <AlertDialogDescription>此操作无法撤销。</AlertDialogDescription>\n    <AlertDialogClose data-variant="ghost">取消</AlertDialogClose>\n    <AlertDialogClose data-variant="danger" value="confirm">确认删除</AlertDialogClose>\n  </AlertDialogContent>\n</AlertDialog>'} />
        
    </>
  );
}
