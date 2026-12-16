import { createRoot } from 'react-dom/client';
import { Button, Description, Dropdown, Kbd, Label } from '@heroui/react';
import { actions, view } from '../menu-data';

createRoot(document.querySelector('main')).render(
  <Dropdown>
    <Button variant="secondary">Actions</Button>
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
  </Dropdown>,
);
