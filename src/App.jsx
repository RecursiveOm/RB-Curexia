import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import SiteLayout from './components/layout/SiteLayout.jsx';
import { ROUTE_LOADERS } from './routeLoaders.js';

// Keep landing route instant; code-split secondary routes with shared prefetch loaders
const OverviewPage = lazy(ROUTE_LOADERS['/overview']);
const MissionPage = lazy(ROUTE_LOADERS['/mission']);
const PanaceaPage = lazy(ROUTE_LOADERS['/panacea']);
const ArchitecturePage = lazy(ROUTE_LOADERS['/architecture']);
const NetworkPage = lazy(ROUTE_LOADERS['/network']);
const ConciergePage = lazy(ROUTE_LOADERS['/concierge']);

const CureNestPage = lazy(ROUTE_LOADERS['/curenest']);
const LabonixPage = lazy(ROUTE_LOADERS['/labonix']);
const PharmixoPage = lazy(ROUTE_LOADERS['/pharmixo']);
const PulsePortPage = lazy(ROUTE_LOADERS['/pulseport']);
const NotFoundPage = lazy(ROUTE_LOADERS['/404']);

import { initSmoothScroll } from './components/animations/initSmoothScroll.js';
import { recordVisitorSession } from './firebase/services.js';

export default function App() {
  useEffect(() => {
    const cleanupScroll = initSmoothScroll();

    // Initial visitor session reporting
    try {
      const sessionKey = 'rbcurexia_visit_reported';
      if (!sessionStorage.getItem(sessionKey)) {
        sessionStorage.setItem(sessionKey, String(Date.now()));
        recordVisitorSession({
          referrer: document.referrer || 'Direct / Bookmark',
          path: window.location.pathname + window.location.search,
          language: navigator.language || 'en',
          screen: `${window.innerWidth}x${window.innerHeight}`,
          timezone: Intl?.DateTimeFormat?.().resolvedOptions?.().timeZone || 'unknown'
        });
      }
    } catch {
      // Ignore strict storage restrictions
    }

    return cleanupScroll;
  }, []);

  return (
    <BrowserRouter>
      <SiteLayout>
        <Suspense fallback={<div className="min-h-screen bg-[#0B0314]" aria-hidden="true" />}>
          <Routes>
            <Route path="/" element={<Navigate to="/overview" replace />} />

            {/* Six Primary Numbered Pages */}
            <Route path="/overview" element={<OverviewPage />} />
            <Route path="/mission" element={<MissionPage />} />
            <Route path="/panacea" element={<PanaceaPage />} />
            <Route path="/architecture" element={<ArchitecturePage />} />
            <Route path="/network" element={<NetworkPage />} />
            <Route path="/concierge" element={<ConciergePage />} />

            {/* Specialized Product Platforms */}
            <Route path="/curenest" element={<CureNestPage />} />
            <Route path="/labonix" element={<LabonixPage />} />
            <Route path="/pharmixo" element={<PharmixoPage />} />
            <Route path="/pulseport" element={<PulsePortPage />} />

            {/* Safe Fallback for Unknown Routes */}
            <Route path="/404" element={<NotFoundPage />} />
            <Route path="*" element={<Navigate to="/404" replace />} />
          </Routes>
        </Suspense>
      </SiteLayout>
    </BrowserRouter>
  );
}
