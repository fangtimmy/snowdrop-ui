import { Prose } from '../docs/Prose';
import gettingStarted from '../../docs/getting-started.md?raw';
import theming from '../../docs/theming.md?raw';
import accessibility from '../../docs/accessibility.md?raw';
import reference from '../../docs/reference.md?raw';

/** The prose pages are the Markdown files in `docs/`, rendered as they are. */

export function StartPage() {
  return <Prose source={gettingStarted} />;
}

export function ThemingPage() {
  return <Prose source={theming} />;
}

export function AccessibilityPage() {
  return <Prose source={accessibility} />;
}

export function ReferencePage() {
  return <Prose source={reference} />;
}
