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

/** The `panels` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'panels',
  group: '结构',
  order: 19,
  title: '面板与设置',
  note: '一组相关内容放在带边界的面板里；头部、主体和底栏各自承担固定位置。',
};

export default function Demo_panels() {
  const demo = useDemoState();
  const { saved, setSaved, dense, setDense, toolbarFilter, setToolbarFilter, view, setView, due, setDue, showDone, setShowDone, density, setDensity, owner, setOwner, page, setPage, action, setAction, saveNote, setSaveNote, toaster, indeterminate, notify } = demo;
  void saved; void setSaved; void dense; void setDense; void toolbarFilter; void setToolbarFilter;
  void view; void setView; void due; void setDue; void showDone; void setShowDone;
  void density; void setDensity; void owner; void setOwner; void page; void setPage;
  void action; void setAction; void saveNote; void setSaveNote; void toaster;
  void indeterminate; void notify;
  return (
    <>
          <Demo label="概览面板">
            <div className="panel panel-demo">
              <div className="panel-head">
                <div>
                  <h3 className="panel-title">设计系统</h3>
                  <p className="panel-description">12 个项目 · 4 位成员 · 今天 10:24 更新</p>
                </div>
                <div className="panel-actions">
                  <Button data-size="sm" data-variant="ghost">分享</Button>
                  <Button data-size="sm">管理</Button>
                </div>
              </div>
              <div className="panel-body">
                <div className="row">
                  <span className="badge" data-tone="success">已发布</span>
                  <span className="badge">内部</span>
                  <span className="badge" data-variant="outline">v0.8.0</span>
                </div>
              </div>
              <div className="panel-footer">
                <span className="hint">3 位成员正在查看</span>
                <Button data-variant="primary" data-size="sm">打开项目</Button>
              </div>
            </div>
          </Demo>
          <Demo label="设置列表">
            <div className="panel panel-demo">
              <div className="panel-head">
                <div>
                  <h3 className="panel-title">通知</h3>
                  <p className="panel-description">选择哪些事件会提醒你。</p>
                </div>
              </div>
              <div className="panel-body">
                <div className="settings-list">
                  <label className="settings-row">
                    <span className="settings-copy">
                      <span className="field-label">桌面通知</span>
                      <span className="field-hint">只在被提及时提醒。</span>
                    </span>
                    <input className="switch" type="checkbox" role="switch" defaultChecked />
                  </label>
                  <label className="settings-row">
                    <span className="settings-copy">
                      <span className="field-label">每周摘要</span>
                      <span className="field-hint">周一早上发送上周活动。</span>
                    </span>
                    <input className="switch" type="checkbox" role="switch" />
                  </label>
                </div>
              </div>
              <div className="panel-footer">
                <Button data-size="sm" data-variant="ghost">恢复默认</Button>
                <Button data-size="sm" data-variant="primary">保存通知</Button>
              </div>
            </div>
          </Demo>
          <Snippet code={'<div className="panel">\n  <div className="panel-head">\n    <div>\n      <h3 className="panel-title">通知</h3>\n      <p className="panel-description">选择哪些事件会提醒你。</p>\n    </div>\n  </div>\n  <div className="panel-body">\n    <div className="settings-list">\n      <label className="settings-row">\n        <span className="settings-copy">\n          <span className="field-label">桌面通知</span>\n          <span className="field-hint">只在被提及时提醒。</span>\n        </span>\n        <input className="switch" type="checkbox" role="switch" />\n      </label>\n    </div>\n  </div>\n  <div className="panel-footer">\n    <Button data-size="sm" data-variant="primary">保存</Button>\n  </div>\n</div>'} />
        
    </>
  );
}
