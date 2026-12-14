import { useEffect, useRef, useState } from 'react';

export type Theme = 'light' | 'dark' | 'system';

export const themes: Array<{ value: Theme; label: string }> = [
  { value: 'light', label: '浅色' },
  { value: 'dark', label: '深色' },
  { value: 'system', label: '系统' },
];

function isTheme(value: string | null): value is Theme {
  return value === 'light' || value === 'dark' || value === 'system';
}

// A handbook link can carry the skin (?skin=soft, loaded by main.tsx) and the
// colour scheme (?theme=dark) next to a page path. The theme is read from the
// link first so that opening it shows the sender's view; writing it back with
// replaceState keeps the address shareable without adding history entries, and
// leaves the skin and the path untouched.
function linkedTheme(): Theme | null {
  const value = new URLSearchParams(location.search).get('theme');
  return isTheme(value) ? value : null;
}

function replaceThemeInUrl(theme: Theme) {
  const url = new URL(location.href);
  url.searchParams.set('theme', theme);
  history.replaceState(history.state, '', url);
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    const linked = linkedTheme();
    if (linked) return linked;
    const saved = localStorage.getItem('snowdrop-ui:theme');
    return saved === 'light' || saved === 'dark' ? saved : 'system';
  });
  const written = useRef(theme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'system') delete root.dataset.theme;
    else root.dataset.theme = theme;
    localStorage.setItem('snowdrop-ui:theme', theme);
  }, [theme]);

  useEffect(() => {
    // Only a switch writes the URL: the initial value is already there (or is
    // just the local preference, which should not be pasted into the address).
    if (written.current === theme) return;
    written.current = theme;
    replaceThemeInUrl(theme);
  }, [theme]);

  return [theme, setTheme] as const;
}
