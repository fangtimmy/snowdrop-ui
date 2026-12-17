import { createRoot } from 'react-dom/client';
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuItemIcon,
  MenuShortcut,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from '@ui-sdk/react/menu';
import { ChevronRight } from 'lucide-react';
import { actions, submenu, view } from './menu-data';

// The same two levels as `hero/menu.jsx`: the flat action list, and the
// `submenu` view — a parent level whose last row opens a second one. Both open
// from the trigger, so the pointer path is the same on the two sides.
function Actions() {
  return (
    <Menu>
      <MenuTrigger>Actions</MenuTrigger>
      <MenuContent side="bottom" align="start" sideOffset={8}>
        {actions.map(({ title, keys, Icon, description, danger }) => (
          <MenuItem key={title} value={title} label={title} destructive={danger}>
            {view !== 'plain' && <Icon aria-hidden="true" />}
            {view === 'description'
              ? <span>{title}<small>{description}</small></span>
              : title}
            {view !== 'plain' && <MenuShortcut>{keys.join('')}</MenuShortcut>}
          </MenuItem>
        ))}
      </MenuContent>
    </Menu>
  );
}

function Submenu() {
  return (
    <Menu>
      <MenuTrigger>Actions</MenuTrigger>
      <MenuContent side="bottom" align="start" sideOffset={8}>
        {submenu.rows.map((title) => (
          <MenuItem key={title} value={title} label={title}>{title}</MenuItem>
        ))}
        {/* `delay` is the hover wait before the submenu opens. Zero on both
            sides: the open step hovers the row and the probe should not be
            racing a timer. */}
        <MenuSub defaultOpen delay={0}>
          <MenuSubTrigger>
            {submenu.label}
            <MenuItemIcon mirror><ChevronRight aria-hidden="true" /></MenuItemIcon>
          </MenuSubTrigger>
          <MenuSubContent>
            {submenu.items.map(({ title, disabled }) => (
              <MenuItem key={title} value={title} label={title} disabled={disabled}>{title}</MenuItem>
            ))}
          </MenuSubContent>
        </MenuSub>
      </MenuContent>
    </Menu>
  );
}

createRoot(document.querySelector('main')).render(
  <div>{view === 'submenu' ? <Submenu /> : <Actions />}</div>,
);
