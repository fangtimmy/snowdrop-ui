import { createContext, useContext, useState, type CSSProperties, type ReactNode } from 'react';

type Skin = {
  hue: number;
  chroma: number;
  radius: number;
  density: number;
  scale: number;
  checkbox: number;
  pill: boolean;
  nav: boolean;
  selection: boolean;
  framed: boolean;
  overlay: boolean;
  shadowed: boolean;
};

const flat: Skin = {
  hue: 254, chroma: 0.195, radius: 1, density: 1, scale: 1, checkbox: 4,
  pill: true, nav: false, selection: false, framed: false, overlay: false, shadowed: false,
};
const soft: Skin = { ...flat, framed: true, shadowed: true };

export function accent({ hue, chroma }: Pick<Skin, 'hue' | 'chroma'>) {
  // Keep the mark stable across schemes. CSS derives text and solid fills.
  const cyan = Math.max(0, 1 - Math.abs(hue - 185) / 69);
  const lightness = Number((0.6204 - chroma * 0.35 * cyan).toFixed(4));
  return `oklch(${lightness} ${chroma} ${hue})`;
}

export function declarations(skin: Skin) {
  return {
    '--color-accent': accent(skin),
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

// Keep the draft outside the keyed route. It survives navigation, while the
// handbook controls and the gallery's reference photos keep their own sizes.
const SkinContext = createContext<{
  skin: Skin;
  setSkin: (next: Skin) => void;
  resetSkin: () => void;
  softSkin: boolean;
  preview?: CSSProperties;
} | null>(null);

export function SkinProvider({ children }: { children: ReactNode }) {
  const softSkin = document.documentElement.dataset.skin === 'soft';
  const base = softSkin ? soft : flat;
  const [skin, setSkin] = useState(base);
  const changed = (Object.keys(base) as (keyof Skin)[]).some((key) => skin[key] !== base[key]);
  const preview = changed ? declarations(skin) as CSSProperties : undefined;
  return <SkinContext value={{ skin, setSkin, resetSkin: () => setSkin(base), softSkin, preview }}>{children}</SkinContext>;
}

export function useSkin() {
  const context = useContext(SkinContext);
  if (!context) throw new Error('SkinProvider is missing from the handbook shell');
  return context;
}
