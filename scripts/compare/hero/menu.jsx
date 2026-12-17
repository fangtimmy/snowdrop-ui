import { createRoot } from 'react-dom/client';
import { Button, Description, Dropdown, Kbd, Label } from '@heroui/react';
import { actions, submenu, view } from '../menu-data';

// The same two levels as `menu.jsx`. The second one exists only in the
// `submenu` view, because HeroUI's submenu anatomy (a trigger item plus its own
// popover) is a different composition from the flat list.
function Actions() {
  return (
    <Dropdown>
      <Button variant="tertiary">Actions</Button>
      <Dropdown.Popover placement="bottom start">
        <Dropdown.Menu aria-label="Actions">
          {actions.map(({ title, keys, Icon, description, danger }) => (
            <Dropdown.Item key={title} id={title} textValue={title} variant={danger ? 'danger' : 'default'}>
              {view !== 'plain' && <Icon size={16} color={danger ? 'var(--danger)' : 'var(--muted)'} aria-hidden />}
              {view === 'description'
                ? <div style={{ display: 'grid' }}><Label>{title}</Label><Description>{description}</Description></div>
                : <Label>{title}</Label>}
              {view !== 'plain' && <Kbd variant="light" style={{ marginInlineStart: 'auto' }}>
                {keys.map(key => <Kbd.Content key={key}>{key}</Kbd.Content>)}
              </Kbd>}
            </Dropdown.Item>
          ))}
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  );
}

function Submenu() {
  return (
    <Dropdown>
      <Button variant="tertiary">Actions</Button>
      <Dropdown.Popover placement="bottom start">
        <Dropdown.Menu aria-label="Actions">
          {submenu.rows.map((title) => (
            <Dropdown.Item key={title} id={title} textValue={title}><Label>{title}</Label></Dropdown.Item>
          ))}
          {/* The submenu is the last row of the parent level on both sides, so
              the same `[role=menuitem]` index names the same row. `delay` is the
              hover wait before it opens; zero here matches the other fixture. */}
          <Dropdown.SubmenuTrigger delay={0}>
            <Dropdown.Item id={submenu.label} textValue={submenu.label}>
              <Label>{submenu.label}</Label>
              <Dropdown.SubmenuIndicator />
            </Dropdown.Item>
            <Dropdown.Popover>
              <Dropdown.Menu aria-label={submenu.label}>
                {submenu.items.map(({ title, disabled }) => (
                  <Dropdown.Item key={title} id={title} textValue={title} isDisabled={disabled}>
                    <Label>{title}</Label>
                  </Dropdown.Item>
                ))}
              </Dropdown.Menu>
            </Dropdown.Popover>
          </Dropdown.SubmenuTrigger>
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  );
}

createRoot(document.querySelector('main')).render(view === 'submenu' ? <Submenu /> : <Actions />);
