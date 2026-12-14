import { useEffect, useState } from 'react';
import { Search as SearchIcon } from 'kubai-icons-react/duotone';
import './search.css';

/** True on Apple platforms, where the shortcut is ⌘K rather than Ctrl-K. */
export function useModifier() {
  const [modifier, setModifier] = useState('Ctrl');
  useEffect(() => {
    if (typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform)) {
      setModifier('⌘');
    }
  }, []);
  return modifier;
}

/** The bar's search affordance: a field that is a button, and the shortcut hint. */
export function SearchTrigger({ onOpen }: { onOpen: () => void }) {
  const modifier = useModifier();
  return (
    <button type="button" className="docs-search-trigger" aria-label="搜索文档" onClick={onOpen}>
      <SearchIcon size={15} aria-hidden="true" />
      <span className="docs-search-trigger-label">搜索</span>
      <kbd>
        {modifier}
        <span>K</span>
      </kbd>
    </button>
  );
}

/** ⌘K / Ctrl-K anywhere on the site. */
export function useSearchShortcut(onOpen: () => void) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== 'k') return;
      if (!event.metaKey && !event.ctrlKey) return;
      event.preventDefault();
      onOpen();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onOpen]);
}
