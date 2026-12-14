import { lazy, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import '../styles/index.css';
import './handbook.css';
import '../templates/templates.css';
import './docs/docs.css';
import { DocsShell } from './docs/DocsShell';
import { AccessibilityPage, ReferencePage, StartPage, ThemingPage } from './pages/prose';

const Gallery = lazy(() => import('./App'));
const ComponentPage = lazy(() => import('./pages/ComponentPage'));
const SkinsPage = lazy(() => import('./pages/Skins'));

// Handbook only: a skin is a separate stylesheet, so the preview loads the same file
// an application would import. Nothing about skins is runtime state.
const skin = new URLSearchParams(location.search).get('skin') ?? import.meta.env.VITE_HANDBOOK_SKIN;
const skins: Record<string, () => Promise<unknown>> = {
  soft: () => import('../styles/skins/soft.css'),
};
await skins[skin ?? '']?.();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* `BASE_URL` is `/` in development and the Pages subpath in the deployed build,
        so a link keeps working in both without a second routing scheme. */}
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<DocsShell />}>
          <Route index element={<StartPage />} />
          <Route path="theming" element={<ThemingPage />} />
          <Route path="skins" element={<SkinsPage />} />
          <Route path="accessibility" element={<AccessibilityPage />} />
          <Route path="components" element={<Gallery />} />
          <Route path="components/:id" element={<ComponentPage />} />
          <Route path="reference" element={<ReferencePage />} />
          <Route path="*" element={<StartPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
