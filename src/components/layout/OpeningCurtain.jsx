import { useEffect, useState } from 'react';

export default function OpeningCurtain() {
  const [hidden, setHidden] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setHidden(true);
      setRemoved(true);
      return;
    }

    const hideTimer = setTimeout(() => {
      setHidden(true);
    }, 200);

    const removeTimer = setTimeout(() => {
      setRemoved(true);
    }, 560);

    return () => {
      clearTimeout(hideTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (removed) return null;

  return (
    <div
      id="preloader"
      aria-hidden="true"
      className={hidden ? 'is-hidden' : ''}
    >
      <div className="relative w-20 h-20 rounded-full flex items-center justify-center">
        <div className="absolute inset-0 rounded-full border-2 border-fuchsia-500/80 shadow-[0_0_30px_rgba(217,70,239,0.75)] animate-pulse" />
        <img
          src="/assets/rbcurexia-monogram-sm.webp"
          alt="RB Curexia"
          width="44"
          height="44"
          className="w-11 h-11 object-contain relative z-10"
        />
      </div>

      <svg width="210" height="36" viewBox="0 0 210 36" fill="none">
        <path
          className="ecg-path"
          d="M0 18 H56 L68 18 L76 4 L86 32 L96 10 L104 22 L112 18 H210"
          stroke="url(#preloaderEcgGrad)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <defs>
          <linearGradient id="preloaderEcgGrad" x1="0" y1="0" x2="210" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#A855F7" />
            <stop offset="0.55" stopColor="#D946EF" />
            <stop offset="1" stopColor="#FDBA74" />
          </linearGradient>
        </defs>
      </svg>

      <span className="font-display font-semibold text-xl tracking-wide grad-serif">
        RBCurexia Ecosystem
      </span>
    </div>
  );
}
