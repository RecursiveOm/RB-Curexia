import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import NetworkTopology3D from '../3d/NetworkTopology3D.jsx';
import MaskedHeading from '../animations/MaskedHeading.jsx';

const PLUGINS_GALLERY_CARDS = [
  {
    num: '01',
    tag: 'PEER CASE BOARDS',
    title: 'Verified Specialty Case Channels',
    desc: 'Discuss diagnostic findings inside restricted specialty rooms across Cardiology, Surgery, Orthopedics, and ICU care.',
    metric: '100% NMC/MCI Verified',
    accent: 'border-fuchsia-400/35 text-fuchsia-300'
  },
  {
    num: '02',
    tag: '60s CLINICAL ROUNDS',
    title: 'Short Video & Poll Second Opinions',
    desc: 'Share 60-second imaging walkthroughs and consensus medical polls to confirm surgical or therapeutic pathways fast.',
    metric: 'Avg Reply < 12 mins',
    accent: 'border-cyan-400/35 text-cyan-300'
  },
  {
    num: '03',
    tag: 'SCRIPTORIUM',
    title: 'Indexed Protocol & SOP Library',
    desc: 'Save vetted hospital protocols, clinical guidelines, and teaching cases inside your structured personal team library.',
    metric: 'One-Tap Team Share',
    accent: 'border-amber-300/35 text-amber-200'
  },
  {
    num: '04',
    tag: 'RESEARCH COPILOT',
    title: '30-Second Trial Digest AI',
    desc: 'Synthesize recent peer-reviewed medical publications into practical bedside summaries without leaving your daily workflow.',
    metric: 'PubMed & Guideline Sync',
    accent: 'border-purple-400/35 text-purple-200'
  },
  {
    num: '05',
    tag: 'GOLDEN-TICK CREDENTIALS',
    title: 'Zero Public Spam or Noise',
    desc: 'Every member practitioner passes institutional credential verification before participating in clinical threads or votes.',
    metric: 'Clinicians Only Room',
    accent: 'border-emerald-400/35 text-emerald-300'
  },
  {
    num: '06',
    tag: 'HOSPITAL REFERRALS',
    title: 'Encrypted Case & EHR Handoff',
    desc: 'Transfer complete longitudinal patient histories, Labonix reports, and e-Rx lists cleanly instead of blurry screenshots.',
    metric: 'AES-256 Audit Trail',
    accent: 'border-pink-400/35 text-pink-300'
  }
];

export default function NetworkSection() {
  const outerRef = useRef(null);
  const stickyRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const progressBarRef = useRef(null);
  const counterRef = useRef(null);
  const [desktopPinned, setDesktopPinned] = useState(false);

  // Measure sticky box & card track width dynamically so final card aligns cleanly and unpins with zero gap
  useEffect(() => {
    const outer = outerRef.current;
    const stickyEl = stickyRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!outer || !stickyEl || !viewport || !track) return;

    let rafId = null;
    let travelPx = 0;
    let stickyHeight = 460;
    let outerTop = 0;
    let canPinNow = false;
    let lastCardNum = 1;
    const stickyTop = 80; // matches lg:top-20

    const recalc = () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      canPinNow = !reduced && window.innerWidth >= 1024 && window.innerHeight >= 600;
      setDesktopPinned((prev) => (prev === canPinNow ? prev : canPinNow));

      if (!canPinNow) {
        outer.style.height = 'auto';
        track.style.transform = '';
        if (progressBarRef.current) progressBarRef.current.style.transform = 'scaleX(0)';
        return;
      }

      stickyHeight = stickyEl.offsetHeight || 460;
      travelPx = Math.max(0, track.scrollWidth - viewport.clientWidth);
      outer.style.height = `${Math.round(stickyHeight + travelPx)}px`;
      outerTop = outer.getBoundingClientRect().top + window.scrollY;
    };

    const updateScroll = () => {
      rafId = null;
      if (!canPinNow) return;

      const currentTop = outerTop - window.scrollY;
      const totalScrollable = Math.max(1, travelPx);
      const raw = (stickyTop - currentTop) / totalScrollable;
      const progress = Math.min(1, Math.max(0, raw));
      const tx = -progress * travelPx;
      const tilt = (0.5 - progress) * 1.2;

      track.style.transform = `perspective(1400px) translate3d(${tx.toFixed(1)}px, 0, 0) rotateY(${tilt.toFixed(2)}deg)`;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.max(0.16, progress).toFixed(4)})`;
      }
      if (counterRef.current) {
        const cardNum = Math.min(
          PLUGINS_GALLERY_CARDS.length,
          Math.max(1, Math.round(progress * (PLUGINS_GALLERY_CARDS.length - 1)) + 1)
        );
        if (cardNum !== lastCardNum) {
          lastCardNum = cardNum;
          counterRef.current.textContent = `0${cardNum} / 0${PLUGINS_GALLERY_CARDS.length}`;
        }
      }
    };

    const scheduleScroll = () => {
      if (!canPinNow) return;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    const onResize = () => {
      recalc();
      updateScroll();
    };

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onResize) : null;
    ro?.observe(viewport);
    ro?.observe(track);
    ro?.observe(stickyEl);

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('scroll', scheduleScroll, { passive: true });
    recalc();
    updateScroll();

    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', scheduleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (outer) outer.style.height = 'auto';
      if (track) track.style.transform = '';
    };
  }, []);

  const scrollHorizontalStep = (dir) => {
    const outer = outerRef.current;
    const stickyEl = stickyRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!outer || !viewport || !track) return;

    if (!desktopPinned) {
      viewport.scrollBy({ left: dir * 320, behavior: 'smooth' });
      return;
    }

    const stickyHeight = stickyEl?.offsetHeight || 460;
    const stickyTop = 80;
    const travel = Math.max(1, outer.offsetHeight - stickyHeight);
    const stepSize = travel / (PLUGINS_GALLERY_CARDS.length - 1);
    const outerPageTop = window.scrollY + outer.getBoundingClientRect().top;
    const minScroll = outerPageTop - stickyTop;
    const maxScroll = minScroll + travel;
    const targetScroll = Math.min(maxScroll, Math.max(minScroll, window.scrollY + dir * stepSize));

    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
  };

  return (
    <section
      id="act-network"
      className="relative z-20 pt-24 pb-16 px-5 sm:px-10"
      style={{ overflowX: 'clip' }}
    >
      <div className="max-w-[1300px] mx-auto space-y-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-fuchsia-300 font-semibold block">
              05 · CONNECTED CONSTELLATION · PLUGINS SOCIAL
            </span>
            <MaskedHeading
              as="h2"
              title="Six platforms."
              highlight="Zero silos."
              className="font-display font-bold text-3xl sm:text-5xl text-white leading-tight"
            />
            <p className="text-sm sm:text-base text-purple-100/75 leading-relaxed">
              RBCurexia goes beyond standalone clinic software—connecting verified specialists, surgeons, and partner hospitals on Plugins Social to collaborate on complex cases, publish clinical articles, and coordinate inter-departmental referrals.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://plugins.social/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-white-glow text-xs py-2.5 px-5"
            >
              <span>Visit plugins.social</span>
              <span>↗</span>
            </a>
            <Link to="/network" className="btn-ghost-dark text-xs py-2.5 px-5">
              <span>Explore Network Page</span>
              <span>→</span>
            </Link>
          </div>
        </div>

        {/* Interactive Specialist Constellation */}
        <div className="reveal">
          <NetworkTopology3D />
        </div>

        {/* Plugins Social Pinned Horizontal-Scroll Gallery (Desktop Pinned -> Mobile Swipeable) */}
        <div ref={outerRef} className="relative">
          <div
            ref={stickyRef}
            className={`${
              desktopPinned ? 'lg:sticky lg:top-20 py-4' : 'py-2'
            } space-y-5`}
          >
            {/* Gallery Header + Card Counter + Progress Line */}
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-1">
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-fuchsia-300 font-semibold block">
                  PLUGINS SOCIAL FEATURE SHOWCASE
                </span>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
                  Built for Verified Clinical Collaboration
                </h3>
              </div>

              <div className="flex items-center gap-3">
                <span
                  ref={counterRef}
                  className="font-mono text-xs text-amber-200 font-semibold px-3 py-1 rounded-full bg-white/[0.06] border border-white/10"
                >
                  01 / 0{PLUGINS_GALLERY_CARDS.length}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Scroll gallery left"
                    onClick={() => scrollHorizontalStep(-1)}
                    className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-fuchsia-500/30 border border-white/15 text-white text-sm flex items-center justify-center cursor-pointer transition-colors"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    aria-label="Scroll gallery right"
                    onClick={() => scrollHorizontalStep(1)}
                    className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-fuchsia-500/30 border border-white/15 text-white text-sm flex items-center justify-center cursor-pointer transition-colors"
                  >
                    ›
                  </button>
                </div>
              </div>
            </div>

            <div className="h-[2px] w-full rounded-full bg-white/10 overflow-hidden">
              <div
                ref={progressBarRef}
                className="h-full w-full bg-gradient-to-r from-purple-500 via-fuchsia-400 to-amber-300 origin-left"
                style={{ transform: 'scaleX(0.16)' }}
              />
            </div>

            {/* Viewport & Card Track */}
            <div
              ref={viewportRef}
              className={
                desktopPinned
                  ? 'overflow-hidden perspective-stage'
                  : 'overflow-x-auto snap-x snap-mandatory pb-3'
              }
            >
              <div
                ref={trackRef}
                className="flex gap-5 will-change-transform"
                style={{
                  transform: desktopPinned ? 'translate3d(0,0,0)' : undefined
                }}
              >
                {PLUGINS_GALLERY_CARDS.map((card) => (
                  <article
                    key={card.num}
                    className={`rounded-3xl p-6 sm:p-7 bg-gradient-to-br from-[#1C0A36]/95 to-[#0D041B]/95 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] border ${card.accent.split(' ')[0]} shrink-0 w-[290px] sm:w-[340px] lg:w-[375px] snap-start flex flex-col justify-between gap-5 transition-colors`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className={`font-mono text-[10px] font-semibold tracking-[0.18em] uppercase ${card.accent.split(' ')[1]}`}>
                          {card.num} · {card.tag}
                        </span>
                        <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-white/[0.06] text-purple-100">
                          plugins.social
                        </span>
                      </div>
                      <h4 className="font-display font-bold text-xl text-white">
                        {card.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-purple-100/80 leading-relaxed">
                        {card.desc}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-white/10 flex items-center justify-between font-mono text-[11px] text-amber-200">
                      <span>{card.metric}</span>
                      <span>→</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
