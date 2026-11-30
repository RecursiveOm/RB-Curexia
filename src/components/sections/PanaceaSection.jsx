import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import LivePatientQueueDemo from '../interactive/LivePatientQueueDemo.jsx';
import MaskedHeading from '../animations/MaskedHeading.jsx';
import { useScrollTiltFaceOn } from '../animations/useScrollAnimations.js';

const CARE_LOOP_STEPS = [
  {
    num: '01',
    tab: '01 Check-in',
    badge: 'PULSEPORT + PANACEA',
    title: '0.8s Biometric & WhatsApp QR Check-in',
    desc: 'Patients check in touchlessly via facial recognition or WhatsApp QR. Triage vitals sync immediately into the consultation queue with live wait-time updates.',
    metric: 'AVG CHECK-IN LATENCY: 0.8 SECONDS',
    screenTag: 'RECEPTION TERMINAL · PULSEPORT ID',
    screenCaption: 'Touchless check-in assigns token #OPD-14 and flags Penicillin allergies automatically before entry.',
    visualMode: 'checkin'
  },
  {
    num: '02',
    tab: '02 Consult',
    badge: 'DIGITAL PAD + DRUG LOCKER',
    title: 'Natural Stylus e-Rx & Live Safety Checks',
    desc: 'Clinicians write naturally with a stylus while AI structures EHR fields and flags adverse drug interactions in real time before cryptographic signing.',
    metric: 'LOCAL DEXIE CACHE: < 14 MILLISECONDS',
    screenTag: 'PANACEA WORKSTATION · CHAIRSIDE OS',
    screenCaption: 'Real clinical cockpit showing patient timeline, handwriting OCR parser, and live Drug Locker screening.',
    visualMode: 'panacea'
  },
  {
    num: '03',
    tab: '03 Labs & Rx',
    badge: 'LABONIX + PHARMIXO',
    title: '42ms Pathology & GPS Pharmacy Dispatch',
    desc: 'Lab orders generate 2D specimen barcodes for Labonix while signed prescriptions sync instantly to Pharmixo counters with batch expiry verification.',
    metric: 'BI-DIRECTIONAL LIS SYNC: 42 MILLISECONDS',
    screenTag: 'UNIFIED DISPATCH · LABONIX + PHARMIXO',
    screenCaption: 'Signed medication & lab orders split instantaneously into 2D tube labels and cold-chain courier tracking.',
    visualMode: 'dispatch'
  },
  {
    num: '04',
    tab: '04 Recovery',
    badge: 'CURENEST + MEDICORE',
    title: 'Continuous Ward & Post-Discharge Vitals',
    desc: 'ICU beds and Medicore wearables stream heart rate, SpO2, and early warning alerts directly to attending specialists with zero clipboard gaps.',
    metric: 'TELEMETRY PROPAGATION: < 0.8 SECONDS',
    screenTag: 'CONTINUOUS CARE · CURENEST + MEDICORE',
    screenCaption: 'Post-discharge wearable ECG & ward monitors stream live trends directly back to the Panacea timeline.',
    visualMode: 'recovery'
  }
];

function WalkthroughStageVisual({ step }) {
  const mode = step.visualMode;
  const paneClass = (target) =>
    `absolute inset-0 transition-[opacity,transform] duration-300 ${
      mode === target
        ? 'opacity-100 translate-y-0 pointer-events-auto z-10'
        : 'opacity-0 translate-y-2 pointer-events-none z-0'
    }`;

  return (
    <div className="relative h-[220px] sm:h-[275px] rounded-2xl overflow-hidden bg-[#070210]">
      {/* Step 01: PulsePort Reception Terminal */}
      <div className={`${paneClass('checkin')} rounded-2xl border border-cyan-400/25 bg-[#070210] p-5 flex flex-col justify-between`}>
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <span className="font-mono text-[11px] text-cyan-300 font-semibold">
            ● KIOSK VERIFIED · 0.8s FACIAL SCAN
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-400/35 font-mono text-[11px] text-cyan-200">
            Token #OPD-14
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10">
            <span className="font-mono text-[9px] text-purple-300/70 uppercase block">Patient ID</span>
            <span className="font-display font-bold text-sm text-white">Siddharth K.</span>
            <span className="block font-mono text-[10px] text-emerald-300 mt-0.5">MC-IND-90482</span>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10">
            <span className="font-mono text-[9px] text-purple-300/70 uppercase block">Triage Vitals</span>
            <span className="font-display font-bold text-sm text-white">BP 120 / 78</span>
            <span className="block font-mono text-[10px] text-cyan-300 mt-0.5">SpO2 99% · 72 bpm</span>
          </div>
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-400/35">
            <span className="font-mono text-[9px] text-rose-200 uppercase block">Safety Alert</span>
            <span className="font-display font-bold text-xs text-white mt-0.5 block">
              ⚠ Penicillin Sensitivity
            </span>
          </div>
        </div>
        <div className="flex items-center justify-between text-[11px] font-mono text-purple-200/75 pt-2 border-t border-white/10">
          <span>WhatsApp Wait Update: 2 patients ahead</span>
          <span className="text-emerald-300">Auto-Synced to Doctor Desk</span>
        </div>
      </div>

      {/* Step 02: Panacea Workstation Screenshot (kept mounted to eliminate decode stutter) */}
      <div className={`${paneClass('panacea')} rounded-2xl border border-white/15 bg-[#090214] shadow-inner`}>
        <img
          src="/assets/embedded-23185802ea52.webp"
          alt="Panacea Clinical OS Workstation Interface"
          width="2048"
          height="1028"
          decoding="async"
          className="w-full h-full object-cover object-top"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090214] via-transparent to-transparent" />
        <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-[#0B0314]/95 border border-fuchsia-400/35">
          <span className="font-mono text-[10px] sm:text-xs text-fuchsia-200 font-semibold">
            Stylus OCR Active → Structured e-Rx Signed
          </span>
          <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-[10px]">
            No Drug Interactions ✓
          </span>
        </div>
      </div>

      {/* Step 03: Labonix + PharmiXO Sync */}
      <div className={`${paneClass('dispatch')} rounded-2xl border border-pink-400/25 bg-[#070210] p-5 flex flex-col justify-between`}>
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <span className="font-mono text-[11px] text-pink-300 font-semibold">
            42ms ANALYZER &amp; CRYPTO e-Rx PIPELINE
          </span>
          <span className="font-mono text-[10px] text-amber-200">Dual Sync Active</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="p-4 rounded-xl bg-white/[0.04] border border-pink-400/30 space-y-1.5">
            <span className="font-mono text-[10px] text-pink-300 uppercase font-semibold">
              Labonix Gateway
            </span>
            <p className="font-display font-bold text-sm text-white">2D Barcode Specimen #LBX-2041</p>
            <p className="font-mono text-[11px] text-emerald-300">CBC + HbA1c → Verified in 42ms</p>
          </div>
          <div className="p-4 rounded-xl bg-white/[0.04] border border-amber-300/30 space-y-1.5">
            <span className="font-mono text-[10px] text-amber-200 uppercase font-semibold">
              PharmiXO Portal
            </span>
            <p className="font-display font-bold text-sm text-white">Batch Expiry &amp; Lot Lock</p>
            <p className="font-mono text-[11px] text-fuchsia-200">GPS Courier En Route · +4.2°C</p>
          </div>
        </div>
        <div className="flex items-center justify-between text-[11px] font-mono text-purple-200/75 pt-2 border-t border-white/10">
          <span>Zero Counter Re-typing</span>
          <span className="text-cyan-300">WhatsApp QR Report Delivered ✓</span>
        </div>
      </div>

      {/* Step 04: CureNEST + MediCore Continuous Telemetry */}
      <div className={`${paneClass('recovery')} rounded-2xl border border-emerald-400/25 bg-[#070210] p-5 flex flex-col justify-between`}>
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <span className="font-mono text-[11px] text-emerald-300 font-semibold">
            CURENEST &amp; MEDICORE 6-IN-1 STREAM
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 font-mono text-[10px] text-emerald-300">
            STABLE · 99% SpO2
          </span>
        </div>
        <div className="p-3 rounded-xl bg-[#0D041B] border border-white/10">
          <svg viewBox="0 0 300 64" className="w-full h-16 overflow-visible" role="img" aria-label="Continuous wearable heart rhythm">
            <line x1="0" y1="36" x2="300" y2="36" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 4" />
            <path
              d="M0 36 H34 L42 30 L48 36 L53 42 L60 10 L67 52 L73 36 H120 L128 30 L134 36 L139 42 L146 10 L153 52 L159 36 H210 L218 30 L224 36 L229 42 L236 10 L243 52 L249 36 H300"
              fill="none"
              stroke="#34D399"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div className="grid grid-cols-3 gap-2 text-center font-mono">
          <div className="p-2 rounded-lg bg-white/[0.04]">
            <span className="text-[9px] text-purple-300/70 block">HEART RATE</span>
            <span className="text-xs font-bold text-white">72 bpm</span>
          </div>
          <div className="p-2 rounded-lg bg-white/[0.04]">
            <span className="text-[9px] text-purple-300/70 block">OXYGEN</span>
            <span className="text-xs font-bold text-emerald-300">99% SpO2</span>
          </div>
          <div className="p-2 rounded-lg bg-white/[0.04]">
            <span className="text-[9px] text-purple-300/70 block">LATENCY</span>
            <span className="text-xs font-bold text-cyan-300">&lt; 0.8 sec</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PanaceaSection() {
  const [stepIdx, setStepIdx] = useState(0);
  const [isDesktopPinned, setIsDesktopPinned] = useState(false);
  const stepTriggerRefs = useRef([]);
  const stageCardRef = useRef(null);

  useScrollTiltFaceOn(stageCardRef);

  // Determine whether viewport supports desktop pinned scrollytelling (vs native mobile stacked steps)
  useEffect(() => {
    const updateMode = () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setIsDesktopPinned(!reduced && window.innerWidth >= 1024 && window.innerHeight >= 600);
    };
    updateMode();
    window.addEventListener('resize', updateMode, { passive: true });
    return () => window.removeEventListener('resize', updateMode);
  }, []);

  // Scrollytelling IntersectionObserver: tracks middle viewport band across the 4 stacked desktop steps
  useEffect(() => {
    if (!isDesktopPinned) return;
    const triggers = stepTriggerRefs.current.filter(Boolean);
    if (!triggers.length || typeof IntersectionObserver === 'undefined') return;

    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number.parseInt(entry.target.getAttribute('data-step-idx') || '0', 10);
            setStepIdx(idx);
          }
        }
      },
      { rootMargin: '-28% 0px -30% 0px', threshold: 0.05 }
    );

    triggers.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [isDesktopPinned]);

  const selectStep = (idx, scrollToTrigger = false) => {
    setStepIdx(idx);
    if (scrollToTrigger && isDesktopPinned && stepTriggerRefs.current[idx]) {
      stepTriggerRefs.current[idx].scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleStepKeyDown = (e, idx) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      selectStep((idx + 1) % CARE_LOOP_STEPS.length, true);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      selectStep((idx - 1 + CARE_LOOP_STEPS.length) % CARE_LOOP_STEPS.length, true);
    }
  };

  const activeStep = CARE_LOOP_STEPS[stepIdx];
  const progressScale = (stepIdx + 1) / CARE_LOOP_STEPS.length;

  return (
    <section
      id="workflow"
      className="relative z-20 py-24 px-5 sm:px-10"
      style={{ overflowX: 'clip' }}
    >
      <div id="act-panacea" className="absolute -top-20" aria-hidden="true" />
      <div className="max-w-[1300px] mx-auto space-y-12">
        {/* Header + Keyboard-Selectable Walkthrough Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-fuchsia-300 font-semibold block">
              03 · PANACEA &amp; CARE LOOP WALKTHROUGH
            </span>
            <MaskedHeading
              as="h2"
              title="Walk through the"
              highlight="live care loop."
              className="font-display font-bold text-3xl sm:text-5xl text-white leading-tight"
            />
            <p className="text-sm sm:text-base text-purple-100/75 leading-relaxed">
              Panacea unifies longitudinal EHR dossiers, stylus handwriting AI, adverse drug checks, and smart OPD queues into one fluid chairside cockpit.{' '}
              <Link
                to="/panacea"
                className="text-fuchsia-300 hover:text-amber-200 font-semibold underline underline-offset-4 transition-colors"
              >
                Inspect Panacea OS →
              </Link>
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Care Loop Walkthrough Steps">
            {CARE_LOOP_STEPS.map((step, idx) => {
              const isSelected = idx === stepIdx;
              return (
                <button
                  key={step.num}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => selectStep(idx, true)}
                  onKeyDown={(e) => handleStepKeyDown(e, idx)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-r from-purple-600 to-fuchsia-500 text-white shadow-lg shadow-fuchsia-500/30'
                      : 'bg-white/[0.06] text-purple-200 border border-white/10 hover:text-white'
                  }`}
                >
                  {step.tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Walkthrough Stage: Desktop Pinned Right Visual + Left Scroll Steps; Mobile Cleanly Stacked */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Narrative Step Triggers */}
          <div className={`lg:col-span-5 ${isDesktopPinned ? 'space-y-24 py-6 lg:pb-14' : 'space-y-4'}`}>
            {CARE_LOOP_STEPS.map((step, idx) => {
              const active = idx === stepIdx;
              return (
                <button
                  key={step.num}
                  ref={(el) => {
                    stepTriggerRefs.current[idx] = el;
                  }}
                  type="button"
                  data-step-idx={idx}
                  onClick={() => selectStep(idx, false)}
                  onKeyDown={(e) => handleStepKeyDown(e, idx)}
                  className={`w-full text-left rounded-3xl p-6 sm:p-7 border transition-all cursor-pointer relative overflow-hidden ${
                    active
                      ? 'bg-gradient-to-br from-[#1C0A36] to-[#0E041D] border-fuchsia-400/55 shadow-[0_18px_50px_-15px_rgba(217,70,239,0.35)]'
                      : 'bg-[#120522]/75 border-white/10 opacity-70 hover:opacity-100 hover:border-purple-400/40'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="font-display font-extrabold text-6xl sm:text-7xl leading-none text-white/[0.05] absolute bottom-2 right-4 select-none"
                  >
                    {step.num}
                  </span>
                  <div className="space-y-3 relative z-10">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-block px-3 py-0.5 rounded-full bg-fuchsia-500/20 border border-fuchsia-400/35 font-mono text-[10px] uppercase text-fuchsia-200">
                        STEP {step.num} · {step.badge}
                      </span>
                      <span
                        className={`w-2 h-2 rounded-full ${
                          active ? 'bg-emerald-400 shadow-[0_0_8px_#34D399]' : 'bg-white/20'
                        }`}
                      />
                    </div>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-purple-100/75 leading-relaxed">
                      {step.desc}
                    </p>
                    <div className="pt-2 flex items-center gap-2 font-mono text-[11px] text-amber-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-300" />
                      <span>{step.metric}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Sticky Walkthrough Monitor (Pins during desktop scroll; stays flat & readable on mobile) */}
          <div className={`lg:col-span-7 ${isDesktopPinned ? 'lg:sticky lg:top-24' : ''}`}>
            <div className="perspective-stage">
              <div
                ref={stageCardRef}
                className="rounded-[2rem] bg-[#140626]/95 border border-fuchsia-400/30 p-5 sm:p-7 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.85),0_0_60px_-20px_rgba(168,85,247,0.28)] space-y-5 will-change-transform"
              >
                {/* Synchronized Progress Bar & Step Counter */}
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-fuchsia-300">
                        {activeStep.screenTag}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] text-amber-200 font-semibold">
                        STEP {activeStep.num} / 0{CARE_LOOP_STEPS.length}
                      </span>
                      <div className="flex items-center gap-1.5" role="group" aria-label="Walkthrough progress dots">
                        {CARE_LOOP_STEPS.map((step, idx) => (
                          <button
                            key={step.num}
                            type="button"
                            aria-label={`Jump to step ${step.num}: ${step.tab}`}
                            onClick={() => selectStep(idx, true)}
                            className={`h-2 rounded-full transition-all cursor-pointer ${
                              idx === stepIdx
                                ? 'w-6 bg-gradient-to-r from-purple-400 via-fuchsia-400 to-amber-300'
                                : 'w-2 bg-white/25 hover:bg-white/50'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Smooth ScaleX Progress Indicator */}
                  <div className="h-[3px] w-full rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full w-full bg-gradient-to-r from-purple-500 via-fuchsia-400 to-amber-300 origin-left transition-transform duration-300"
                      style={{ transform: `scaleX(${progressScale})` }}
                    />
                  </div>
                </div>

                {/* Synchronized Screen Visual with Smooth GPU Crossfade */}
                <WalkthroughStageVisual step={activeStep} />

                {/* Active Caption + Direct Portal Link */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1 border-t border-white/10">
                  <p className="text-xs sm:text-sm text-purple-100/85 leading-relaxed max-w-xl">
                    {activeStep.screenCaption}
                  </p>
                  <div className="flex items-center gap-3 shrink-0">
                    <Link
                      to="/panacea"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#120724] font-display font-semibold text-xs hover:bg-fuchsia-100 transition-colors shadow"
                    >
                      <span>Full Workspace</span>
                      <span>→</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Live Interactive OPD Queue Simulator Right Below Walkthrough */}
        <div className="pt-4 reveal">
          <LivePatientQueueDemo />
        </div>
      </div>
    </section>
  );
}
