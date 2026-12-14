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
import { PAGES } from './docs/nav';
import { StartPage } from './pages/prose';

const ComponentPage = lazy(() => import('./pages/ComponentPage'));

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
          {PAGES.map(({ path, Page }) => <Route key={path} path={path} element={<Page />} />)}
          <Route path="components/:id" element={<ComponentPage />} />
          <Route path="*" element={<StartPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
