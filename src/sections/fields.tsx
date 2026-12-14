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
import { Demo, Section, Snippet, useDemoState } from './parts';

/** The `fields` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'fields',
  group: '输入',
  order: 7,
  title: '表单字段',
  note: '标签、说明和错误各就各位；输入框保持 32px 高，和按钮对齐。',
};

export default function Demo_fields() {
  const demo = useDemoState();
  const { save, saved, setSaved, dense, setDense, toolbarFilter, setToolbarFilter, view, setView, due, setDue, showDone, setShowDone, density, setDensity, owner, setOwner, page, setPage, action, setAction, saveNote, setSaveNote, toaster, indeterminate, notify } = demo;
  void saved; void setSaved; void dense; void setDense; void toolbarFilter; void setToolbarFilter;
  void view; void setView; void due; void setDue; void showDone; void setShowDone;
  void density; void setDensity; void owner; void setOwner; void page; void setPage;
  void action; void setAction; void saveNote; void setSaveNote; void toaster;
  void indeterminate; void notify;
  return (
    <>
          <Demo label="文本与输入组">
            <div className="form-grid">
              <label className="field">
                <span className="field-label">项目名称</span>
                <input className="input" name="projectName" defaultValue="设计系统" />
                <span className="field-hint">显示在侧栏和页面标题上。</span>
              </label>
              <Field>
                <FieldLabel>查找项目</FieldLabel>
                <InputGroup>
                  <Search aria-hidden="true" />
                  <Input placeholder="名称、标识或链接" />
                  <InputClear aria-label="清除"><X aria-hidden="true" /></InputClear>
                </InputGroup>
                <FieldDescription>输入后可直接清除。</FieldDescription>
              </Field>
              <label className="field">
                <span className="field-label">备注</span>
                <Textarea placeholder="补充上下文，方便团队接手。" rows={3} />
              </label>
              <label className="field">
                <span className="field-row">
                  <span className="field-label">通知邮箱</span>
                  <span className="badge" data-variant="outline" data-tone="warning">未验证</span>
                </span>
                <input className="input" defaultValue="hello@" aria-invalid="true" aria-describedby="email-error" />
                <span className="field-error" id="email-error">请输入有效的邮箱地址。</span>
              </label>
              <label className="field">
                <span className="field-label">项目地址</span>
                <span className="input-group">
                  <span className="input-addon">app.example.com/</span>
                  <input className="input" defaultValue="snowdrop-ui" aria-label="项目路径" />
                  <span className="input-addon">.json</span>
                </span>
                <span className="field-hint">前后缀只说明格式，不进入输入值。</span>
              </label>
            </div>
          </Demo>
          <Demo label="SDK 分段日期和时间">
            <div className="form-grid">
              <Field>
                <FieldLabel>计划日期</FieldLabel>
                <DateInput locale="zh-CN" defaultValue="2026-11-21" />
              </Field>
              <Field>
                <FieldLabel>开始时间</FieldLabel>
                <TimeInput locale="zh-CN" defaultValue="09:30" />
              </Field>
              <Field>
                <FieldLabel>最早可预约时间</FieldLabel>
                <TimeInput locale="zh-CN" defaultValue="08:00" min="09:00" />
                <FieldDescription>早于 09:00 时提示错误。</FieldDescription>
              </Field>
            </div>
          </Demo>
          <Demo label="设置面板">
            <form className="panel panel-form" onSubmit={save} onReset={() => setSaveNote(null)}>
              <div className="panel-head">
                <div>
                  <h3 className="panel-title">工作区设置</h3>
                  <p className="panel-description">这些值会随项目保存。</p>
                </div>
              </div>
              <div className="panel-body">
                <label className="field">
                  <span className="field-label">项目名称</span>
                  <input className="input" name="projectName" defaultValue="设计系统" required />
                </label>
                <fieldset className="field-plain">
                  <legend className="field-label">默认视图</legend>
                  <div className="choice-stack">
                    <label className="choice">
                      <input className="radio" type="radio" name="view" value="board" defaultChecked />
                      <span>看板</span>
                    </label>
                    <label className="choice">
                      <input className="radio" type="radio" name="view" value="list" />
                      <span>列表</span>
                    </label>
                  </div>
                </fieldset>
                <label className="settings-row">
                  <span className="settings-copy">
                    <span className="field-label">紧凑行高</span>
                    <span className="field-hint">在列表中显示更多条目。</span>
                  </span>
                  <input className="switch" type="checkbox" role="switch" name="compact" defaultChecked />
                </label>
              </div>
              <div className="panel-footer">
                <Button type="reset" data-variant="ghost" data-size="sm">重置</Button>
                <Button type="submit" data-variant="primary" data-size="sm">保存设置</Button>
              </div>
            </form>
            {saveNote && <p className="save-note" role="status">{saveNote}</p>}
          </Demo>
          <Snippet code={'<label className="field">\n  <span className="field-label">项目名称</span>\n  <input className="input" name="projectName" />\n  <span className="field-hint">显示在侧栏和页面标题上。</span>\n</label>'} />
        
    </>
  );
}
