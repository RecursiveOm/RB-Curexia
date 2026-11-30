import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import MaskedHeading from '../animations/MaskedHeading.jsx';

const ECOSYSTEM_NODES = [
  {
    name: 'Panacea',
    role: 'CLINIC OS',
    metric: '< 14ms Cache',
    summary: 'Paperless chairside EHR, natural stylus OCR prescriptions, and zero-typing consults.',
    route: '/panacea',
    dotClass: 'bg-fuchsia-400'
  },
  {
    name: 'Labonix',
    role: 'DIAGNOSTIC LIS',
    metric: '42ms LIS Sync',
    summary: '2D specimen barcode custody, automated ASTM/HL7 analyzer sync, and instant panic alerts.',
    route: '/labonix',
    dotClass: 'bg-pink-400'
  },
  {
    name: 'PharmiXO',
    role: 'PHARMACY AI',
    metric: 'Zero Errors',
    summary: 'Cryptographic e-Rx dispensing, batch expiry locks, and GPS-verified home or ward delivery.',
    route: '/pharmixo',
    dotClass: 'bg-amber-300'
  },
  {
    name: 'CureNEST',
    role: 'WARD & ICU OS',
    metric: '24/7 Telemetry',
    summary: 'Live inpatient bed occupancy radar, eMAR medication rounds, and nurse-to-doctor handoffs.',
    route: '/curenest',
    dotClass: 'bg-cyan-400'
  },
  {
    name: 'PulsePort',
    role: 'PATIENT ID',
    metric: '0.8s Facial ID',
    summary: 'Touchless reception check-in, live OPD wait queue tokens, and MediCore wearable vitals.',
    route: '/pulseport',
    dotClass: 'bg-purple-400'
  },
  {
    name: 'Panacea Stream',
    role: 'QUEUE DISPLAY',
    metric: 'Live Token Engine',
    summary: 'Calm waiting-room screens displaying tokenized doctor queues and preventive clinic media.',
    route: '/panacea',
    dotClass: 'bg-fuchsia-300'
  },
  {
    name: 'Plugins Social',
    role: 'DOCTORS NETWORK',
    metric: 'Verified Only',
    summary: 'Credential-screened clinician community for 60s clinical rounds and encrypted referrals.',
    route: '/network',
    dotClass: 'bg-emerald-400'
  }
];

export default function EcosystemIntroSection() {
  const [svgMarkup, setSvgMarkup] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const [hoveredFromSvg, setHoveredFromSvg] = useState(false);
  const svgContainerRef = useRef(null);
  const sectionRef = useRef(null);
  const meshCanvasRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { rootMargin: '120px 0px', threshold: 0.01 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetch('/curexia-ecosystem-v2.svg', { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load ecosystem SVG');
        return res.text();
      })
      .then((text) => {
        const start = text.indexOf('<svg');
        setSvgMarkup(start >= 0 ? text.slice(start) : text);
      })
      .catch(() => {
        // Fallback <img> renders if aborted or failed
      });

    return () => {
      controller.abort();
    };
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || isPaused || !inView) return;

    const timer = setInterval(() => {
      if (!document.hidden) {
        setActiveIdx((prev) => (prev + 1) % ECOSYSTEM_NODES.length);
      }
    }, 4000);

    return () => clearInterval(timer);
  }, [isPaused, inView]);

  useEffect(() => {
    const root = svgContainerRef.current;
    if (!root || !svgMarkup) return;

    const handleNodeEnter = (e) => {
      const productAnchor = e.target.closest?.('.product');
      if (!productAnchor) return;
      const titleText = productAnchor.querySelector('title')?.textContent?.trim();
      if (!titleText) return;
      const matchIdx = ECOSYSTEM_NODES.findIndex(
        (n) => n.name.toLowerCase() === titleText.toLowerCase()
      );
      if (matchIdx !== -1) {
        setActiveIdx(matchIdx);
        setIsPaused(true);
        setHoveredFromSvg(true);
      }
    };

    const handleNodeLeave = (e) => {
      const productAnchor = e.target.closest?.('.product');
      const relatedAnchor = e.relatedTarget?.closest?.('.product');
      if (productAnchor && !relatedAnchor) {
        setHoveredFromSvg(false);
        setIsPaused(false);
      }
    };

    root.addEventListener('mouseover', handleNodeEnter);
    root.addEventListener('focusin', handleNodeEnter);
    root.addEventListener('mouseout', handleNodeLeave);
    root.addEventListener('focusout', handleNodeLeave);

    return () => {
      root.removeEventListener('mouseover', handleNodeEnter);
      root.removeEventListener('focusin', handleNodeEnter);
      root.removeEventListener('mouseout', handleNodeLeave);
      root.removeEventListener('focusout', handleNodeLeave);
    };
  }, [svgMarkup]);

  // RBCurexia Synaptic Mesh Background (honors offscreen & reduced-motion)
  useEffect(() => {
    const c = meshCanvasRef.current;
    const host = sectionRef.current;
    if (!c || !host) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let nodes = [];
    let animId = null;
    let visible = true;
    const ptr = { x: -999, y: -999, tx: -999, ty: -999, active: false };

    const resize = () => {
      const isNarrow = window.innerWidth < 768;
      const dpr = isNarrow ? Math.min(window.devicePixelRatio || 1, 1.5) : Math.min(window.devicePixelRatio || 1, 2);
      const r = host.getBoundingClientRect();
      w = r.width;
      h = r.height;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const maxCount = isNarrow ? 28 : 64;
      const minCount = isNarrow ? 18 : 38;
      const count = Math.min(maxCount, Math.max(minCount, Math.floor((w * h) / 16000)));
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.26,
        vy: (Math.random() - 0.5) * 0.26,
        r: 1.1 + Math.random() * 1.1,
        warm: i % 3 === 0
      }));
    };

    const onMouseMove = (e) => {
      const r = host.getBoundingClientRect();
      ptr.tx = e.clientX - r.left;
      ptr.ty = e.clientY - r.top;
      ptr.active = true;
    };
    const onMouseLeave = () => {
      ptr.active = false;
    };

    const linkDist = 145;
    const linkDistSq = linkDist * linkDist;
    const ptrDist = 185;
    const ptrDistSq = ptrDist * ptrDist;

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      if (ptr.active) {
        ptr.x = ptr.x < -500 ? ptr.tx : ptr.x + (ptr.tx - ptr.x) * 0.11;
        ptr.y = ptr.y < -500 ? ptr.ty : ptr.y + (ptr.ty - ptr.y) * 0.11;
      }

      // Batch node positions & edge paths into 3 opacity buckets (reduces GPU draw calls >90%)
      const bucketFar = [];
      const bucketMid = [];
      const bucketNear = [];
      const ptrLines = [];

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!reduced) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0 || a.x > w) a.vx *= -1;
          if (a.y < 0 || a.y > h) a.vy *= -1;
        }
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < linkDistSq) {
            if (d2 > linkDistSq * 0.55) {
              bucketFar.push(a.x, a.y, b.x, b.y);
            } else if (d2 > linkDistSq * 0.22) {
              bucketMid.push(a.x, a.y, b.x, b.y);
            } else {
              bucketNear.push(a.x, a.y, b.x, b.y);
            }
          }
        }
      }

      ctx.lineWidth = 0.75;
      if (bucketFar.length) {
        ctx.strokeStyle = 'rgba(168, 85, 247, 0.06)';
        ctx.beginPath();
        for (let k = 0; k < bucketFar.length; k += 4) {
          ctx.moveTo(bucketFar[k], bucketFar[k + 1]);
          ctx.lineTo(bucketFar[k + 2], bucketFar[k + 3]);
        }
        ctx.stroke();
      }
      if (bucketMid.length) {
        ctx.strokeStyle = 'rgba(168, 85, 247, 0.12)';
        ctx.beginPath();
        for (let k = 0; k < bucketMid.length; k += 4) {
          ctx.moveTo(bucketMid[k], bucketMid[k + 1]);
          ctx.lineTo(bucketMid[k + 2], bucketMid[k + 3]);
        }
        ctx.stroke();
      }
      if (bucketNear.length) {
        ctx.strokeStyle = 'rgba(168, 85, 247, 0.2)';
        ctx.beginPath();
        for (let k = 0; k < bucketNear.length; k += 4) {
          ctx.moveTo(bucketNear[k], bucketNear[k + 1]);
          ctx.lineTo(bucketNear[k + 2], bucketNear[k + 3]);
        }
        ctx.stroke();
      }

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        let hb = 0;
        if (ptr.active) {
          const pdx = a.x - ptr.x;
          const pdy = a.y - ptr.y;
          const pd2 = pdx * pdx + pdy * pdy;
          if (pd2 < ptrDistSq) {
            const md = Math.sqrt(pd2);
            hb = 1 - md / ptrDist;
            ptrLines.push(a.x, a.y, hb);
          }
        }
        ctx.fillStyle =
          a.warm || hb > 0.35
            ? `rgba(234, 225, 200, ${(0.36 + hb * 0.58).toFixed(3)})`
            : `rgba(192, 132, 252, ${(0.36 + hb * 0.58).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r + hb * 1.15, 0, Math.PI * 2);
        ctx.fill();
      }

      if (ptrLines.length) {
        ctx.lineWidth = 0.9;
        for (let k = 0; k < ptrLines.length; k += 3) {
          ctx.strokeStyle = `rgba(234, 225, 200, ${(ptrLines[k + 2] * 0.42).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(ptrLines[k], ptrLines[k + 1]);
          ctx.lineTo(ptr.x, ptr.y);
          ctx.stroke();
        }
      }

      if (!reduced && visible && !document.hidden) {
        animId = requestAnimationFrame(draw);
      } else {
        animId = null;
      }
    };

    const startLoop = () => {
      if (animId === null && !reduced && visible && !document.hidden) {
        animId = requestAnimationFrame(draw);
      }
    };

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              visible = entries[0]?.isIntersecting ?? true;
              if (visible) startLoop();
            },
            { rootMargin: '120px 0px', threshold: 0.01 }
          )
        : null;

    const onVis = () => {
      if (!document.hidden && visible) startLoop();
    };

    host.addEventListener('mousemove', onMouseMove);
    host.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVis);
    observer?.observe(host);

    resize();
    draw();

    return () => {
      observer?.disconnect();
      host.removeEventListener('mousemove', onMouseMove);
      host.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVis);
      if (animId !== null) cancelAnimationFrame(animId);
    };
  }, []);

  const activeNode = ECOSYSTEM_NODES[activeIdx];
  const stepPrev = () => setActiveIdx((prev) => (prev - 1 + ECOSYSTEM_NODES.length) % ECOSYSTEM_NODES.length);
  const stepNext = () => setActiveIdx((prev) => (prev + 1) % ECOSYSTEM_NODES.length);

  return (
    <section
      id="act-ecosystem-intro"
      ref={sectionRef}
      aria-label="RB Curexia Unified Ecosystem Overview"
      className="relative pt-20 sm:pt-24 lg:pt-24 pb-12 sm:pb-16 px-5 sm:px-10 overflow-hidden bg-[linear-gradient(180deg,#18052F_0%,#140428_55%,#120222_100%)]"
    >
      {/* RBCurexia Synaptic Mesh Background */}
      <canvas
        id="rbSynapticMesh"
        ref={meshCanvasRef}
        aria-hidden="true"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0 }}
      />
      {/* Seamless Bottom Fade into Marquee Transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-[#120222] z-0"
      />
      <div className="max-w-[1340px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
        {/* Left Column: Focused Editorial Hierarchy + Single Unified Interactive Dock */}
        <div
          className="lg:col-span-6 space-y-6"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => {
            if (!hoveredFromSvg) setIsPaused(false);
          }}
        >
          <div className="inline-flex items-center gap-2.5 p-1 pr-4 rounded-full bg-white/[0.05] border border-purple-300/20 backdrop-blur-md">
            <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-600 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white">
              ECOSYSTEM
            </span>
            <span className="text-xs font-medium text-purple-100/90">
              7 Synchronized Health Platforms
            </span>
          </div>

          <MaskedHeading
            as="h1"
            immediate
            title="One Ecosystem."
            highlight="Infinite Care."
            highlightClass="grad-serif pt-1 pr-2"
            className="font-display font-extrabold text-[44px] sm:text-[56px] lg:text-[62px] xl:text-[68px] leading-[1.02] tracking-[-0.03em] text-white"
          />

          <p className="text-base sm:text-[18px] text-purple-100/80 max-w-lg leading-relaxed">
            Connecting clinics, hospitals, labs, and pharmacies into a single, synchronized platform.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <a href="#act-mission" className="btn-glow">
              <span>Explore Our Mission</span>
              <span>→</span>
            </a>
            <Link to="/concierge" className="btn-ghost-dark">
              <span>Contact Us</span>
            </Link>
          </div>

          {/* Single Unified Interactive Ecosystem Dock (Clean, Compact, Aligned) */}
          <div className="pt-2 max-w-lg">
            <div className="rounded-2xl bg-[#110321]/75 border border-purple-300/20 backdrop-blur-xl shadow-[0_20px_50px_-15px_rgba(0,0,0,0.65)] overflow-hidden">
              {/* Top Interactive Inspector Header + Prev/Next & Dots */}
              <div className="px-4 sm:px-5 pt-4 pb-3.5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className={`w-2 h-2 rounded-full ${activeNode.dotClass} shrink-0`} />
                    <span className="font-display font-bold text-base text-white truncate">
                      {activeNode.name}
                    </span>
                    <span className="hidden sm:inline font-mono text-[10px] tracking-[0.14em] uppercase text-fuchsia-300/85">
                      · {activeNode.role}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/10 text-amber-200 mr-1">
                      {activeNode.metric}
                    </span>
                    <button
                      type="button"
                      onClick={stepPrev}
                      aria-label="Previous platform"
                      className="w-6 h-6 rounded-full bg-white/[0.05] hover:bg-fuchsia-500/25 border border-white/10 text-purple-100 text-xs flex items-center justify-center cursor-pointer transition-colors"
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      onClick={stepNext}
                      aria-label="Next platform"
                      className="w-6 h-6 rounded-full bg-white/[0.05] hover:bg-fuchsia-500/25 border border-white/10 text-purple-100 text-xs flex items-center justify-center cursor-pointer transition-colors"
                    >
                      ›
                    </button>
                  </div>
                </div>

                <p className="text-xs sm:text-[13px] text-purple-100/80 leading-relaxed min-h-[2.4em]">
                  {activeNode.summary}
                </p>

                {/* Interactive Dot Selector + Open Link */}
                <div className="flex items-center justify-between gap-3 pt-1">
                  <div className="flex items-center gap-1.5" role="tablist" aria-label="Select ecosystem platform">
                    {ECOSYSTEM_NODES.map((node, idx) => {
                      const active = idx === activeIdx;
                      return (
                        <button
                          key={node.name}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          aria-label={node.name}
                          title={node.name}
                          onClick={() => setActiveIdx(idx)}
                          className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${active
                            ? 'w-6 bg-gradient-to-r from-purple-400 via-fuchsia-400 to-amber-300'
                            : 'w-2 bg-purple-300/30 hover:bg-purple-200/60'
                            }`}
                        />
                      );
                    })}
                  </div>

                  <Link
                    to={activeNode.route}
                    className="font-display font-semibold text-xs text-fuchsia-200 hover:text-white inline-flex items-center gap-1 transition-colors shrink-0"
                  >
                    <span>Explore {activeNode.name}</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>

              {/* Clean 3-Column Metrics Footer Divider */}
              <div className="grid grid-cols-3 divide-x divide-purple-300/15 border-t border-purple-300/15 bg-white/[0.02]">
                <div className="px-3.5 py-2.5 text-center sm:text-left">
                  <p className="font-display font-bold text-sm sm:text-base text-white leading-tight">
                    7 Nodes
                  </p>
                  <p className="font-mono text-[10px] text-purple-200/65 uppercase tracking-wider">
                    Unified OS
                  </p>
                </div>
                <div className="px-3.5 py-2.5 text-center sm:text-left">
                  <p className="font-display font-bold text-sm sm:text-base text-white leading-tight">
                    &lt; 42ms
                  </p>
                  <p className="font-mono text-[10px] text-purple-200/65 uppercase tracking-wider">
                    Live Sync
                  </p>
                </div>
                <div className="px-3.5 py-2.5 text-center sm:text-left">
                  <p className="font-display font-bold text-sm sm:text-base text-white leading-tight">
                    AES-256
                  </p>
                  <p className="font-mono text-[10px] text-purple-200/65 uppercase tracking-wider">
                    Zero Silos
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Clean Interactive Ecosystem Orbit SVG */}
        <div className="lg:col-span-6 relative flex flex-col items-center justify-center overflow-visible bg-transparent">
          <div
            ref={svgContainerRef}
            className="relative w-full max-w-[540px] lg:max-w-[630px] aspect-[1269/1216] mx-auto bg-transparent border-0 shadow-none overflow-visible"
            style={{ background: 'transparent', border: 'none', boxShadow: 'none', overflow: 'visible' }}
          >
            {svgMarkup ? (
              <div
                className="w-full h-full bg-transparent border-0 shadow-none overflow-visible"
                style={{ background: 'transparent', border: 'none', boxShadow: 'none', overflow: 'visible' }}
                dangerouslySetInnerHTML={{ __html: svgMarkup }}
              />
            ) : (
              <img
                src="/curexia-ecosystem-v2.svg"
                alt="RB Curexia product ecosystem orbital diagram"
                width="1269"
                height="1216"
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-contain block bg-transparent border-0 shadow-none"
                style={{ background: 'transparent', border: 'none', boxShadow: 'none' }}
              />
            )}
          </div>

          <div className="mt-2 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-purple-300/15">
            <span className={`w-1.5 h-1.5 rounded-full ${activeNode.dotClass} animate-pulse`} />
            <span className="font-mono text-[11px] text-purple-200/75">
              {hoveredFromSvg
                ? `${activeNode.name} · ${activeNode.metric} (Click node to open)`
                : 'Hover any orbiting node to pause & inspect · Click to launch'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
