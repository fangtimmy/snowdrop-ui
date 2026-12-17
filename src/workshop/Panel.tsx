import { useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Button } from '@ui-sdk/react/button';
import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox';
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible';
import { convertColor, formatColor, parseColor } from '@ui-sdk/react/color';
import { Input } from '@ui-sdk/react/input';
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem, SelectItemIndicator } from '@ui-sdk/react/select';
import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack, SliderValue } from '@ui-sdk/react/slider';
import { Toggle } from '@ui-sdk/react/toggle';
import { CircleCheck, CircleChevronDown, Dice, Lock, LockOpen, PanelLeftClose, RotateCcw, Sliders } from 'kubai-icons-react/duotone';
import { accent, accentLightness, fonts, matches, ranges, type Skin } from '../docs/skin';
import { locks, presets, type Editor, type Lock as LockGroup } from './editor';

const colors = [
  { label: '雪蓝', hue: 254, chroma: 0.195 }, { label: '苔绿', hue: 152, chroma: 0.13 },
  { label: '青瓷', hue: 195, chroma: 0.12 }, { label: '丁香', hue: 300, chroma: 0.15 },
  { label: '赭石', hue: 45, chroma: 0.14 }, { label: '砖红', hue: 25, chroma: 0.16 },
];

export function Selector({ label, items, value, onChange }: {
  label: string;
  items: { label: string; value: string; sample?: ReactNode }[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <Select value={value} items={items} onValueChange={(next) => { if (next) onChange(next); }}>
      <SelectTrigger aria-label={label}>
        {items.find((item) => item.value === value)?.sample}
        <SelectValue /><CircleChevronDown size={16} trigger="auto" />
      </SelectTrigger>
      <SelectContent align="start" sideOffset={6}>
        {items.map((item) => (
          <SelectItem key={item.value} label={item.label} value={item.value}>
            {item.sample}{item.label}<SelectItemIndicator><CircleCheck trigger="auto" /></SelectItemIndicator>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function LockButton({ editor, group }: { editor: Editor; group: LockGroup }) {
  const locked = editor.locked.includes(group);
  const title = (locked ? '解锁' : '锁定') + group;
  const Icon = locked ? Lock : LockOpen;
  return (
    <Toggle className="workshop-lock" data-variant="ghost" data-size="icon-sm" aria-label={title} title={title + '，随机时保留锁定项'}
      pressed={locked} onPressedChange={() => editor.toggleLock(group)}>
      <Icon size={14} trigger="auto" />
    </Toggle>
  );
}

function SkinSlider({ editor, name, label, step = 0.01, group }: {
  editor: Editor; name: keyof typeof ranges; label: string; step?: number; group?: LockGroup;
}) {
  const { skin, begin, change } = editor;
  const [min, max] = ranges[name];
  const value = name === 'lightness' ? accentLightness(skin) : skin[name];
  const colorChannel = name === 'hue' || name === 'chroma';
  const title = colorChannel ? '强调色' + label : label;
  const trackStyle = colorChannel ? {
    '--slider-track-background': name === 'hue'
      ? 'linear-gradient(to right in oklch longer hue, var(--hue-start), var(--hue-end))'
      : 'linear-gradient(to right, var(--color-line), var(--workshop-accent))',
  } as CSSProperties : undefined;
  function format(number: number) {
    if (name === 'hue') return Math.round(number) + '°';
    if (name === 'chroma') return number.toFixed(3);
    if (name === 'checkbox') return number + ' / 16';
    const percent = Math.round(Math.abs(number) * 100) + '%';
    if (name !== 'neutral') return percent;
    if (number === 0) return '自然';
    return (number < 0 ? '冷灰 ' : '暖灰 ') + percent;
  }
  return (
    <Slider data-channel={name} data-variant={colorChannel ? 'color' : undefined} style={trackStyle}
      aria-label={title} value={value} format={format} thumbAlignment="edge"
      min={name === 'lightness' ? 0.01 : min} max={name === 'chroma' ? Math.max(value, 0.26) : max} step={step}
      onValueChange={(next) => change({ [name]: next })}>
      <div className="spread">
        <span>{label}{group && <LockButton editor={editor} group={group} />}</span>
        <SliderValue className="skin-hint" />
      </div>
      <SliderControl onPointerDownCapture={begin}>
        <SliderTrack>{!colorChannel && <SliderIndicator />}</SliderTrack>
        <SliderThumb index={0} aria-label={title} />
      </SliderControl>
    </Slider>
  );
}

function ColorValue({ editor }: { editor: Editor }) {
  const { skin, change } = editor;
  const hex = formatColor(parseColor(accent(skin))!, 'hex').toUpperCase();
  const [draft, edit] = useState<string>();
  const [invalid, setInvalid] = useState(false);
  function commit() {
    if (draft === undefined || draft === hex) return edit(undefined);
    const color = parseColor(draft.trim());
    if (!color || color.alpha !== 1) return setInvalid(true);
    const [l, c, h] = convertColor(color, 'oklch').coords;
    // Conversion from sRGB can put pure white a fraction above 1.
    if (l == null || c == null || ![l, c, h ?? 0].every(Number.isFinite) || l < 0 || l > 1.000001 || c < 0 || c > 0.4) {
      return setInvalid(true);
    }
    change({
      hue: Number((((h ?? skin.hue) % 360 + 360) % 360).toFixed(5)),
      chroma: Number(c.toFixed(6)),
      lightness: Math.max(0.000001, Number(Math.min(l, 1).toFixed(6))),
    });
    setInvalid(false);
    edit(undefined);
  }
  return (
    <Input className="skin-color-value" data-size="sm" aria-label="主题色 HEX 或 OKLCH" title="输入 HEX 或 OKLCH 颜色值"
      aria-invalid={invalid || undefined} value={draft ?? hex} onFocus={(e) => e.currentTarget.select()}
      onChange={(e) => { edit(e.target.value); setInvalid(false); }} onBlur={commit}
      onKeyDown={(event) => {
        if (event.key === 'Enter') event.currentTarget.blur();
        if (event.key === 'Escape') { event.preventDefault(); edit(undefined); setInvalid(false); }
      }} />
  );
}

const options = [
  { key: 'pill', label: '按钮', values: ['跟随圆角', '胶囊'] },
  { key: 'nav', label: '当前导航', values: ['中性', '主题色'] },
  { key: 'selection', label: '选中行', values: ['中性', '主题色'] },
] as const;

export function Panel({ editor, onClose }: { editor: Editor; onClose: () => void }) {
  const advanced = useRef<HTMLDivElement>(null);
  const { skin, base, change } = editor;
  const selected = presets.find((preset) => matches(preset.skin, skin))?.name ?? '自定义';
  const styles = presets.map(({ name, skin: sample }) => ({
    value: name, label: name,
    sample: <span className="preset-sample" aria-hidden="true" style={{ background: accent(sample), borderRadius: sample.radius * 5 }} />,
  }));
  const custom = selected === '自定义' ? [{ label: selected, value: selected,
    sample: <span className="preset-sample" style={{ background: accent(skin) }} /> }] : [];
  return (
    <aside className="skins-panel" id="skin-panel" aria-label="皮肤参数">
      <div className="panel-tools spread">
        <strong>皮肤工坊</strong>
        <div className="workshop-icons">
          <Button data-size="icon-sm" data-variant="ghost" aria-label="随机皮肤" title="随机皮肤" disabled={editor.locked.length === Object.keys(locks).length} onClick={editor.randomize}>
            <Dice trigger="auto" />
          </Button>
          <Button data-size="icon-sm" data-variant="ghost" aria-label="恢复默认" title="恢复默认" disabled={matches(skin, base)} onClick={() => change(base)}>
            <RotateCcw trigger="auto" />
          </Button>
          <Button data-size="icon-sm" data-variant="ghost" aria-label="收起皮肤参数" title="收起皮肤参数" onClick={onClose}>
            <PanelLeftClose trigger="auto" />
          </Button>
        </div>
      </div>
      <div className="skin-controls">
        <Selector label="皮肤预设" items={[...styles, ...custom]} value={selected} onChange={(name) => {
          const preset = presets.find((item) => item.name === name);
          if (preset) change(preset.skin);
        }} />
        <section className="skin-group" style={{
          '--workshop-accent': accent(skin),
          '--hue-start': accent({ hue: 0, chroma: .16, lightness: .7 }),
          '--hue-end': accent({ hue: 360, chroma: .16, lightness: .7 }),
        } as React.CSSProperties}>
          <div className="spread">
            <span>主题色<LockButton editor={editor} group="主题色" /></span>
            <ColorValue key={accent(skin)} editor={editor} />
          </div>
          <div className="skin-swatches">
            {colors.map((color) => {
              const pressed = accent(skin) === accent(color);
              return <Button key={color.label} data-size="icon-sm" className="skin-swatch" title={color.label} aria-label={color.label}
                style={{ background: accent(color) }} aria-pressed={pressed}
                onClick={() => change({ hue: color.hue, chroma: color.chroma, lightness: 0 })}>
                {pressed && <CircleCheck size={16} trigger="auto" />}
              </Button>;
            })}
          </div>
          <SkinSlider editor={editor} name="hue" label="色相" step={1} />
          <SkinSlider editor={editor} name="chroma" label="色度" step={0.005} />
          <SkinSlider editor={editor} name="neutral" label="中性色" group="中性色" />
        </section>
        <section className="skin-group">
          <div className="skin-font">
            <span>字体<LockButton editor={editor} group="字体" /></span>
            <Selector label="字体" value={skin.font} items={Object.entries(fonts).map(([name, font]) => ({
              value: name, label: name, sample: <span style={{ fontFamily: font }}>Aa</span>,
            }))} onChange={(font) => change({ font: font as Skin['font'] })} />
          </div>
          <SkinSlider editor={editor} name="radius" label="通用圆角" group="圆角" />
          <SkinSlider editor={editor} name="density" label="间距密度" group="密度" />
        </section>
        <Collapsible className="skin-more" ref={advanced} onOpenChangeComplete={(open) => {
          if (open) advanced.current?.scrollIntoView({ block: 'nearest' });
        }}>
          <CollapsibleTrigger>
            <span className="row"><Sliders size={16} trigger="auto" />高级设置</span>
            <CircleChevronDown size={16} trigger="auto" />
          </CollapsibleTrigger>
          <CollapsiblePanel>
            <div className="skin-group">
              <SkinSlider editor={editor} name="lightness" label="主题色明度" />
              <SkinSlider editor={editor} name="scale" label="整体缩放" />
              <SkinSlider editor={editor} name="checkbox" step={0.5} label="复选框圆角" />
              {options.map(({ key, label, values }) => (
                <div className="skin-row" key={key}>
                  {label}
                  <SegmentedControl data-block aria-label={label} value={String(skin[key])} onValueChange={(v) => v && change({ [key]: v === 'true' })}>
                    <SegmentedControlIndicator />
                    {values.map((text, i) => <SegmentedControlItem key={text} value={String(Boolean(i))}>{text}</SegmentedControlItem>)}
                  </SegmentedControl>
                </div>
              ))}
              <span>层次<LockButton editor={editor} group="层次" /></span>
              {([['framed', '面板描边'], ['overlay', '浮层描边'], ['shadowed', '保留日常浅阴影']] as const).map(([key, label]) => (
                <label className="row skin-check" key={key}>
                  <Checkbox checked={skin[key]} onCheckedChange={(checked) => change({ [key]: checked === true })}>
                    <CheckboxIndicator />
                  </Checkbox>{label}
                </label>
              ))}
            </div>
          </CollapsiblePanel>
        </Collapsible>
      </div>
    </aside>
  );
}
