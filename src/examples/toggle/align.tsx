import { Toggle, ToggleGroup, ToggleIcon } from '@ui-sdk/react/toggle';
import { AlignCenter, AlignLeft, AlignRight } from 'kubai-icons-react/line';
import type { CSSProperties } from 'react';

export const meta = {
  order: 3,
  label: '对齐方式',
  note: 'deselectable={false} 让组里总有一个开着：按下另一个只是换过去，不会一个不剩。',
};

const caption: CSSProperties = { color: 'var(--color-muted)', fontSize: 'var(--text-xs)' };

export default function ToggleAlign() {
  return (
    <div className="row">
      <ToggleGroup defaultValue={['center']} deselectable={false} aria-label="对齐方式">
        <Toggle value="start" aria-label="左对齐">
          <ToggleIcon mirror><AlignLeft trigger="auto" /></ToggleIcon>
        </Toggle>
        <Toggle value="center" aria-label="居中">
          <ToggleIcon><AlignCenter trigger="auto" /></ToggleIcon>
        </Toggle>
        <Toggle value="end" aria-label="右对齐">
          <ToggleIcon mirror><AlignRight trigger="auto" /></ToggleIcon>
        </Toggle>
      </ToggleGroup>
      <span style={caption}>总有一个对齐方式开着。</span>
    </div>
  );
}
