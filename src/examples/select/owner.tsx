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
import { Check, ChevronDown } from 'kubai-icons-react/line';

export const meta = {
  order: 1,
  label: '选择负责人',
  note: '勾号标记已选成员，指针或方向键高亮候选行；「未分配」不可选。',
};

const members = [
  { value: 'lin', label: '林知' },
  { value: 'chen', label: '陈默' },
  { value: 'zhou', label: '周野' },
] as const;

export default function SelectOwner({
  size = 'md', loop = true, readOnly = false, disabled = false,
}: {
  size?: 'md' | 'sm';
  loop?: boolean;
  readOnly?: boolean;
  disabled?: boolean;
}) {
  const [owner, setOwner] = useState('lin');

  return (
    <div className="field">
      <Select name="owner" value={owner} onValueChange={(next) => setOwner(next ?? '')}
        defaultOpen modal={false} loop={loop} readOnly={readOnly} disabled={disabled}>
        <div className="row">
          <SelectLabel>负责人</SelectLabel>
          <span className="field-hint">
            当前：{members.find((member) => member.value === owner)?.label ?? '未分配'}
          </span>
        </div>
        <div className="row">
          <SelectTrigger data-size={size}>
            <SelectValue placeholder="选择成员" />
            <ChevronDown trigger="auto" />
          </SelectTrigger>
        </div>
        <SelectContent side="bottom" align="start" sideOffset={8}>
          {members.map((member) => (
            <SelectItem key={member.value} value={member.value}>
              {member.label}
              <SelectItemIndicator><Check trigger="auto" /></SelectItemIndicator>
            </SelectItem>
          ))}
          <SelectSeparator />
          <SelectItem value="none" disabled>未分配</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
