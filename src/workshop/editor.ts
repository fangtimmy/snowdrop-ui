import { useCallback, useEffect, useRef, useState } from 'react';
import { flat, matches, soft, useSkin, type Skin } from '../docs/skin';

export const presets = [
  { name: 'Snowdrop', skin: flat },
  { name: 'Soft', skin: { ...soft, hue: 264, chroma: 0.155, neutral: -0.35, radius: 1.22, density: 1.06 } },
  { name: 'Studio', skin: { ...flat, hue: 260, chroma: 0.012, radius: 0.55, density: 0.86, framed: true, overlay: true, pill: false } },
  { name: 'Paper', skin: { ...flat, hue: 45, chroma: 0.14, neutral: 0.75, density: 1.1, radius: 0.75, pill: false, font: '衬线', framed: true } },
  { name: 'Forest', skin: { ...flat, hue: 152, chroma: 0.13, neutral: 0.24, selection: true, nav: true, radius: 1.16 } },
  { name: 'Terminal', skin: { ...flat, hue: 188, chroma: 0.12, neutral: -0.55, font: '等宽', radius: 0.2, checkbox: 1, pill: false, density: 0.8, framed: true, overlay: true } },
] satisfies { name: string; skin: Skin }[];

function pick<T>(values: readonly T[]): T {
  return values[Math.floor(Math.random() * values.length)]!;
}

export const locks = {
  主题色: ['hue', 'chroma', 'lightness'], 中性色: ['neutral'], 字体: ['font'],
  圆角: ['radius', 'checkbox', 'pill'], 密度: ['density', 'scale'], 层次: ['framed', 'shadowed', 'overlay', 'nav', 'selection'],
} satisfies Record<string, (keyof Skin)[]>;
export type Lock = keyof typeof locks;

export function useEditor() {
  const { base, skin, setSkin, softSkin } = useSkin();
  const [locked, setLocked] = useState<Lock[]>([]);
  const [history, setHistory] = useState<{ past: Skin[]; future: Skin[] }>({ past: [], future: [] });
  const gesture = useRef<Skin | null>(null);
  const [comparing, compare] = useState(false);
  const record = useCallback((prev: Skin) => {
    setHistory(({ past }) => ({ past: [...past.slice(-49), prev], future: [] }));
  }, []);
  function change(next: Partial<Skin>) {
    const current = { ...skin, ...next };
    if (matches(skin, current)) return;
    if (!gesture.current) record(skin);
    setSkin(current);
  }
  function begin() {
    gesture.current = skin;
  }
  const finish = useCallback(() => {
    if (gesture.current && !matches(gesture.current, skin)) record(gesture.current);
    gesture.current = null;
    compare(false);
  }, [record, skin]);
  const step = useCallback((forward: boolean) => {
    const { past, future } = history;
    const target = forward ? future[0] : past.at(-1);
    if (!target || gesture.current) return;
    setHistory(forward
      ? { past: [...past, skin], future: future.slice(1) }
      : { past: past.slice(0, -1), future: [skin, ...future] });
    setSkin(target);
  }, [skin, history, setSkin]);
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'z' || event.defaultPrevented) return;
      if ((event.target as Element).closest('textarea, input:not([type=range]), [contenteditable], [role=dialog]')) return;
      event.preventDefault();
      step(event.shiftKey);
    }
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerup', finish);
    window.addEventListener('pointercancel', finish);
    window.addEventListener('blur', finish);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerup', finish);
      window.removeEventListener('pointercancel', finish);
      window.removeEventListener('blur', finish);
    };
  }, [finish, step]);
  function randomize() {
    const next: Skin = {
      ...pick(presets).skin, hue: Math.floor(Math.random() * 360), chroma: pick([0.1, 0.13, 0.17, 0.19]),
      radius: pick([0.35, 0.65, 1, 1.35]), density: pick([0.85, 0.94, 1, 1.1]),
      neutral: pick([-0.65, -0.3, 0, 0.35, 0.7]), pill: Math.random() > 0.5,
    };
    for (const group of locked) {
      for (const key of locks[group]) Object.assign(next, { [key]: skin[key] });
    }
    change(next);
  }
  function toggleLock(group: Lock) {
    setLocked((current) => current.includes(group) ? current.filter((item) => item !== group) : [...current, group]);
  }
  return { skin, base, softSkin, change, begin, step, history, compare, comparing, randomize, locked, toggleLock };
}

export type Editor = ReturnType<typeof useEditor>;
