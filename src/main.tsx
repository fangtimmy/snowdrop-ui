import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import '../styles/index.css';
import './handbook.css';
import '../templates/templates.css';
import { App } from './App';

// Handbook only: the preview loads the same variable overrides an app would copy.
const appearance = new URLSearchParams(location.search).get('appearance');
if (appearance === 'flat' || (appearance === null && import.meta.env.VITE_HANDBOOK_APPEARANCE === 'flat')) {
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = `${import.meta.env.BASE_URL}flat.css`;
  document.head.append(stylesheet);
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
