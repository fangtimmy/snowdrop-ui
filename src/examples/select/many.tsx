import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@ui-sdk/react/select';
import { Check, ChevronDown } from 'kubai-icons-react/line';
import type { CSSProperties } from 'react';

export const meta = {
  order: 3,
  label: '成员很多',
  note: '十二个成员按项目列出，已选林知；吴桐已离开，行还在但不可选。',
};

const members: { value: string; label: string; disabled?: boolean }[] = [
  { value: 'ds-lin', label: '设计系统 · 林知' },
  { value: 'ds-chen', label: '设计系统 · 陈默' },
  { value: 'panel-chen', label: '发布面板 · 陈默' },
  { value: 'panel-zhou', label: '发布面板 · 周野' },
  { value: 'mobile-zhou', label: '移动端工作台 · 周野' },
  { value: 'mobile-lin', label: '移动端工作台 · 林知' },
  { value: 'handbook-lin', label: '手册改版 · 林知' },
  { value: 'handbook-chen', label: '手册改版 · 陈默' },
  { value: 'billing-chen', label: '计费后台 · 陈默' },
  { value: 'billing-zhou', label: '计费后台 · 周野' },
  { value: 'directory-wu', label: '成员目录 · 吴桐', disabled: true },
  { value: 'audit-wu', label: '审计日志 · 吴桐', disabled: true },
];

const frame: CSSProperties = { maxInlineSize: '320px' };

export default function SelectManyMembers() {
  return (
    <div className="stack" style={frame}>
      <div className="field">
        <Select name="assignee" defaultValue="ds-lin" items={members}>
          <SelectLabel>指派给</SelectLabel>
          <SelectTrigger>
            <SelectValue />
            <ChevronDown trigger="auto" />
          </SelectTrigger>
          <SelectContent sideOffset={8}>
            {members.map((member) => (
              <SelectItem
                key={member.value}
                value={member.value}
                label={member.label}
                disabled={member.disabled}
              >
                {member.label}
                <SelectItemIndicator>
                  <Check trigger="auto" />
                </SelectItemIndicator>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
