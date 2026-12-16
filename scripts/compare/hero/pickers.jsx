import { createRoot } from 'react-dom/client';
import { Autocomplete, ComboBox, Input, Label, ListBox, SearchField, Select } from '@heroui/react';
import { choices, label, view } from '../picker-data';

const items = choices.map(name => (
  <ListBox.Item id={name} key={name} textValue={name} isDisabled={name === '吴桐'}>
    <Label>{name}</Label>
    {view !== 'suggest' && <ListBox.ItemIndicator />}
  </ListBox.Item>
));
const props = { fullWidth: true, variant: 'secondary', defaultSelectedKey: '林知' };
function Picker() {
  if (view === 'listbox') return (
    <ListBox aria-label={label} selectionMode="single" defaultSelectedKeys={['林知']}>{items}</ListBox>
  );
  if (view === 'select') return (
    <Select {...props}>
      <Label>{label}</Label>
      <Select.Trigger><Select.Value /><Select.Indicator /></Select.Trigger>
      <Select.Popover><ListBox>{items}</ListBox></Select.Popover>
    </Select>
  );
  if (view === 'search') return (
    <Autocomplete {...props}>
      <Label>{label}</Label>
      <Autocomplete.Trigger><Autocomplete.Value /><Autocomplete.Indicator /></Autocomplete.Trigger>
      <Autocomplete.Popover>
        <Autocomplete.Filter filter={(text, query) => text.includes(query)}>
          <SearchField aria-label="查找成员" variant="secondary">
            <SearchField.Group><SearchField.SearchIcon /><SearchField.Input placeholder="查找成员" /></SearchField.Group>
          </SearchField>
          <ListBox>{items}</ListBox>
        </Autocomplete.Filter>
      </Autocomplete.Popover>
    </Autocomplete>
  );
  return (
    <ComboBox {...props} allowsCustomValue={view === 'suggest'} defaultSelectedKey={view === 'suggest' ? undefined : '林知'}>
      <Label>{label}</Label>
      <ComboBox.InputGroup><Input placeholder="搜索成员" /><ComboBox.Trigger /></ComboBox.InputGroup>
      <ComboBox.Popover><ListBox>{items}</ListBox></ComboBox.Popover>
    </ComboBox>
  );
}

createRoot(document.querySelector('main')).render(<Picker />);
