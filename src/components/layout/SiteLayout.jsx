import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import MainHeader from './MainHeader.jsx';
import NavigationOverlay from './NavigationOverlay.jsx';
import GlobalFooter from './GlobalFooter.jsx';
import ScrollToTop from './ScrollToTop.jsx';
import FilmGrain from './FilmGrain.jsx';
import ProductLightbox from './ProductLightbox.jsx';
import OpeningCurtain from './OpeningCurtain.jsx';
import PageTransitionCurtain from './PageTransitionCurtain.jsx';
import ScrollProgressBar from '../animations/ScrollProgressBar.jsx';
import { useScrollAnimations } from '../animations/useScrollAnimations.js';
import { recordVisitorSession } from '../../firebase/services.js';

export default function SiteLayout({ children }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useScrollAnimations(location.pathname);

  // Log visitor session telemetry on route transitions
  useEffect(() => {
    try {
      recordVisitorSession({
        referrer: document.referrer || 'Direct / Internal Navigation',
        path: location.pathname + location.search,
        language: navigator.language || 'en',
        screen: `${window.innerWidth}x${window.innerHeight}`,
        timezone: Intl?.DateTimeFormat?.().resolvedOptions?.().timeZone || 'unknown'
      });
    } catch {
      // Ignore if sessionStorage or analytics are blocked by strict user policies
    }
  }, [location.pathname, location.search]);

  return (
    <div className="relative min-h-screen bg-[#0B0314] text-[#F8F5FF] flex flex-col font-sans selection:bg-fuchsia-500 selection:text-white">
      <ScrollProgressBar />
      <OpeningCurtain />
      <PageTransitionCurtain />
      <ScrollToTop />
      <FilmGrain />

      {/* Subtle Static Ambient Nebula Layer (zero per-frame WebGL cost) */}
      <div
        aria-hidden="true"
        className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(1.5px 1.5px at 14% 22%, rgba(237,232,208,0.55), transparent), radial-gradient(1px 1px at 42% 14%, rgba(217,70,239,0.5), transparent), radial-gradient(1.5px 1.5px at 78% 28%, rgba(56,189,248,0.45), transparent), radial-gradient(1px 1px at 26% 64%, rgba(192,132,252,0.45), transparent), radial-gradient(1.5px 1.5px at 88% 72%, rgba(237,232,208,0.45), transparent), radial-gradient(1px 1px at 62% 86%, rgba(217,70,239,0.4), transparent)'
        }}
      />

      {/* Main Global Navigation */}
      <MainHeader
        isMenuOpen={isMenuOpen}
        onOpenMenu={() => setIsMenuOpen(true)}
      />

      {/* Mobile / Tablet Slide-Over Navigation Index */}
      <NavigationOverlay
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
      />

      {/* Page Content Outlet */}
      <main className="relative z-10 flex-1 w-full flex flex-col">
        {children}
      </main>

      {/* Single Unified Global Footer */}
      <GlobalFooter />

      {/* Global Product Lightbox Modal */}
      <ProductLightbox />
    </div>
  );
}
