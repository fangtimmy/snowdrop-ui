import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Button, EmptyState, Header, Kbd, Label, ListBox, Popover, SearchField } from '@heroui/react';
import { clearQuery, emptyMessage, emptyQuery, groups, placeholder, trigger } from '../command-data';

// The reference for this family is **composed, not shipped**: HeroUI 3.2.9 has
// no command palette, so a Popover is filled with a SearchField and a ListBox —
// the three parts its documentation puts together for a menu-like list you can
// search. Read every row of this suite as "our palette against that
// composition", never as "a HeroUI component we match".
const view = location.pathname.slice(1);

const matching = (query) => groups
  .map((group) => ({ ...group, items: group.items.filter(({ label }) => label.includes(query)) }))
  .filter((group) => group.items.length > 0);

function Reference() {
  // The composition owns the search: a palette filters its rows as you type, and
  // neither the SearchField nor the ListBox does that on its own.
  const [query, setQuery] = useState(view === 'empty' ? emptyQuery : '');
  const visible = matching(query);

  return (
    <Popover>
      <Button variant="secondary">{trigger}</Button>
      <Popover.Content placement="bottom start">
        <div style={{ padding: 12 }}>
          <SearchField aria-label="搜索命令" fullWidth value={query} onChange={setQuery} variant="secondary">
            <SearchField.Group>
              <SearchField.SearchIcon />
              <SearchField.Input placeholder={placeholder} />
              <SearchField.ClearButton />
            </SearchField.Group>
          </SearchField>
        </div>
        <ListBox
          aria-label="命令"
          selectionMode="none"
          renderEmptyState={() => (
            <EmptyState data-slot="empty-state">
              <div>{emptyMessage}</div>
              <div style={{ paddingTop: 8 }}>
                <Button size="sm" variant="ghost">{clearQuery}</Button>
              </div>
            </EmptyState>
          )}
        >
          {visible.map(({ label: heading, items }) => (
            <ListBox.Section key={heading}>
              <Header>{heading}</Header>
              {items.map(({ id, label, Icon, keys }) => (
                <ListBox.Item key={id} id={id} textValue={label}>
                  <Icon size={16} color="var(--muted)" aria-hidden />
                  <Label>{label}</Label>
                  <Kbd variant="light" style={{ marginInlineStart: 'auto' }}>
                    {keys.map((key) => <Kbd.Content key={key}>{key}</Kbd.Content>)}
                  </Kbd>
                </ListBox.Item>
              ))}
            </ListBox.Section>
          ))}
        </ListBox>
      </Popover.Content>
    </Popover>
  );
}

createRoot(document.querySelector('main')).render(<Reference />);
