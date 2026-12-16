import { useState } from 'react';
import {
  Autocomplete,
  AutocompleteClear,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteItemText,
  AutocompleteLabel,
  AutocompleteList,
  AutocompleteSeparator,
  AutocompleteTrigger,
} from '@ui-sdk/react/autocomplete';
import { ChevronDown, X } from 'lucide-react';

export const meta = {
  order: 1,
  label: '指派给 · 分组建议',
  note: '近期合作过的排在前面：五个成员分成两段，是同一个池子，输入之后两段一起收窄；输完直接回车即可指派。',
};

// The five members are one pool split in two, so a group is a real section of
// the list and typing narrows both instead of repeating a name twice.
const members = [
  { value: 'lin', label: '林知' },
  { value: 'chen', label: '陈默' },
  { value: 'zhou', label: '周野' },
  { value: 'wu', label: '吴桐' },
  { value: 'zhao', label: '赵岚' },
];

const recentValues = ['lin', 'chen', 'zhou'];
const recent = members.filter((member) => recentValues.includes(member.value));
const others = members.filter((member) => !recentValues.includes(member.value));

export default function AutocompleteGroups() {
  const [field, setField] = useState<HTMLDivElement | null>(null);

  return (
    <Autocomplete name="assignee" defaultOpen>
      <div className="field" style={{ maxInlineSize: '20rem', alignSelf: 'start' }}>
        <AutocompleteLabel>指派给</AutocompleteLabel>
        <div className="input-group" ref={setField}>
          <AutocompleteInput className="input" placeholder="搜索成员…" />
          <AutocompleteClear className="input-action" aria-label="清除负责人">
            <X aria-hidden="true" />
          </AutocompleteClear>
          <AutocompleteTrigger className="input-action" aria-label="显示成员">
            <ChevronDown aria-hidden="true" />
          </AutocompleteTrigger>
        </div>
        <AutocompleteContent anchor={field} sideOffset={8}>
          <AutocompleteEmpty>没有匹配的成员。</AutocompleteEmpty>
          <AutocompleteList>
            <AutocompleteGroup>
              <AutocompleteGroupLabel>近期的</AutocompleteGroupLabel>
              {recent.map((member) => (
                <AutocompleteItem key={member.value} value={member.label}>
                  <AutocompleteItemText />
                </AutocompleteItem>
              ))}
            </AutocompleteGroup>
            <AutocompleteSeparator />
            <AutocompleteGroup>
              <AutocompleteGroupLabel>其他成员</AutocompleteGroupLabel>
              {others.map((member) => (
                <AutocompleteItem key={member.value} value={member.label}>
                  <AutocompleteItemText />
                </AutocompleteItem>
              ))}
            </AutocompleteGroup>
          </AutocompleteList>
        </AutocompleteContent>
      </div>
    </Autocomplete>
  );
}
