import { lazy, StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import '../styles/index.css';
import './handbook.css';
import '../templates/templates.css';
import './docs/docs.css';
import { DocsShell, LoadBoundary } from './docs/DocsShell';
import { SkinProvider } from './docs/skin';
import { PAGES } from './docs/nav';
import { AccessibilityPage, ArchitecturePage, ReferencePage, StartPage, ThemingPage } from './pages/prose';
import { ComponentRoute } from './pages/ComponentRoute';

const ShotPage = lazy(() => import('./pages/ShotPage'));
const Application = lazy(() => import('./pages/Application'));
const TemplatePage = lazy(() => import('./pages/Templates'));
const Gallery = lazy(() => import('./App'));

const views = {
  start: StartPage,
  architecture: ArchitecturePage,
  accessibility: AccessibilityPage,
  theming: ThemingPage,
  skins: lazy(() => import('./pages/Skins')),
  components: Gallery,
  templates: Gallery,
  reference: ReferencePage,
};

// Static hosts add a directory slash. Use the same URL as client navigation
// before the router matches sidebar links and page metadata.
const url = new URL(location.href);
if (url.pathname !== import.meta.env.BASE_URL && url.pathname.endsWith('/')) {
  url.pathname = url.pathname.slice(0, -1);
  history.replaceState(history.state, '', url);
}

// The workshop describes the stylesheet that actually loaded. A stale skin
// URL or missing CSS must leave the default handbook usable.
const skin = url.searchParams.get('skin') ?? import.meta.env.VITE_HANDBOOK_SKIN;
if (skin === 'soft') {
  try {
    await import('../styles/skins/soft.css');
    document.documentElement.dataset.skin = skin;
  } catch {
    // The default skin is part of the main stylesheet.
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* `BASE_URL` is `/` in development and the Pages subpath in the deployed build,
        so a link keeps working in both without a second routing scheme. */}
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <SkinProvider>
        <Handbook />
      </SkinProvider>
    </BrowserRouter>
  </StrictMode>,
);

function Handbook() {
  return (
    <Routes>
      <Route path="templates/apps/:id/preview" element={<Suspense fallback={<p>载入应用…</p>}><Application /></Suspense>} />
      <Route path="shot/:id" element={<Suspense fallback={null}><ShotPage /></Suspense>} />
      <Route path="skins" element={
        <LoadBoundary fallback={<a href="">重新加载皮肤工坊</a>}>
          <Suspense fallback={<p className="docs-loading">载入皮肤工坊…</p>}><views.skins /></Suspense>
        </LoadBoundary>
      } />
      <Route element={<DocsShell />}>
        {PAGES.filter(({ id }) => id !== 'skins').map(({ id, path }) => <Route key={path} path={path} Component={views[id]} />)}
        <Route path="components/:id" element={<ComponentRoute />} />
        <Route path="templates/blocks/:id" element={<ComponentRoute block />} />
        <Route path="templates/apps/:id" element={<TemplatePage />} />
        <Route path="*" element={<StartPage />} />
      </Route>
    </Routes>
  );
}
