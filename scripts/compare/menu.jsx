import { createRoot } from 'react-dom/client';
import { Menu, MenuContent, MenuItem, MenuShortcut, MenuTrigger } from '@ui-sdk/react/menu';
import { actions, view } from './menu-data';

createRoot(document.querySelector('main')).render(
  <div>
    <Menu>
      <MenuTrigger>Actions</MenuTrigger>
    <MenuContent side="bottom" align="start" sideOffset={8}>
      {actions.map(({ title, keys, Icon, description, danger }) => (
        <MenuItem key={title} value={title} label={title} destructive={danger}>
          {view !== 'plain' && <Icon aria-hidden />}
          {view === 'description'
            ? <span>{title}<small>{description}</small></span>
            : title}
          {view !== 'plain' && <MenuShortcut>{keys.join('')}</MenuShortcut>}
        </MenuItem>
      ))}
    </MenuContent>
    </Menu>
  </div>,
);
