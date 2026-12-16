import { useState } from 'react';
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
import { Check, ChevronDown } from 'lucide-react';

export const meta = {
  order: 1,
  label: '选择负责人',
  note: '列表用 defaultOpen 摊开、modal={false} 让旁边的东西照样能点；勾号是已选值，指针经过的行是灰底高亮，未分配的成员禁用。',
};

const members = [
  { value: 'lin', label: '林知' },
  { value: 'chen', label: '陈默' },
  { value: 'zhou', label: '周野' },
] as const;

export default function SelectOwner() {
  const [owner, setOwner] = useState('lin');

  return (
    <div className="field">
      <Select name="owner" value={owner} onValueChange={(next) => setOwner(next ?? '')} defaultOpen modal={false}>
        <SelectLabel>负责人</SelectLabel>
        <span className="popover-anchor" id="owner-anchor">
          <SelectTrigger>
            <SelectValue placeholder="选择成员" />
            <ChevronDown aria-hidden="true" />
          </SelectTrigger>
        </span>
        <SelectContent anchor="#owner-anchor" side="bottom" align="start">
          {members.map((member) => (
            <SelectItem key={member.value} value={member.value}>
              {member.label}
              <SelectItemIndicator><Check aria-hidden="true" /></SelectItemIndicator>
            </SelectItem>
          ))}
          <SelectSeparator />
          <SelectItem value="none" disabled>未分配</SelectItem>
        </SelectContent>
      </Select>
      <span className="field-hint">
        当前：{members.find((member) => member.value === owner)?.label ?? '未分配'}
      </span>
    </div>
  );
}
