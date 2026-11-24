import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import '../styles/index.css';
import './handbook.css';
import '../templates/templates.css';
import { App } from './App';

// Handbook only: a skin is a separate stylesheet, so the preview loads the same file
// an application would import. Nothing about skins is runtime state.
const skin = new URLSearchParams(location.search).get('skin') ?? import.meta.env.VITE_HANDBOOK_SKIN;
const skins: Record<string, () => Promise<unknown>> = {
  soft: () => import('../styles/skins/soft.css'),
};
await skins[skin ?? '']?.();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
