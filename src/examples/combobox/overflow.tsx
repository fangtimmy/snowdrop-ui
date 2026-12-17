import { useState } from 'react';
import {
  Combobox, ComboboxChip, ComboboxChipRemove, ComboboxChips, ComboboxContent, ComboboxEmpty,
  ComboboxInput, ComboboxItem, ComboboxItemIndicator, ComboboxItemText, ComboboxLabel, ComboboxList,
  ComboboxValue,
} from '@ui-sdk/react/combobox';
import { Check, X } from 'kubai-icons-react/line';

export const meta = {
  order: 3,
  label: '标签溢出',
  note: '三个长标签各占一行，字段跟着变高；吴桐已离开，选项还在但不可选。',
};

const labels: { value: string; label: string; disabled?: boolean }[] = [
  { value: 'ds-components', label: '设计系统 · 组件库 · 陈默' },
  { value: 'handbook-review', label: '手册改版 · 章节评审 · 林知' },
  { value: 'mobile-workbench', label: '移动端工作台 · 周野' },
  { value: 'audit-archive', label: '审计日志 · 导出归档 · 周野' },
  { value: 'directory-wu', label: '成员目录 · 吴桐', disabled: true },
];

const labelOf = (value: string) => labels.find((label) => label.value === value)?.label ?? value;

export default function ComboboxChipOverflow() {
  const [field, setField] = useState<HTMLDivElement | null>(null);

  return (
    <div className="row">
      <Combobox
        multiple
        name="labels"
        defaultValue={['ds-components', 'handbook-review', 'mobile-workbench']}
        itemToLabel={labelOf}
      >
        <div className="field" style={{ maxInlineSize: '20rem' }}>
          <ComboboxLabel className="field-label">标签</ComboboxLabel>
          <ComboboxChips ref={setField}>
            <ComboboxValue>
              {(state) => (state.value as string[]).map((value) => (
                <ComboboxChip key={value} value={value}>
                  {labelOf(value)}
                  <ComboboxChipRemove aria-label={`移除 ${labelOf(value)}`}>
                    <X trigger="auto" />
                  </ComboboxChipRemove>
                </ComboboxChip>
              ))}
            </ComboboxValue>
            <ComboboxInput placeholder="添加标签…" />
          </ComboboxChips>
          <span className="field-hint">长标签各占一行，输入框跟在后面，字段按内容变高。</span>
        </div>
        <ComboboxContent anchor={field} sideOffset={8}>
          <ComboboxEmpty>没有匹配的标签。</ComboboxEmpty>
          <ComboboxList>
            {labels.map((label) => (
              <ComboboxItem
                key={label.value}
                value={label.value}
                label={label.label}
                disabled={label.disabled}
              >
                <ComboboxItemText />
                <ComboboxItemIndicator><Check trigger="auto" /></ComboboxItemIndicator>
              </ComboboxItem>
            ))}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  );
}
