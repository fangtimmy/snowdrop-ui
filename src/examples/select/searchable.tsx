import {
  Select,
  SelectContent,
  SelectEmpty,
  SelectInput,
  SelectItem,
  SelectItemIndicator,
  SelectLabel,
  SelectList,
  SelectTrigger,
  SelectValue,
} from '@ui-sdk/react/select';
import { Check, ChevronDown, Search } from 'kubai-icons-react/line';
import type { CSSProperties } from 'react';

export const meta = {
  order: 2,
  label: '可搜索',
  note: '成员多时在面板里过滤：输入只缩小候选，点中一行才改值；无关的查询给出空态。',
};

const members = [
  { value: 'lin', label: '林知', role: '设计系统' },
  { value: 'chen', label: '陈默', role: '发布面板' },
  { value: 'zhou', label: '周野', role: '移动端工作台' },
  { value: 'wu', label: '吴桐', role: '已离开', disabled: true },
];

const frame: CSSProperties = { maxInlineSize: '320px' };

export default function SelectSearchable({ disabled = false }: { disabled?: boolean }) {
  return (
    <div className="stack" style={frame}>
      <div className="field">
        <Select disabled={disabled} name="owner" defaultValue="lin" items={members}>
          <SelectLabel>负责人</SelectLabel>
          <SelectTrigger>
            <SelectValue />
            <ChevronDown trigger="auto" />
          </SelectTrigger>
          <SelectContent sideOffset={8}>
            <div className="input-group" data-variant="secondary">
              <Search trigger="auto" />
              <SelectInput className="input" aria-label="查找成员" placeholder="查找成员" />
            </div>
            <SelectEmpty>没有匹配的成员。</SelectEmpty>
            <SelectList>
              {members.map((member) => (
                <SelectItem key={member.value} value={member.value} label={member.label} disabled={member.disabled}>
                  {member.label}
                  <span className="field-hint">{member.role}</span>
                  <SelectItemIndicator><Check trigger="auto" /></SelectItemIndicator>
                </SelectItem>
              ))}
            </SelectList>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
