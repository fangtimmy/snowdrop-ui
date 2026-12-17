import { useLayoutEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

export type Theme = 'light' | 'dark' | 'system';

export const themes: Array<{ value: Theme; label: string }> = [
  { value: 'light', label: '浅色' },
  { value: 'dark', label: '深色' },
  { value: 'system', label: '系统' },
];

function initialTheme(): Theme {
  const theme = document.documentElement.dataset.theme;
  return theme === 'light' || theme === 'dark' ? theme : 'system';
}

function applyTheme(theme: Theme) {
  const { dataset } = document.documentElement;
  if (theme === 'system') delete dataset.theme;
  else dataset.theme = theme;
}

/** Carry only the preview settings across pages, including new tabs. */
export function previewSearch(search: string) {
  const params = new URLSearchParams(search);
  for (const name of new Set(params.keys())) {
    if (name !== 'skin') params.delete(name);
  }
  return params.size ? '?' + params.toString() : '';
}

export function usePreviewSearch() {
  return previewSearch(useLocation().search);
}

export function useTheme() {
  const [theme, setTheme] = useState(initialTheme);

  useLayoutEffect(() => {
    applyTheme(theme);
    try {
      localStorage.setItem('snowdrop-ui:theme', theme);
    } catch {
      // The preview remains usable without storage.
    }
  }, [theme]);

  return [theme, setTheme] as const;
}
