// The HeroUI side of the toggle comparison: three switches (on, off, disabled —
// each with the same one-line note) and three toggle-button groups (one selected,
// two selected, the whole group disabled). Same copy, icons and states as
// `scripts/compare/toggle.jsx`. Nothing here is restyled: the reference's own row
// is control, label, then the note indented under the label, and our fixture
// builds the same row so the switch itself is what the sheet compares.
import { createRoot } from 'react-dom/client';
import { Description, Label, Switch, ToggleButton, ToggleButtonGroup } from '@heroui/react';
import { AlignCenter, AlignLeft, AlignRight, Bell, Bold, Italic, Star, Underline } from 'lucide-react';

const group = { display: 'flex', alignItems: 'center', gap: 12 };

createRoot(document.querySelector('main')).render(
  <div style={{ display: 'grid', gap: 24 }}>
    <section id="weekly">
      <Switch defaultSelected aria-label="设计周报">
        <Switch.Content>
          <Switch.Control><Switch.Thumb /></Switch.Control>
          <Label>设计周报</Label>
        </Switch.Content>
        <Description>每周一 9:00 发给 3 位维护者。</Description>
      </Switch>
    </section>

    <section id="night">
      <Switch aria-label="夜间静默">
        <Switch.Content>
          <Switch.Control><Switch.Thumb /></Switch.Control>
          <Label>夜间静默</Label>
        </Switch.Content>
        <Description>22:00 之后不再推送。</Description>
      </Switch>
    </section>

    <section id="preview">
      <Switch isDisabled defaultSelected aria-label="预览构建">
        <Switch.Content>
          <Switch.Control><Switch.Thumb /></Switch.Control>
          <Label>预览构建</Label>
        </Switch.Content>
        <Description>由组织策略统一开启。</Description>
      </Switch>
    </section>

    <section id="align" style={group}>
      <ToggleButtonGroup selectionMode="single" defaultSelectedKeys={['center']} aria-label="对齐方式">
        <ToggleButton id="start" isIconOnly aria-label="左对齐"><AlignLeft size={16} /></ToggleButton>
        <ToggleButton id="center" isIconOnly aria-label="居中"><AlignCenter size={16} /></ToggleButton>
        <ToggleButton id="end" isIconOnly aria-label="右对齐"><AlignRight size={16} /></ToggleButton>
      </ToggleButtonGroup>
    </section>

    <section id="format" style={group}>
      <ToggleButtonGroup selectionMode="multiple" defaultSelectedKeys={['bold', 'italic']} aria-label="文字格式">
        <ToggleButton id="bold" isIconOnly aria-label="加粗"><Bold size={16} /></ToggleButton>
        <ToggleButton id="italic" isIconOnly aria-label="斜体"><Italic size={16} /></ToggleButton>
        <ToggleButton id="underline" isIconOnly aria-label="下划线"><Underline size={16} /></ToggleButton>
      </ToggleButtonGroup>
    </section>

    <section id="pinned" style={group}>
      <ToggleButtonGroup isDisabled defaultSelectedKeys={['star']} aria-label="置顶方式">
        <ToggleButton id="star" isIconOnly aria-label="星标置顶"><Star size={16} /></ToggleButton>
        <ToggleButton id="bell" isIconOnly aria-label="提醒置顶"><Bell size={16} /></ToggleButton>
      </ToggleButtonGroup>
    </section>
  </div>,
);
