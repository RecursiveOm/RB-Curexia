import { useEffect, useRef, useState } from 'react';

export default function MarqueeRibbons() {
  const [marqueeInView, setMarqueeInView] = useState(true);
  const marqueeRef = useRef(null);

  useEffect(() => {
    const el = marqueeRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => setMarqueeInView(entries[0]?.isIntersecting ?? true),
      { rootMargin: '120px 0px', threshold: 0.01 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={marqueeRef}
      className={`relative py-14 sm:py-16 overflow-hidden select-none bg-[linear-gradient(180deg,#120222_0%,#16052B_38%,#100420_72%,#0B0314_100%)] ${
        marqueeInView ? '' : 'marquee-paused'
      }`}
    >
      <div className="-rotate-2 scale-105 bg-[#1D0B38]/90 border-y border-purple-400/25 py-3 mb-[-18px]">
        <div className="marquee-track-rev gap-8 text-xs font-mono uppercase tracking-[0.22em] text-purple-200/80">
          <span>✦ PANACEA CLINICAL OS</span>
          <span>✦ CURENEST WARD TELEMETRY</span>
          <span>✦ LABONIX 42MS PATHOLOGY</span>
          <span>✦ PHARMIXO GPS PHARMACY</span>
          <span>✦ PULSEPORT BIOMETRICS</span>
          <span>✦ PLUGINS SOCIAL</span>
          <span>✦ PANACEA CLINICAL OS</span>
          <span>✦ CURENEST WARD TELEMETRY</span>
          <span>✦ LABONIX 42MS PATHOLOGY</span>
          <span>✦ PHARMIXO GPS PHARMACY</span>
          <span>✦ PULSEPORT BIOMETRICS</span>
          <span>✦ PLUGINS SOCIAL</span>
        </div>
      </div>

      <div className="rotate-2 scale-105 bg-gradient-to-r from-purple-600 via-fuchsia-500 to-amber-400 py-3.5 shadow-[0_0_45px_rgba(217,70,239,0.55)]">
        <div className="marquee-track gap-8 text-xs font-display font-bold uppercase tracking-[0.18em] text-white">
          <span>ZERO PAPER FRAGMENTATION</span>
          <span>•</span>
          <span>HANDWRITING OCR AI</span>
          <span>•</span>
          <span>0.8s FACIAL CHECK-IN</span>
          <span>•</span>
          <span>CRYPTOGRAPHIC e-Rx</span>
          <span>•</span>
          <span>MUMBAI &amp; PUNE CLINICAL NETWORK</span>
          <span>•</span>
          <span>ZERO PAPER FRAGMENTATION</span>
          <span>•</span>
          <span>HANDWRITING OCR AI</span>
          <span>•</span>
          <span>0.8s FACIAL CHECK-IN</span>
          <span>•</span>
          <span>CRYPTOGRAPHIC e-Rx</span>
          <span>•</span>
          <span>MUMBAI &amp; PUNE CLINICAL NETWORK</span>
          <span>•</span>
        </div>
      </div>
    </div>
  );
}
