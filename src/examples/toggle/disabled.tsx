import { Toggle, ToggleGroup, ToggleIcon } from '@ui-sdk/react/toggle';
import { Bell, Star } from 'kubai-icons-react/line';
import type { CSSProperties } from 'react';

export const meta = {
  order: 4,
  label: '禁用',
  note: 'disabled 加在组上，不是逐个加：两个都不再响应，按下的那个底色还在。',
};

const caption: CSSProperties = { color: 'var(--color-muted)', fontSize: 'var(--text-xs)' };

export default function ToggleDisabled() {
  return (
    <div className="row">
      <ToggleGroup defaultValue={['star']} disabled aria-label="置顶方式">
        <Toggle value="star" aria-label="星标置顶">
          <ToggleIcon><Star trigger="auto" /></ToggleIcon>
        </Toggle>
        <Toggle value="bell" aria-label="提醒置顶">
          <ToggleIcon><Bell trigger="auto" /></ToggleIcon>
        </Toggle>
      </ToggleGroup>
      <span style={caption}>整组禁用后不再响应按下，按下的那个还留着底色。</span>
    </div>
  );
}
