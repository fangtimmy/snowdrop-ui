import { FolderOpen, Save, SquarePlus, Trash2 } from 'lucide-react';

export const view = location.pathname.slice(1);
export const actions = [
  { title: 'New file', Icon: SquarePlus, keys: ['⌘', 'N'], description: 'Create a new file' },
  { title: 'Open file', Icon: FolderOpen, keys: ['⌘', 'O'], description: 'Open an existing file' },
  { title: 'Save file', Icon: Save, keys: ['⌘', 'S'], description: 'Save the current file' },
  { title: 'Delete file', Icon: Trash2, keys: ['⌘', '⇧', 'D'], description: 'Move to trash', danger: true },
];
