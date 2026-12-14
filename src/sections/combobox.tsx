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
import { useDemoState, Section, Demo, Snippet, labelOf, members, tags } from './parts';

/** The `combobox` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'combobox',
  group: '输入',
  order: 11,
  title: '组合框',
  note: '输入即筛选；值是列表中的选项，关闭时回到已选标签，而不是保留临时查询。',
};

export default function Demo_combobox() {
  const demo = useDemoState();
  const { saved, setSaved, dense, setDense, toolbarFilter, setToolbarFilter, view, setView, due, setDue, showDone, setShowDone, density, setDensity, owner, setOwner, page, setPage, action, setAction, saveNote, setSaveNote, toaster, indeterminate, notify } = demo;
  void saved; void setSaved; void dense; void setDense; void toolbarFilter; void setToolbarFilter;
  void view; void setView; void due; void setDue; void showDone; void setShowDone;
  void density; void setDensity; void owner; void setOwner; void page; void setPage;
  void action; void setAction; void saveNote; void setSaveNote; void toaster;
  void indeterminate; void notify;
  return (
    <>
          <Demo label="单选">
            <div className="combobox-demo">
              <Combobox name="assignee" defaultValue="lin" itemToLabel={(value) => labelOf(members, value)}>
                <div className="field">
                  <ComboboxLabel className="field-label">负责人</ComboboxLabel>
                  <div className="input-group">
                    <Search aria-hidden="true" />
                    <ComboboxInput className="input" placeholder="搜索成员…" />
                    <ComboboxTrigger className="input-action" aria-label="显示成员">
                      <ChevronDown aria-hidden="true" />
                    </ComboboxTrigger>
                  </div>
                  <span className="field-hint">↑ ↓ 移动，Enter 选择；Esc 回到已选值。</span>
                </div>
                <ComboboxContent>
                  <ComboboxEmpty>没有匹配的成员。</ComboboxEmpty>
                  <ComboboxList>
                    {members.map((member) => (
                      <ComboboxItem key={member.value} value={member.value} label={member.label}>
                        <ComboboxItemText />
                        <ComboboxItemIndicator><Check aria-hidden="true" /></ComboboxItemIndicator>
                      </ComboboxItem>
                    ))}
                  </ComboboxList>
                </ComboboxContent>
              </Combobox>
            </div>
          </Demo>
          <Demo label="多选">
            <div className="combobox-demo">
              <Combobox
                multiple
                name="tags"
                defaultValue={['design', 'docs']}
                itemToLabel={(value) => labelOf(tags, value)}
              >
                <div className="field">
                  <ComboboxLabel className="field-label">标签</ComboboxLabel>
                  <ComboboxChips>
                    <ComboboxValue>
                      {(state) => (state.value as string[]).map((value) => (
                        <ComboboxChip key={value} value={value}>
                          {labelOf(tags, value)}
                          <ComboboxChipRemove aria-label={`移除 ${labelOf(tags, value)}`}>
                            <X aria-hidden="true" />
                          </ComboboxChipRemove>
                        </ComboboxChip>
                      ))}
                    </ComboboxValue>
                    <ComboboxInput placeholder="添加标签…" />
                  </ComboboxChips>
                  <span className="field-hint">选择后继续留在列表；Backspace 删除最后一个。</span>
                </div>
                <ComboboxContent>
                  <ComboboxEmpty>没有匹配的标签。</ComboboxEmpty>
                  <ComboboxList>
                    {tags.map((tag) => (
                      <ComboboxItem key={tag.value} value={tag.value} label={tag.label}>
                        <ComboboxItemText />
                        <ComboboxItemIndicator><Check aria-hidden="true" /></ComboboxItemIndicator>
                      </ComboboxItem>
                    ))}
                  </ComboboxList>
                </ComboboxContent>
              </Combobox>
            </div>
          </Demo>
          <Snippet code={'<Combobox defaultValue="lin" itemToLabel={labelOf}>\n  <ComboboxLabel>负责人</ComboboxLabel>\n  <ComboboxInput placeholder="搜索成员…" />\n  <ComboboxContent>\n    <ComboboxEmpty>没有匹配的成员。</ComboboxEmpty>\n    <ComboboxList>\n      <ComboboxItem value="lin" label="林知">\n        <ComboboxItemText />\n        <ComboboxItemIndicator><Check aria-hidden="true" /></ComboboxItemIndicator>\n      </ComboboxItem>\n    </ComboboxList>\n  </ComboboxContent>\n</Combobox>'} />
        
    </>
  );
}
