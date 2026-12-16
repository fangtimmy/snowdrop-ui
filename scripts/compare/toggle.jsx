// The Snowdrop side of the toggle comparison. Same copy, icons and states as
// `hero/toggle.jsx`: the same row anatomy (control, label, note under the label),
// one selected item, two selected items, and a group that is off limits.
import { createRoot } from 'react-dom/client';
import { Switch, SwitchThumb } from '@ui-sdk/react/switch';
import { Toggle, ToggleGroup, ToggleIcon } from '@ui-sdk/react/toggle';
import { AlignCenter, AlignLeft, AlignRight, Bell, Bold, Italic, Star, Underline } from 'lucide-react';

const group = { display: 'flex', alignItems: 'center', gap: 12 };

function Row({ checked, disabled, label, note, switchId }) {
  return (
    <label className="row" style={{ flexWrap: 'nowrap', alignItems: 'flex-start', gap: 'var(--space-3)' }}>
      <Switch id={switchId} defaultChecked={checked} disabled={disabled} aria-label={label}>
        <SwitchThumb />
      </Switch>
      <span className="stack" style={{ gap: 'var(--space-1)' }}>
        <span className="field-label">{label}</span>
        <span className="choice-hint" style={{ marginBlockStart: 0 }}>{note}</span>
      </span>
    </label>
  );
}

createRoot(document.querySelector('main')).render(
  <div style={{ display: 'grid', gap: 24 }}>
    <section id="weekly">
      <Row checked label="设计周报" note="每周一 9:00 发给 3 位维护者。" />
    </section>

    <section id="night">
      <Row label="夜间静默" note="22:00 之后不再推送。" />
    </section>

    <section id="preview">
      <Row checked disabled label="预览构建" note="由组织策略统一开启。" />
    </section>

    <section id="align" style={group}>
      <ToggleGroup defaultValue={['center']} deselectable={false} aria-label="对齐方式">
        <Toggle value="start" aria-label="左对齐"><ToggleIcon mirror><AlignLeft /></ToggleIcon></Toggle>
        <Toggle value="center" aria-label="居中"><ToggleIcon><AlignCenter /></ToggleIcon></Toggle>
        <Toggle value="end" aria-label="右对齐"><ToggleIcon mirror><AlignRight /></ToggleIcon></Toggle>
      </ToggleGroup>
    </section>

    <section id="format" style={group}>
      <ToggleGroup multiple defaultValue={['bold', 'italic']} aria-label="文字格式">
        <Toggle value="bold" aria-label="加粗"><ToggleIcon><Bold /></ToggleIcon></Toggle>
        <Toggle value="italic" aria-label="斜体"><ToggleIcon><Italic /></ToggleIcon></Toggle>
        <Toggle value="underline" aria-label="下划线"><ToggleIcon><Underline /></ToggleIcon></Toggle>
      </ToggleGroup>
    </section>

    <section id="pinned" style={group}>
      <ToggleGroup defaultValue={['star']} disabled aria-label="置顶方式">
        <Toggle value="star" aria-label="星标置顶"><ToggleIcon><Star /></ToggleIcon></Toggle>
        <Toggle value="bell" aria-label="提醒置顶"><ToggleIcon><Bell /></ToggleIcon></Toggle>
      </ToggleGroup>
    </section>
  </div>,
);
