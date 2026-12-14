import { useLayoutEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export type Theme = 'light' | 'dark' | 'system';

export const themes: Array<{ value: Theme; label: string }> = [
  { value: 'light', label: '浅色' },
  { value: 'dark', label: '深色' },
  { value: 'system', label: '系统' },
];

function savedTheme(): Theme {
  try {
    const saved = localStorage.getItem('snowdrop-ui:theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // A denied storage permission still leaves the URL and system preference.
  }
  return 'system';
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
    if (name !== 'theme' && name !== 'skin') params.delete(name);
  }
  return params.size ? '?' + params.toString() : '';
}

export function usePreviewSearch() {
  return previewSearch(useLocation().search);
}

export function useTheme() {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const [fallback] = useState(savedTheme);
  const params = new URLSearchParams(search);
  const linked = params.get('theme');
  const theme = themes.find((item) => item.value === linked)?.value ?? fallback;

  useLayoutEffect(() => {
    applyTheme(theme);
    try {
      localStorage.setItem('snowdrop-ui:theme', theme);
    } catch {
      // The preview remains usable without storage.
    }
  }, [theme]);

  function setTheme(next: Theme) {
    // A router transition can finish several frames after the press.
    applyTheme(next);
    params.set('theme', next);
    navigate({ pathname, search: params.toString(), hash }, { replace: true });
  }

  return [theme, setTheme] as const;
}
