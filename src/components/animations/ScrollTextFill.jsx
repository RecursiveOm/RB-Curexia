import { useEffect, useMemo, useRef } from 'react';

/**
 * PulsePort-style scroll-linked text contrast fill.
 * Uses GPU-composited opacity on individual word spans and cached geometry bounds
 * so downward/upward scrubbing runs smoothly without layout recalculation.
 */
export default function ScrollTextFill({
  id,
  segments = [],
  className = ''
}) {
  const containerRef = useRef(null);
  const lastLitRef = useRef(-1);

  const tokens = useMemo(() => {
    const out = [];
    segments.forEach((seg) => {
      const words = String(seg.text || '')
        .trim()
        .split(/\s+/)
        .filter(Boolean);
      words.forEach((word) => {
        out.push({ word, grad: Boolean(seg.grad) });
      });
    });
    return out;
  }, [segments]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const wordEls = Array.from(el.querySelectorAll('.scroll-word'));
    if (!wordEls.length) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      wordEls.forEach((w) => w.classList.add('is-lit'));
      return;
    }

    let rafId = null;
    let docTop = 0;
    let boxHeight = 160;
    let vh = window.innerHeight || 800;

    const recalc = () => {
      vh = window.innerHeight || 800;
      const r = el.getBoundingClientRect();
      docTop = r.top + window.scrollY;
      boxHeight = r.height || 160;
    };

    const updateReveal = () => {
      rafId = null;
      const currentTop = docTop - window.scrollY;
      const progress = Math.min(1, Math.max(0, (vh * 0.84 - currentTop) / (boxHeight + vh * 0.22)));
      const nextCount = Math.max(3, Math.round(progress * wordEls.length));

      if (nextCount !== lastLitRef.current) {
        lastLitRef.current = nextCount;
        for (let i = 0; i < wordEls.length; i++) {
          wordEls[i].classList.toggle('is-lit', i < nextCount);
        }
      }
    };

    const schedule = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateReveal);
      }
    };

    const onResize = () => {
      recalc();
      schedule();
    };

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onResize) : null;
    ro?.observe(el);

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    recalc();
    updateReveal();

    return () => {
      ro?.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', onResize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [tokens.length]);

  return (
    <h2 id={id} ref={containerRef} className={className}>
      {tokens.map((tok, idx) => (
        <span key={`${idx}-${tok.word}`}>
          <span className={`scroll-word ${tok.grad ? 'is-grad' : ''} ${idx < 3 ? 'is-lit' : ''}`}>
            {tok.word}
          </span>
          {idx < tokens.length - 1 && ' '}
        </span>
      ))}
    </h2>
  );
}
