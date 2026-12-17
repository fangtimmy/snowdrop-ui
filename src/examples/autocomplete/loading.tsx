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
  AutocompleteStatus,
  AutocompleteTrigger,
} from '@ui-sdk/react/autocomplete';
import { ChevronDown, X } from 'kubai-icons-react/line';

export const meta = {
  order: 4,
  label: '正在搜索',
  note: '异步建议用 status 说进度：加载中不报空态，否则每敲一个字都会闪一下「没有匹配」。',
};

const members = [
  { value: 'lin', label: '林知' },
  { value: 'chen', label: '陈默' },
  { value: 'zhou', label: '周野' },
  { value: 'wu', label: '吴桐' },
  { value: 'zhao', label: '赵岚' },
];

export default function AutocompleteLoading() {
  const [field, setField] = useState<HTMLDivElement | null>(null);

  return (
    <Autocomplete openOnFocus defaultValue="周" status="loading">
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
          <AutocompleteStatus>
            {(state) => (state.loading ? '正在搜索成员…' : state.count ? `${state.count} 位成员` : null)}
          </AutocompleteStatus>
          <AutocompleteEmpty>
            {(state) => (state.empty && !state.loading ? '没有匹配的成员。' : null)}
          </AutocompleteEmpty>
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
