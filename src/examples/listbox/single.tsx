import { Listbox, ListboxItem, ListboxItemIndicator } from '@ui-sdk/react/listbox';
import { Check } from 'kubai-icons-react/line';
import type { CSSProperties } from 'react';

export const meta = {
  order: 1,
  label: '单选',
  note: '一直摊开的选项：一行一个，选中的那行走指示器，禁用的那行看得见但选不动。',
};

const frame: CSSProperties = { maxInlineSize: '320px' };

export default function ListboxSingle({
  activation = 'automatic', deselectable = false, loop = true, disabled = false,
}: {
  activation?: 'automatic' | 'manual';
  deselectable?: boolean;
  loop?: boolean;
  disabled?: boolean;
}) {
  return (
    <div className="stack" style={frame}>
      <span className="listbox-label" id="listbox-frequency-label">通知频率</span>
      <Listbox aria-labelledby="listbox-frequency-label" defaultValue="hourly"
        activation={activation} deselectable={deselectable} loop={loop} disabled={disabled}>
        <ListboxItem value="realtime">
          实时推送
          <ListboxItemIndicator><Check trigger="auto" /></ListboxItemIndicator>
        </ListboxItem>
        <ListboxItem value="hourly">
          每小时汇总
          <ListboxItemIndicator><Check trigger="auto" /></ListboxItemIndicator>
        </ListboxItem>
        <ListboxItem value="daily">
          每天汇总
          <ListboxItemIndicator><Check trigger="auto" /></ListboxItemIndicator>
        </ListboxItem>
        <ListboxItem value="off" disabled>
          不通知
          <ListboxItemIndicator><Check trigger="auto" /></ListboxItemIndicator>
        </ListboxItem>
      </Listbox>
    </div>
  );
}
