import { StrictMode } from 'react';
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
import { ComponentRoute } from './pages/ComponentRoute';

// Static hosts add a directory slash. Use the same URL as client navigation
// before the router matches sidebar links and page metadata.
const url = new URL(location.href);
if (url.pathname !== import.meta.env.BASE_URL && url.pathname.endsWith('/')) {
  url.pathname = url.pathname.slice(0, -1);
  history.replaceState(history.state, '', url);
}

// Handbook only: a skin is a separate stylesheet, so the preview loads the same file
// an application would import. Nothing about skins is runtime state.
const skin = url.searchParams.get('skin') ?? import.meta.env.VITE_HANDBOOK_SKIN;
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
          <Route path="components/:id" element={<ComponentRoute />} />
          <Route path="*" element={<StartPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
