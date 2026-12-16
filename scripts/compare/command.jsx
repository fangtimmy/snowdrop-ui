import { createRoot } from 'react-dom/client';
import { Button } from '@ui-sdk/react/button';
import {
  Command, CommandEmpty, CommandGroup, CommandGroupLabel, CommandInput,
  CommandItem, CommandItemIcon, CommandList, CommandShortcut,
} from '@ui-sdk/react/command';
import { Search } from 'lucide-react';
import { clearQuery, emptyMessage, emptyQuery, groups, placeholder } from './command-data';

// The same six results as `hero/command.jsx`, with the same keys. The palette is
// the panel here: it has no shell of its own, so it renders in the flow and the
// open step puts the caret in its search field.
const view = location.pathname.slice(1);

function Results() {
  return (
    <CommandList>
      {groups.map(({ label, items }) => (
        <CommandGroup key={label}>
          <CommandGroupLabel>{label}</CommandGroupLabel>
          {items.map(({ id, label: name, Icon, keys, shortcut }) => (
            <CommandItem key={id} value={id} label={name} shortcut={shortcut}>
              <CommandItemIcon><Icon aria-hidden="true" /></CommandItemIcon>
              <span>{name}</span>
              <CommandShortcut>{keys.join('')}</CommandShortcut>
            </CommandItem>
          ))}
        </CommandGroup>
      ))}
    </CommandList>
  );
}

createRoot(document.querySelector('main')).render(
  <Command aria-label="命令面板" defaultQuery={view === 'empty' ? emptyQuery : undefined}>
    <div className="command-search">
      <Search aria-hidden="true" />
      <CommandInput aria-label="搜索命令" placeholder={placeholder} />
    </div>
    <CommandEmpty>
      <div className="stack">
        <span>{emptyMessage}</span>
        <div className="empty-state-actions">
          <Button data-size="sm" data-variant="ghost">{clearQuery}</Button>
        </div>
      </div>
    </CommandEmpty>
    <Results />
  </Command>,
);
