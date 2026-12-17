import { lazy } from 'react';
import { Prose } from '../docs/Prose';
import gettingStarted from '../../docs/getting-started.md?prose';
import theming from '../../docs/theming.md?prose';
import accessibility from '../../docs/accessibility.md?prose';
import architecture from '../../docs/architecture.md?prose';

export function StartPage() {
  return <Prose html={gettingStarted} />;
}

export function ThemingPage() {
  return <Prose html={theming} />;
}

export function AccessibilityPage() {
  return <Prose html={accessibility} />;
}

export function ArchitecturePage() {
  return <Prose html={architecture} />;
}

export const ReferencePage = lazy(async () => {
  const { default: html } = await import('../../docs/reference.md?prose');
  return { default: () => <Prose html={html} /> };
});
