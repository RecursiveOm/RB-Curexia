import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { prefetchRoute } from '../../routeLoaders.js';

const SHUTTER_CLOSE_MS = 400;
const SHUTTER_HOLD_MS = 100;
const STUCK_WATCHDOG_MS = 1800;

const ROUTE_PILL_LABELS = {
  '/': 'OVERVIEW',
  '/overview': 'OVERVIEW',
  '/mission': 'OUR MISSION',
  '/panacea': 'PANACEA OS',
  '/architecture': 'ARCHITECTURE',
  '/curenest': 'CURENEST',
  '/labonix': 'LABONIX',
  '/pharmixo': 'PHARMIXO',
  '/pulseport': 'PULSEPORT',
  '/network': 'PLUGINS SOCIAL',
  '/concierge': 'CONTACT US',
  '/404': 'NOT FOUND'
};

function getRouteLabel(urlOrPath) {
  try {
    const clean =
      new URL(urlOrPath, window.location.origin).pathname
        .toLowerCase()
        .replace(/\/+$/, '') || '/';
    return ROUTE_PILL_LABELS[clean] || clean.replace('/', '').toUpperCase();
  } catch {
    return 'RB CUREXIA';
  }
}

export default function PageTransitionCurtain() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isClosed, setIsClosed] = useState(false);
  const [destLabel, setDestLabel] = useState(() => getRouteLabel(location.pathname));

  const isFirstMount = useRef(true);
  const navigatingRef = useRef(false);
  const transitionIdRef = useRef(0);
  const currentRouteRef = useRef(location.pathname + location.search);
  const closeTimerRef = useRef(null);
  const openTimerRef = useRef(null);
  const watchdogTimerRef = useRef(null);

  const clearAllTimers = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (watchdogTimerRef.current) {
      clearTimeout(watchdogTimerRef.current);
      watchdogTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    currentRouteRef.current = location.pathname + location.search;
  }, [location.pathname, location.search]);

  useEffect(() => clearAllTimers, [clearAllTimers]);

  const transitionTo = useCallback(
    (url, { isExternal = false } = {}) => {
      if (!url) return;

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        clearAllTimers();
        navigatingRef.current = false;
        setIsClosed(false);
        if (isExternal) {
          window.location.href = url;
        } else {
          prefetchRoute(url);
          navigate(url);
          if (!url.includes('#')) {
            window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
          }
        }
        return;
      }

      // Cancel any in-flight transition cleanly so rapid clicks always resolve to the newest target
      clearAllTimers();
      const myId = ++transitionIdRef.current;
      navigatingRef.current = true;

      setDestLabel(getRouteLabel(url));
      setIsClosed(true);

      // Start prefetching target route chunk right away while curtain closes
      const prefetchPromise = isExternal ? Promise.resolve() : prefetchRoute(url);

      // Failsafe watchdog guarantees shutter can never stay permanently stuck closed
      watchdogTimerRef.current = setTimeout(() => {
        if (transitionIdRef.current === myId) {
          setIsClosed(false);
          navigatingRef.current = false;
        }
      }, STUCK_WATCHDOG_MS);

      closeTimerRef.current = setTimeout(async () => {
        if (transitionIdRef.current !== myId) return;

        if (isExternal) {
          window.location.href = url;
          return;
        }

        // Wait briefly if slow CDN hasn't finished lazy chunk yet (capped at 700ms)
        await Promise.race([
          prefetchPromise,
          new Promise((resolve) => setTimeout(resolve, 700))
        ]);
        if (transitionIdRef.current !== myId) return;

        navigate(url);
        const hashIdx = url.indexOf('#');
        const targetHash = hashIdx >= 0 ? url.slice(hashIdx + 1) : '';
        if (!targetHash) {
          window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
        }

        openTimerRef.current = setTimeout(() => {
          if (transitionIdRef.current !== myId) return;
          if (watchdogTimerRef.current) {
            clearTimeout(watchdogTimerRef.current);
            watchdogTimerRef.current = null;
          }
          setIsClosed(false);
          navigatingRef.current = false;
        }, SHUTTER_HOLD_MS);
      }, SHUTTER_CLOSE_MS);
    },
    [clearAllTimers, navigate]
  );

  // Prefetch internal links lightly on hover / focus so click transitions feel instant
  useEffect(() => {
    const onPointerPrefetch = (e) => {
      const anchor = e.target?.closest?.('a[href]');
      if (!anchor) return;
      const rawHref = anchor.getAttribute('href');
      if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) return;
      try {
        const targetUrl = new URL(anchor.href, window.location.origin);
        if (targetUrl.origin === window.location.origin) {
          prefetchRoute(targetUrl.pathname);
        }
      } catch {
        // Ignore malformed URLs
      }
    };

    document.addEventListener('pointerenter', onPointerPrefetch, { capture: true, passive: true });
    document.addEventListener('focusin', onPointerPrefetch, { capture: true, passive: true });
    return () => {
      document.removeEventListener('pointerenter', onPointerPrefetch, { capture: true });
      document.removeEventListener('focusin', onPointerPrefetch, { capture: true });
    };
  }, []);

  // Expose global transitionTo(url) API
  useEffect(() => {
    window.transitionTo = (url) => {
      if (!url) return;
      try {
        const target = new URL(url, window.location.href);
        if (target.origin !== window.location.origin) {
          transitionTo(target.href, { isExternal: true });
        } else {
          transitionTo(target.pathname + target.search + target.hash, { isExternal: false });
        }
      } catch {
        transitionTo(url, { isExternal: true });
      }
    };
    return () => {
      delete window.transitionTo;
    };
  }, [transitionTo]);

  // Intercept internal route <Link> / <NavLink> clicks globally across the site
  useEffect(() => {
    const handleDocumentClick = (e) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const anchor = e.target?.closest?.('a[href]');
      if (!anchor) return;

      const targetAttr = anchor.getAttribute('target');
      if (targetAttr && targetAttr.toLowerCase() !== '_self') return;
      if (anchor.hasAttribute('download')) return;

      const rawHref = anchor.getAttribute('href');
      if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) {
        return;
      }

      let targetUrl;
      try {
        targetUrl = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (targetUrl.origin !== window.location.origin) return;

      const targetRoute = targetUrl.pathname + targetUrl.search;
      if (targetRoute === currentRouteRef.current) {
        return;
      }

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      e.preventDefault();
      transitionTo(targetRoute + targetUrl.hash, { isExternal: false });
    };

    document.addEventListener('click', handleDocumentClick, true);
    return () => {
      document.removeEventListener('click', handleDocumentClick, true);
    };
  }, [transitionTo]);

  // Browser Back / Forward (popstate) handler: release any active curtain & avoid fighting popstate swap
  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }

    if (navigatingRef.current) return;

    // Popstate already swapped the page immediately; do not re-slam the shutter mid-paint
    clearAllTimers();
    transitionIdRef.current += 1;
    navigatingRef.current = false;
    setIsClosed(false);
  }, [location.pathname, clearAllTimers]);

  return (
    <div
      id="rbShutter"
      aria-hidden="true"
      className={`rb-shutter ${isClosed ? 'is-closed' : ''}`}
    >
      <div className="rb-blade rb-blade-top" />
      <div className="rb-blade rb-blade-bot" />

      {/* Center Champagne-to-Cyan Seam Line + Destination Pill */}
      <div className="rb-seam">
        <div className="rb-seam-line" />
        <div className="rb-seam-pill">
          <span>{destLabel}</span>
        </div>
      </div>
    </div>
  );
}
