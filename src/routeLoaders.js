import OverviewPage from './pages/OverviewPage.jsx';

export const ROUTE_LOADERS = {
  '/overview': () => Promise.resolve({ default: OverviewPage }),
  '/mission': () => import('./pages/MissionPage.jsx'),
  '/panacea': () => import('./pages/PanaceaPage.jsx'),
  '/architecture': () => import('./pages/ArchitecturePage.jsx'),
  '/network': () => import('./pages/NetworkPage.jsx'),
  '/concierge': () => import('./pages/ConciergePage.jsx'),
  '/curenest': () => import('./pages/CureNestPage.jsx'),
  '/labonix': () => import('./pages/LabonixPage.jsx'),
  '/pharmixo': () => import('./pages/PharmixoPage.jsx'),
  '/pulseport': () => import('./pages/PulsePortPage.jsx'),
  '/404': () => import('./pages/NotFoundPage.jsx')
};

const prefetchedRoutes = new Set(['/overview']);

/**
 * Starts downloading the JS chunk for an internal route ahead of navigation
 * so Suspense renders instantaneously with zero blank screen flash.
 */
export function prefetchRoute(urlOrPath) {
  try {
    const pathname =
      new URL(urlOrPath, window.location.origin).pathname
        .toLowerCase()
        .replace(/\/+$/, '') || '/overview';
    const loader = ROUTE_LOADERS[pathname === '/' ? '/overview' : pathname];
    if (!loader) return Promise.resolve();
    if (!prefetchedRoutes.has(pathname)) {
      prefetchedRoutes.add(pathname);
    }
    return loader().catch(() => {});
  } catch {
    return Promise.resolve();
  }
}
