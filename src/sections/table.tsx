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
import { useDemoState, Section, Demo, Snippet, projects } from './parts';

/** The `table` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'table',
  group: '反馈与数据',
  order: 25,
  title: '表格',
  note: '原生 table 语义；行高、密度和选中态由 CSS 决定，表头在滚动容器内吸附。',
};

export default function Demo_table() {
  const demo = useDemoState();
  const { saved, setSaved, dense, setDense, toolbarFilter, setToolbarFilter, view, setView, due, setDue, showDone, setShowDone, density, setDensity, owner, setOwner, page, setPage, action, setAction, saveNote, setSaveNote, toaster, indeterminate, notify } = demo;
  void saved; void setSaved; void dense; void setDense; void toolbarFilter; void setToolbarFilter;
  void view; void setView; void due; void setDue; void showDone; void setShowDone;
  void density; void setDensity; void owner; void setOwner; void page; void setPage;
  void action; void setAction; void saveNote; void setSaveNote; void toaster;
  void indeterminate; void notify;
  return (
    <>
          <Demo label="项目列表">
            <div className="table-toolbar">
              <span className="hint">勾选行即选中；滚动时表头保持可见。</span>
              <SegmentedControl
                value={density}
                onValueChange={(next) => next && setDensity(next)}
                aria-label="表格密度"
              >
                <SegmentedControlIndicator />
                <SegmentedControlItem value="comfortable">舒适</SegmentedControlItem>
                <SegmentedControlItem value="compact">紧凑</SegmentedControlItem>
              </SegmentedControl>
            </div>
            <div className="table-frame table-demo">
              <table className="table" data-density={density === 'compact' ? 'compact' : undefined} data-sticky>
                <caption className="visually-hidden">项目列表</caption>
                <thead>
                  <tr>
                    <th scope="col" className="table-check"><span className="visually-hidden">选择</span></th>
                    <th scope="col">项目</th>
                    <th scope="col">状态</th>
                    <th scope="col">负责人</th>
                    <th scope="col">更新</th>
                    <th scope="col" className="table-num">预算（元）</th>
                    <th scope="col" className="table-actions"><span className="visually-hidden">操作</span></th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map(({ name, owner, status, tone, updated, budget, selected }, index) => (
                    <tr key={name}>
                      <td className="table-check">
                        <input className="checkbox" type="checkbox" aria-label={`选择${name}`} defaultChecked={selected} />
                      </td>
                      <td>{name}</td>
                      <td><span className="badge" data-tone={tone}>{status}</span></td>
                      <td>
                        <span className="person">
                          <Avatar data-size="sm"><AvatarFallback>{owner.slice(0, 1)}</AvatarFallback></Avatar>
                          {owner}
                        </span>
                      </td>
                      <td><span className="hint">{updated}</span></td>
                      <td className="table-num">{budget}</td>
                      <td className="table-actions">
                        <span className="popover-anchor" id={`project-menu-${index}`}>
                          <Menu>
                            <MenuTrigger data-variant="ghost" data-size="icon-sm" aria-label={`${name}的操作`}>
                              <Ellipsis aria-hidden="true" />
                            </MenuTrigger>
                            <MenuContent anchor={`#project-menu-${index}`} side="bottom" align="end">
                              <MenuItem value="open" onSelect={() => setAction(`打开 ${name}`)}>打开</MenuItem>
                              <MenuItem value="duplicate" onSelect={() => setAction(`创建副本 ${name}`)}>创建副本</MenuItem>
                              <MenuSeparator />
                              <MenuItem value="delete" destructive onSelect={() => setAction(`删除 ${name}`)}>删除</MenuItem>
                            </MenuContent>
                          </Menu>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td colSpan={5}>共 {projects.length} 个项目</td>
                    <td className="table-num">250,900</td>
                    <td />
                  </tr>
                </tfoot>
              </table>
            </div>
          </Demo>
          <Snippet code={'<div className="table-frame">\n  <table className="table" data-sticky>\n    <caption className="visually-hidden">项目列表</caption>\n    <thead>\n      <tr>\n        <th scope="col" className="table-check">…</th>\n        <th scope="col">项目</th>\n        <th scope="col" className="table-num">预算</th>\n        <th scope="col" className="table-actions">…</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr>\n        <td className="table-check"><input className="checkbox" type="checkbox" aria-label="选择设计系统" /></td>\n        <td>设计系统</td>\n        <td className="table-num">48,000</td>\n        <td className="table-actions">…</td>\n      </tr>\n    </tbody>\n  </table>\n</div>'} />
        
    </>
  );
}
