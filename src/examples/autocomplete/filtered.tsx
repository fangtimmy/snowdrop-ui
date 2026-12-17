import { useState } from 'react';
import {
  Autocomplete,
  AutocompleteClear,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteItemText,
  AutocompleteLabel,
  AutocompleteList,
  AutocompleteTrigger,
} from '@ui-sdk/react/autocomplete';
import { ChevronDown, X } from 'kubai-icons-react/line';

export const meta = {
  order: 2,
  label: '筛选到一个成员',
  note: '两个字就把五个候选人收成一个；选中它只是把名字填进字段，不新建成员。',
};

const members = [
  { value: 'lin', label: '林知' },
  { value: 'chen', label: '陈默' },
  { value: 'zhou', label: '周野' },
  { value: 'wu', label: '吴桐' },
  { value: 'zhao', label: '赵岚' },
];

export default function AutocompleteFiltered() {
  const [field, setField] = useState<HTMLDivElement | null>(null);

  return (
    <Autocomplete openOnFocus defaultValue="林知">
      <div className="field" style={{ maxInlineSize: '20rem' }}>
        <AutocompleteLabel>指派给</AutocompleteLabel>
        <div className="input-group" ref={setField}>
          <AutocompleteInput className="input" />
          <AutocompleteClear className="input-action" aria-label="清除负责人">
            <X trigger="auto" />
          </AutocompleteClear>
          <AutocompleteTrigger className="input-action" aria-label="显示成员">
            <ChevronDown trigger="auto" />
          </AutocompleteTrigger>
        </div>
        <AutocompleteContent anchor={field} sideOffset={8}>
          <AutocompleteEmpty>没有匹配的成员。</AutocompleteEmpty>
          <AutocompleteList>
            {members.map((member) => (
              <AutocompleteItem key={member.value} value={member.label}>
                <AutocompleteItemText />
              </AutocompleteItem>
            ))}
          </AutocompleteList>
        </AutocompleteContent>
      </div>
    </Autocomplete>
  );
}
