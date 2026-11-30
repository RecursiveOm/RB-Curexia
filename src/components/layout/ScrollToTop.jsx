import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const prevPathRef = useRef(null);

  useEffect(() => {
    const isInitialMount = prevPathRef.current === null;
    prevPathRef.current = pathname;

    if (hash) {
      const id = hash.slice(1);
      const scrollToTarget = (el) => {
        if (!el) return false;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const top = el.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({ top: Math.max(0, top), left: 0, behavior: reduced ? 'auto' : 'smooth' });
        return true;
      };

      const existing = document.getElementById(id);
      if (existing) {
        const t = setTimeout(() => scrollToTarget(document.getElementById(id)), 60);
        return () => clearTimeout(t);
      }

      let done = false;
      const watchRoot = document.querySelector('main') || document.body;
      const mut =
        typeof MutationObserver !== 'undefined' && watchRoot
          ? new MutationObserver(() => {
              if (done) return;
              const target = document.getElementById(id);
              if (target) {
                done = true;
                mut.disconnect();
                setTimeout(() => scrollToTarget(target), 50);
              }
            })
          : null;

      mut?.observe(watchRoot, { childList: true, subtree: true });
      const giveUpTimer = setTimeout(() => {
        if (!done) {
          done = true;
          mut?.disconnect();
          scrollToTarget(document.getElementById(id));
        }
      }, 2400);

      return () => {
        done = true;
        clearTimeout(giveUpTimer);
        mut?.disconnect();
      };
    }

    // Preserve mid-page scroll position on initial reload
    if (isInitialMount && window.scrollY > 10) {
      return undefined;
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
}
