import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Check, ChevronDown, Search } from 'lucide-react';
import { Select, SelectLabel, SelectTrigger, SelectValue, SelectContent, SelectInput, SelectList,
  SelectItem, SelectItemIndicator } from '@ui-sdk/react/select';
import { Combobox, ComboboxInput, ComboboxTrigger, ComboboxContent, ComboboxList, ComboboxItem,
  ComboboxLabel, ComboboxItemIndicator, ComboboxItemText } from '@ui-sdk/react/combobox';
import { Autocomplete, AutocompleteInput, AutocompleteTrigger, AutocompleteContent, AutocompleteList,
  AutocompleteItem, AutocompleteItemText, AutocompleteLabel } from '@ui-sdk/react/autocomplete';
import { Listbox, ListboxItem, ListboxItemIndicator } from '@ui-sdk/react/listbox';
import { choices, label, view } from './picker-data';

function Picker() {
  const [field, setField] = useState(null);
  if (view === 'listbox') return (
    <Listbox aria-label={label} defaultValue="林知">
      {choices.map(name => <ListboxItem key={name} value={name} disabled={name === '吴桐'}>
        {name}<ListboxItemIndicator><Check /></ListboxItemIndicator>
      </ListboxItem>)}
    </Listbox>
  );
  if (view === 'select' || view === 'search') {
    const items = choices.map(name => (
      <SelectItem key={name} value={name} label={name} disabled={name === '吴桐'}>
        {name}<SelectItemIndicator><Check /></SelectItemIndicator>
      </SelectItem>
    ));
    return (
      <div className="field">
        <Select defaultValue="林知">
          <SelectLabel>{label}</SelectLabel>
          <SelectTrigger><SelectValue /><ChevronDown /></SelectTrigger>
          <SelectContent sideOffset={8}>
            {view === 'search' ? <>
              <div className="input-group" data-variant="secondary"><Search /><SelectInput className="input" aria-label="查找成员" placeholder="查找成员" /></div>
              <SelectList>{items}</SelectList>
            </> : items}
          </SelectContent>
        </Select>
      </div>
    );
  }
  if (view === 'suggest') return (
    <div className="field">
      <Autocomplete>
        <AutocompleteLabel>{label}</AutocompleteLabel>
        <div className="input-group" ref={setField}>
          <AutocompleteInput className="input" placeholder="搜索成员" />
          <AutocompleteTrigger className="input-action" aria-label="展开"><ChevronDown /></AutocompleteTrigger>
        </div>
        <AutocompleteContent anchor={field} sideOffset={8}>
          <AutocompleteList>{choices.map(name => (
            <AutocompleteItem key={name} value={name} disabled={name === '吴桐'}><AutocompleteItemText /></AutocompleteItem>
          ))}</AutocompleteList>
        </AutocompleteContent>
      </Autocomplete>
    </div>
  );
  return (
    <div className="field">
      <Combobox defaultValue="林知">
        <ComboboxLabel className="field-label">{label}</ComboboxLabel>
        <div className="input-group" ref={setField}>
          <ComboboxInput className="input" placeholder="搜索成员" />
          <ComboboxTrigger className="input-action" aria-label="展开"><ChevronDown /></ComboboxTrigger>
        </div>
        <ComboboxContent anchor={field} sideOffset={8}>
          <ComboboxList>{choices.map(name => (
            <ComboboxItem key={name} value={name} disabled={name === '吴桐'}>
              <ComboboxItemText /><ComboboxItemIndicator><Check /></ComboboxItemIndicator>
            </ComboboxItem>
          ))}</ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  );
}

createRoot(document.querySelector('main')).render(<Picker />);
