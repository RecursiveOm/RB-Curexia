/**
 * Lightweight native-first anchor smooth scrolling.
 * Keeps browser hardware momentum untouched (zero wheel hijack, zero 60Hz idle ticker)
 * so desktop trackpads, mouse wheels, and mobile touch stay locked at 60fps.
 */
export function initSmoothScroll() {
  if (typeof window === 'undefined') return () => {};

  const handleAnchorClick = (e) => {
    const anchor = e.target?.closest?.('a[href^="#"]');
    if (!anchor) return;
    const href = anchor.getAttribute('href');
    if (!href || href === '#' || href === '#!') return;
    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const top = target.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({
      top: Math.max(0, top),
      left: 0,
      behavior: reduced ? 'auto' : 'smooth'
    });
  };

  document.addEventListener('click', handleAnchorClick);

  return () => {
    document.removeEventListener('click', handleAnchorClick);
  };
}
