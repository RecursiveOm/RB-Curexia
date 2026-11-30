import { useEffect, useState } from 'react';

const REVEAL_SELECTOR = '.reveal, .reveal-stagger, .reveal-wipe, .reveal-zoom, .reveal-scale, .timeline-draw';

/**
 * Synchronously mark anything currently in or above the viewport as visible
 * so refreshes halfway down a page and filter changes never leave content hidden.
 */
export function revealVisibleNow(root = document) {
  const els = Array.from(root.querySelectorAll(REVEAL_SELECTOR));
  const vh = window.innerHeight || 800;
  for (const el of els) {
    if (el.classList.contains('in')) continue;
    const rect = el.getBoundingClientRect();
    if (rect.top < vh * 1.08) {
      el.classList.add('in');
    }
  }
}

/**
 * Route-aware + React.lazy-safe reveal, stagger, and cached desktop image parallax engine.
 * Caches geometry outside the scroll hot loop to avoid forced layout recalculations during scroll.
 */
export function useScrollAnimations(routeKey) {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const observedSet = new WeakSet();
    const pendingSet = new Set();
    let parallaxCache = [];
    let obs = null;

    const indexStaggers = (root) => {
      root.querySelectorAll('.reveal-stagger').forEach((container) => {
        const items = container.querySelectorAll(':scope > *');
        items.forEach((child, idx) => {
          child.style.setProperty('--si', String(Math.min(idx, 10)));
        });
      });
    };

    const cacheParallaxBounds = (root) => {
      if (reduced || window.innerWidth < 1024) {
        parallaxCache.forEach((item) => {
          if (item.el.style.transform) item.el.style.transform = '';
        });
        parallaxCache = [];
        return;
      }

      const els = Array.from(root.querySelectorAll('[data-parallax]'));
      parallaxCache = els.map((el) => {
        el.style.transform = '';
        const rect = el.getBoundingClientRect();
        const speed = Number.parseFloat(el.getAttribute('data-parallax') || '12');
        return {
          el,
          docCenter: rect.top + window.scrollY + rect.height * 0.5,
          height: rect.height,
          speed
        };
      });
    };

    const scanDOM = () => {
      const root = document;
      indexStaggers(root);
      cacheParallaxBounds(root);
      const els = Array.from(root.querySelectorAll(REVEAL_SELECTOR));

      if (reduced || typeof IntersectionObserver === 'undefined') {
        els.forEach((el) => el.classList.add('in'));
        pendingSet.clear();
        return;
      }

      const vh = window.innerHeight || 800;
      for (const el of els) {
        if (el.classList.contains('in')) {
          pendingSet.delete(el);
          continue;
        }
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 1.08) {
          el.classList.add('in');
          pendingSet.delete(el);
          if (obs) obs.unobserve(el);
        } else if (!observedSet.has(el)) {
          observedSet.add(el);
          pendingSet.add(el);
          if (obs) obs.observe(el);
        }
      }
    };

    if (!reduced && typeof IntersectionObserver !== 'undefined') {
      obs = new IntersectionObserver(
        (entries) => {
          const vh = window.innerHeight || 800;
          for (const entry of entries) {
            if (entry.isIntersecting || entry.boundingClientRect.top < vh * 1.05) {
              entry.target.classList.add('in');
              pendingSet.delete(entry.target);
              obs.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.01, rootMargin: '80px 0px -10px 0px' }
      );
    }

    let scrollRafId = null;
    const onFrameUpdate = () => {
      scrollRafId = null;
      const vh = window.innerHeight || 800;
      const scrollY = window.scrollY;

      if (pendingSet.size > 0) {
        for (const el of Array.from(pendingSet)) {
          if (!el.isConnected || el.classList.contains('in')) {
            pendingSet.delete(el);
            continue;
          }
          const rect = el.getBoundingClientRect();
          if (rect.top < vh * 1.08) {
            el.classList.add('in');
            pendingSet.delete(el);
            obs?.unobserve(el);
          }
        }
      }

      if (reduced || window.innerWidth < 1024 || parallaxCache.length === 0) return;

      const viewCenter = scrollY + vh * 0.5;
      for (const item of parallaxCache) {
        if (!item.el.isConnected) continue;
        const dist = item.docCenter - viewCenter;
        if (Math.abs(dist) > vh * 0.8 + item.height * 0.5) continue;
        const centerOffset = dist / vh;
        const y = Math.max(-item.speed, Math.min(item.speed, centerOffset * item.speed * -1.4));
        item.el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
      }
    };

    const scheduleFrame = () => {
      if (pendingSet.size === 0 && (window.innerWidth < 1024 || parallaxCache.length === 0)) return;
      if (scrollRafId === null) {
        scrollRafId = window.requestAnimationFrame(onFrameUpdate);
      }
    };

    let mutTimer = null;
    const watchRoot = document.querySelector('main') || document.body;
    const mutObs =
      typeof MutationObserver !== 'undefined' && watchRoot
        ? new MutationObserver(() => {
            if (mutTimer !== null) return;
            mutTimer = window.requestAnimationFrame(() => {
              mutTimer = null;
              scanDOM();
              scheduleFrame();
            });
          })
        : null;

    mutObs?.observe(watchRoot, { childList: true, subtree: true });

    const handleResize = () => {
      scanDOM();
      scheduleFrame();
    };

    window.addEventListener('scroll', scheduleFrame, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    scanDOM();
    onFrameUpdate();
    const t = setTimeout(() => {
      scanDOM();
      onFrameUpdate();
    }, 180);

    return () => {
      clearTimeout(t);
      if (mutTimer !== null) window.cancelAnimationFrame(mutTimer);
      mutObs?.disconnect();
      obs?.disconnect();
      pendingSet.clear();
      window.removeEventListener('scroll', scheduleFrame);
      window.removeEventListener('resize', handleResize);
      if (scrollRafId !== null) window.cancelAnimationFrame(scrollRafId);
    };
  }, [routeKey]);
}

/**
 * Re-assigns stagger indices when interactive grids add/filter items dynamically.
 */
export function useDynamicStaggerRefresh(containerRef, dep) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const items = container.querySelectorAll(':scope > *');
    items.forEach((child, idx) => {
      child.style.setProperty('--si', String(Math.min(idx, 10)));
    });
    container.classList.add('in');
  }, [containerRef, dep]);
}

/**
 * Scroll-scrubbed gentle 3D rotation toward face-on using cached geometry bounds.
 */
export function useScrollTiltFaceOn(targetRef) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    const el = targetRef.current;
    if (!el) return;

    if (reducedMotion || window.innerWidth < 768) {
      el.style.transform = '';
      return;
    }

    let rafId = null;
    let docTop = 0;
    let vh = window.innerHeight || 800;

    const recalc = () => {
      vh = window.innerHeight || 800;
      const prev = el.style.transform;
      el.style.transform = '';
      docTop = el.getBoundingClientRect().top + window.scrollY;
      el.style.transform = prev;
    };

    const updateTilt = () => {
      rafId = null;
      const currentTop = docTop - window.scrollY;
      const enterProgress = Math.min(1, Math.max(0, (vh - currentTop) / (vh * 0.62)));
      const deg = (1 - enterProgress) * 10;
      const scale = 0.96 + enterProgress * 0.04;
      el.style.transform = `perspective(2000px) rotateX(${deg.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
    };

    const schedule = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateTilt);
      }
    };

    const onResize = () => {
      recalc();
      schedule();
    };

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onResize) : null;
    ro?.observe(document.documentElement);

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    recalc();
    updateTilt();

    return () => {
      ro?.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', onResize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (el) el.style.transform = '';
    };
  }, [targetRef, reducedMotion]);
}
