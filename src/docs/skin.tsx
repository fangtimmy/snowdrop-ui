import { createContext, useContext, useEffect, useState, type CSSProperties, type ReactNode } from 'react';

export const fonts = {
  Geist: "'Geist Variable', Geist, system-ui, sans-serif",
  '系统字体': 'system-ui, sans-serif',
  '衬线': "Georgia, 'Songti SC', 'Noto Serif CJK SC', serif",
  '等宽': "'Geist Mono Variable', ui-monospace, monospace",
};

export const flat = {
  hue: 254, chroma: 0.195, lightness: 0, neutral: 0, font: 'Geist' as keyof typeof fonts,
  radius: 1, density: 1, scale: 1, checkbox: 4,
  pill: true, nav: false, selection: false, framed: false, overlay: false, shadowed: false,
};
export type Skin = typeof flat;
export const soft: Skin = { ...flat, framed: true, shadowed: true };
export const skinKeys = Object.keys(flat) as (keyof Skin)[];
export const ranges = {
  hue: [0, 360], chroma: [0, 0.4], lightness: [0, 1], neutral: [-1, 1],
  radius: [0, 1.8], density: [0.65, 1.4], scale: [0.85, 1.25], checkbox: [0, 5],
} as const;

export function matches(a: Skin, b: Skin) {
  return skinKeys.every((key) => a[key] === b[key]);
}

// The wire format is versioned. Only known numeric ranges and enum values
// can cross from a link or stored draft into custom properties.
export function encodeSkin(skin: Skin) {
  return ['1', ...skinKeys.map((key) => typeof skin[key] === 'boolean' ? Number(skin[key]) : skin[key])].join(',');
}

export function decodeSkin(input: string | null) {
  if (!input) return;
  const [version, ...parts] = input.split(',');
  if (version !== '1' || parts.length !== skinKeys.length) return;
  const skin = { ...flat };
  for (const [index, key] of skinKeys.entries()) {
    const part = parts[index];
    if (!part) return;
    if (key === 'font') {
      if (!Object.hasOwn(fonts, part)) return;
      skin.font = part as Skin['font'];
    } else if (Object.hasOwn(ranges, key)) {
      const [low, high] = ranges[key as keyof typeof ranges];
      const value = Number(part);
      if (!Number.isFinite(value) || value < low || value > high) return;
      Object.assign(skin, { [key]: value });
    } else {
      if (part !== '0' && part !== '1') return;
      Object.assign(skin, { [key]: part === '1' });
    }
  }
  return skin;
}

export function accentLightness({ hue, chroma, lightness }: Pick<Skin, 'hue' | 'chroma'> & { lightness?: number }) {
  const cyan = Math.max(0, 1 - Math.abs(hue - 185) / 69);
  return lightness || Number((0.6204 - chroma * 0.35 * cyan).toFixed(4));
}

export function accent(color: Pick<Skin, 'hue' | 'chroma'> & { lightness?: number }) {
  const { hue, chroma } = color;
  const light = accentLightness(color);
  return `oklch(${light} ${chroma} ${hue})`;
}

// Warm and cool neutrals tint surface roles together, preserving the light
// and dark luminance ladder. Zero inherits the loaded base stylesheet.
function neutrals(value: number): Record<string, string> {
  if (!value) return {};
  const hue = value < 0 ? 255 : 70;
  const tint = Number((Math.abs(value) * 0.022).toFixed(4));
  const pair = (light: number, dark: number) =>
    `light-dark(oklch(${light} ${tint} ${hue}), oklch(${dark} ${tint} ${hue}))`;
  return {
    '--color-canvas': pair(0.961, 0.15), '--color-surface': pair(0.992, 0.217),
    '--color-surface-secondary': pair(0.942, 0.26), '--color-sunken': pair(0.949, 0.18),
    '--color-line': pair(0.894, 0.31), '--color-divider': pair(0.919, 0.28),
    '--color-default': pair(0.93, 0.29), '--color-button-fill': 'var(--color-default)',
    '--color-switch-track': 'var(--color-default)', '--color-field-editing': 'var(--color-surface)',
  };
}

export function declarations(skin: Skin): Record<string, string | number> {
  // Free-form colors may be much brighter than the stock accent. Keep the
  // surface beneath white text legible without changing the requested swatch.
  const bright = skin.lightness > 0.62 || skin.chroma > 0.26;
  return {
    '--color-accent': accent(skin),
    ...(bright && { '--color-accent-solid': accent({ hue: skin.hue, chroma: Math.min(skin.chroma, 0.16), lightness: 0.5 }) }),
    ...neutrals(skin.neutral),
    ...(skin.font !== 'Geist' && { '--font-sans': fonts[skin.font] }),
    '--ui-scale': skin.scale,
    '--ui-density': skin.density,
    '--ui-roundness': skin.radius,
    '--radius-checkbox': `calc(${skin.checkbox} * var(--ui-unit))`,
    '--radius-button': skin.pill ? 'var(--radius-pill)' : 'var(--radius-control)',
    ...(skin.nav && { '--color-current': 'var(--color-accent-soft)' }),
    '--color-table-selection': skin.selection ? 'var(--color-selection)' : 'var(--color-current-neutral)',
    '--color-frame': skin.framed ? 'var(--color-line)' : 'transparent',
    '--color-overlay-line': skin.overlay ? 'var(--color-line)' : 'transparent',
    '--shadow-small': skin.shadowed ? '0 1px 2px light-dark(oklch(0.18 0.01 265 / 0.05), rgb(0 0 0 / 0.3))' : 'none',
  };
}

const SkinContext = createContext<{
  skin: Skin;
  setSkin: (next: Skin) => void;
  resetSkin: () => void;
  softSkin: boolean;
  base: Skin;
  preview?: CSSProperties;
} | null>(null);

export function SkinProvider({ children }: { children: ReactNode }) {
  const softSkin = document.documentElement.dataset.skin === 'soft';
  const base = softSkin ? soft : flat;
  const key = 'snowdrop-ui:draft:' + (softSkin ? 'soft' : 'flat');
  const [skin, setSkin] = useState(() => {
    const shared = decodeSkin(new URLSearchParams(location.search).get('draft'));
    if (shared) return shared;
    try { return decodeSkin(localStorage.getItem(key)) ?? base; } catch { return base; }
  });
  const changed = !matches(skin, base);
  useEffect(() => {
    try {
      if (changed) localStorage.setItem(key, encodeSkin(skin));
      else localStorage.removeItem(key);
    } catch { /* Private browsing can disable storage. */ }
  }, [changed, key, skin]);
  const preview = changed ? declarations(skin) as CSSProperties : undefined;
  return <SkinContext value={{ skin, setSkin, resetSkin: () => setSkin(base), softSkin, base, preview }}>{children}</SkinContext>;
}

export function useSkin() {
  const context = useContext(SkinContext);
  if (!context) throw new Error('SkinProvider is missing from the handbook shell');
  return context;
}
