import { useState } from 'react';
import {
  Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxItemIndicator,
  ComboboxItemText, ComboboxLabel, ComboboxList, ComboboxTrigger,
} from '@ui-sdk/react/combobox';
import { Check, ChevronDown, Search } from 'lucide-react';

export const meta = {
  order: 1,
  label: '单选',
  note: '输入即筛选，值是列表里的选项；↑ ↓ 移动、Enter 选择，Esc 回到已选值。',
};

const members = [
  { value: 'lin', label: '林知' },
  { value: 'chen', label: '陈默' },
  { value: 'zhou', label: '周野' },
];

const labelOf = (value: string) => members.find((member) => member.value === value)?.label ?? value;

export default function ComboboxSingle() {
  const [field, setField] = useState<HTMLDivElement | null>(null);

  return (
    <div className="row">
      {/* The card wall photographs this example, so the list starts open. */}
      <Combobox name="assignee" defaultValue="lin" defaultOpen itemToLabel={labelOf}>
        <div className="field">
          <ComboboxLabel className="field-label">负责人</ComboboxLabel>
          <div className="input-group" ref={setField}>
            <Search aria-hidden="true" />
            <ComboboxInput className="input" placeholder="搜索成员…" />
            <ComboboxTrigger className="input-action" aria-label="显示成员">
              <ChevronDown aria-hidden="true" />
            </ComboboxTrigger>
          </div>
        </div>
        <ComboboxContent anchor={field} side="bottom" sideOffset={8}>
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
  );
}
