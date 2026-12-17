import { FolderOpen, Save, SquarePlus, Trash2 } from 'lucide-react';

export const view = location.pathname.slice(1);
export const actions = [
  { title: 'New file', Icon: SquarePlus, keys: ['⌘', 'N'], description: 'Create a new file' },
  { title: 'Open file', Icon: FolderOpen, keys: ['⌘', 'O'], description: 'Open an existing file' },
  { title: 'Save file', Icon: Save, keys: ['⌘', 'S'], description: 'Save the current file' },
  { title: 'Delete file', Icon: Trash2, keys: ['⌘', '⇧', 'D'], description: 'Move to trash', danger: true },
];

// The `submenu` view puts the submenu last in a parent level of three rows, so
// `[role=menu] [role=menuitem]` step 3 is the first row of the second level on
// both sides: ours renders the nested panel inside the parent panel, the
// reference renders it in a second popover after the parent's rows, and a
// submenu that comes last makes the two orders identical.
export const submenu = {
  label: 'Move to project',
  rows: ['New file', 'Open file'],
  items: [
    { title: 'Design system' },
    { title: 'Release panel' },
    { title: 'Assign to Lin' },
    { title: 'Due 2026-11-12', disabled: true },
  ],
};
