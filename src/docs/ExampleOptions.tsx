import { Check, ChevronDown } from 'kubai-icons-react/line';
import { Select, SelectContent, SelectItem, SelectItemIndicator, SelectTrigger, SelectValue } from '@ui-sdk/react/select';
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control';
import { Switch, SwitchThumb } from '@ui-sdk/react/switch';

type Value = string | number | boolean;
export type Options = Record<string, Value>;
export type Control = { name: string; initial: Value; values: Value[]; start: number; end: number };

// Offsets refer to the example without its handbook metadata. Replacing later
// literals first keeps the earlier offsets valid when the new value is longer.
export function withDefaults(code: string, controls: Control[], options: Options) {
  for (const { name, initial, start, end } of [...controls].reverse()) {
    const value = options[name];
    if (value === undefined || value === initial) continue;
    const literal = typeof value === 'string' && code[start] === "'"
      ? "'" + value.replaceAll('\\', '\\\\').replaceAll("'", "\\'") + "'"
      : JSON.stringify(value);
    code = code.slice(0, start) + literal + code.slice(end);
  }
  return code;
}

function Choice({ control, value, onChange }: {
  control: Control;
  value: Value;
  onChange: (next: Value) => void;
}) {
  const { name, values } = control;
  const items = values.map((item) => ({ value: String(item), label: String(item) }));
  const change = (key: string | null) => {
    const option = values.find((item) => String(item) === key);
    if (option !== undefined) onChange(option);
  };
  // Leave room for both the label and the touch target on a narrow sidebar.
  if (items.length <= 3 && items.every(({ label }) => label.length <= (items.length === 3 ? 5 : 8))) {
    return (
      <SegmentedControl data-block aria-label={name} value={String(value)} onValueChange={change}>
        <SegmentedControlIndicator />
        {items.map(({ value, label }) => (
          <SegmentedControlItem key={value} value={value}>{label}</SegmentedControlItem>
        ))}
      </SegmentedControl>
    );
  }
  return (
    <Select items={items} value={String(value)} onValueChange={change}>
      <SelectTrigger aria-label={name}><SelectValue /><ChevronDown trigger="auto" /></SelectTrigger>
      <SelectContent align="start" sideOffset={6}>
        {items.map(({ value, label }) => (
          <SelectItem key={value} value={value} label={label}>
            {label}<SelectItemIndicator><Check trigger="auto" /></SelectItemIndicator>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export function ExampleOptions({ id, controls, options, onChange }: {
  id: string;
  controls: Control[];
  options: Options;
  onChange: (next: Options) => void;
}) {
  return (
    <div id={id} className="example-options" role="group" aria-label="示例参数">
      {controls.map((control) => {
        const { name, initial } = control;
        const value = options[name] ?? initial;
        const change = (next: Value) => onChange({ ...options, [name]: next });
        return typeof value === 'boolean' ? (
          <label className="example-option example-switch" key={name}>
            <code>{name}</code>
            <Switch checked={value} onCheckedChange={change}><SwitchThumb /></Switch>
          </label>
        ) : (
          <div className="example-option" key={name}>
            <code>{name}</code>
            <Choice control={control} value={value} onChange={change} />
          </div>
        );
      })}
    </div>
  );
}
