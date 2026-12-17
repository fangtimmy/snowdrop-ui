import { Toggle, ToggleGroup, ToggleIcon } from '@ui-sdk/react/toggle';
import { Bold, Italic, Underline } from 'kubai-icons-react/line';
import type { CSSProperties } from 'react';

export const meta = {
  order: 2,
  label: '文字格式',
  note: 'multiple 的一组能同时开好几个：加粗和斜体开着，下划线还没按下。',
};

const caption: CSSProperties = { color: 'var(--color-muted)', fontSize: 'var(--text-xs)' };

export default function ToggleFormat() {
  return (
    <div className="row">
      <ToggleGroup multiple defaultValue={['bold', 'italic']} aria-label="文字格式">
        <Toggle value="bold" aria-label="加粗">
          <ToggleIcon><Bold trigger="auto" /></ToggleIcon>
        </Toggle>
        <Toggle value="italic" aria-label="斜体">
          <ToggleIcon><Italic trigger="auto" /></ToggleIcon>
        </Toggle>
        <Toggle value="underline" aria-label="下划线">
          <ToggleIcon><Underline trigger="auto" /></ToggleIcon>
        </Toggle>
      </ToggleGroup>
      <span style={caption}>加粗和斜体同时开着，下划线还没按下。</span>
    </div>
  );
}
