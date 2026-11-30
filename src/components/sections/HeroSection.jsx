import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import MaskedHeading from '../animations/MaskedHeading.jsx';

const PRODUCT_SUITE = [
  {
    id: 'panacea',
    tabLabel: 'Panacea',
    name: 'Panacea Clinical OS',
    audience: 'FOR DOCTORS, CLINICS & WARDS',
    tagline: 'Paperless chairside EHR, natural stylus e-Rx & CureNEST ward continuity so doctors look at patients—not screens.',
    domain: 'panaceadashboard.in ↗',
    domainUrl: 'https://panaceadashboard.in/',
    impact: '68% less typing · < 14ms local cache',
    cta: 'Explore Panacea',
    route: '/panacea',
    rows: [
      { badge: 'STYLUS AI', title: 'Handwritten Note → Structured Digital e-Rx', status: 'Synced ✓', tone: 'emerald' },
      { badge: 'DRUG LOCKER', title: 'Real-Time Adverse Interaction & Allergy Check', status: 'Safe ✓', tone: 'fuchsia' },
      { badge: 'CURENEST', title: 'Live Outpatient Queue & Inpatient Bed Handoff', status: 'Active', tone: 'cyan' }
    ]
  },
  {
    id: 'labonix',
    tabLabel: 'Labonix',
    name: 'Labonix Gateway',
    audience: 'FOR DIAGNOSTIC & PATHOLOGY LABS',
    tagline: 'Eliminates manual transcription and paper lab slips with direct analyzer integration and 2D barcode tracking.',
    domain: 'labonix.in ↗',
    domainUrl: 'https://labonix.in',
    impact: '42ms LIS sync · Zero mislabeled vials',
    cta: 'Explore Labonix',
    route: '/labonix',
    rows: [
      { badge: 'BARCODE 2D', title: 'Bedside Specimen Collection → Analyzer Rack', status: 'Verified ✓', tone: 'emerald' },
      { badge: 'ASTM / HL7', title: 'Bi-Directional Chemistry & Hematology Sync', status: '42ms Live', tone: 'fuchsia' },
      { badge: 'PANIC ALERT', title: 'Critical Value Escalation Directly to Doctor', status: 'Instant', tone: 'amber' }
    ]
  },
  {
    id: 'pharmixo',
    tabLabel: 'PharmiXO',
    name: 'PharmiXO Portal',
    audience: 'FOR HOSPITAL & RETAIL PHARMACIES',
    tagline: 'Closed-loop digital prescription fulfillment with expiry protection, generic equivalents, and GPS delivery.',
    domain: 'RB Curexia Suite',
    domainUrl: null,
    impact: 'Zero counter errors · Cold-chain GPS',
    cta: 'Explore PharmiXO',
    route: '/pharmixo',
    rows: [
      { badge: 'e-Rx HASH', title: 'Cryptographically Signed Doctor Prescription', status: 'Authentic ✓', tone: 'emerald' },
      { badge: 'BATCH SCAN', title: 'DataMatrix Expiry & Lot Integrity Check', status: 'Cleared ✓', tone: 'amber' },
      { badge: 'DISPATCH', title: 'GPS-Verified Home & Ward Medicine Delivery', status: 'En Route', tone: 'fuchsia' }
    ]
  },
  {
    id: 'pulseport',
    tabLabel: 'PulsePort',
    name: 'PulsePort',
    audience: 'FOR PATIENTS & FAMILIES',
    tagline: 'One calm mobile companion connecting touchless clinic check-ins, live wait queues, and 24/7 wearable vitals.',
    domain: 'pulseport.in ↗',
    domainUrl: 'https://pulseport.in',
    impact: '0.8s facial check-in · Continuous SpO2 & ECG',
    cta: 'Explore PulsePort',
    route: '/pulseport',
    rows: [
      { badge: 'CHECK-IN', title: 'Touchless Facial Biometric & WhatsApp QR', status: '0.8s ID', tone: 'cyan' },
      { badge: 'LIVE QUEUE', title: 'Real-Time Token Tracking (#14 · 2 Ahead)', status: 'Live Sync', tone: 'fuchsia' },
      { badge: 'MEDICORE', title: 'Post-Discharge Wearable Heart & SpO2 Stream', status: '99% SpO2', tone: 'emerald' }
    ]
  },
  {
    id: 'plugins',
    tabLabel: 'Plugins',
    name: 'Plugins Social',
    audience: 'EXCLUSIVELY FOR VERIFIED DOCTORS',
    tagline: 'A private clinical network for peer case discussions, 60-second specialty rounds, and inter-hospital referrals.',
    domain: 'plugins.social ↗',
    domainUrl: 'https://plugins.social/',
    impact: 'Verified clinicians only · Specialty clans',
    cta: 'Explore Plugins Social',
    route: '/network',
    rows: [
      { badge: 'VERIFIED', title: 'Doctor-Only Access with Credential Screening', status: 'Golden Tick', tone: 'emerald' },
      { badge: 'ROUNDS', title: '60-Second Clinical Case Videos & Peer Polls', status: 'Live HD', tone: 'fuchsia' },
      { badge: 'REFERRALS', title: 'Direct Specialist-to-Specialist Case Handoff', status: 'Encrypted', tone: 'cyan' }
    ]
  }
];

const TONE_MAP = {
  emerald: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
  fuchsia: 'bg-fuchsia-500/15 text-fuchsia-200 border-fuchsia-400/30',
  cyan: 'bg-cyan-500/15 text-cyan-200 border-cyan-400/30',
  amber: 'bg-amber-400/15 text-amber-200 border-amber-300/30'
};

export default function HeroSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [heroInView, setHeroInView] = useState(true);
  const heroRef = useRef(null);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === heroRef.current) setHeroInView(entry.isIntersecting);
        }
      },
      { rootMargin: '120px 0px', threshold: 0.01 }
    );
    if (heroRef.current) obs.observe(heroRef.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || paused || !heroInView) return;

    const timer = setInterval(() => {
      if (!document.hidden) {
        setActiveIdx((prev) => (prev + 1) % PRODUCT_SUITE.length);
      }
    }, 4500);

    return () => clearInterval(timer);
  }, [paused, heroInView]);

  const activeProduct = PRODUCT_SUITE[activeIdx];
  const progressPct = ((activeIdx + 1) / PRODUCT_SUITE.length) * 100;

  return (
    <>
      <section
        id="act-hero"
        ref={heroRef}
        className="relative pt-16 sm:pt-24 pb-16 sm:pb-20 px-5 sm:px-10 overflow-hidden bg-[radial-gradient(ellipse_70%_50%_at_18%_22%,rgba(124,58,237,0.18),transparent_62%),radial-gradient(ellipse_65%_50%_at_85%_45%,rgba(217,70,239,0.14),transparent_60%),linear-gradient(180deg,#090211_0%,#0E051E_55%,#0B0314_100%)] border-t border-white/[0.06]"
      >
        <div className="max-w-[1340px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
          {/* Left Column on Desktop (6 cols): Executive Interactive 5-Product Ecosystem Showcase Deck */}
          <div className="lg:col-span-6 order-2 lg:order-1 relative">
            <div
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              className="rounded-[2rem] bg-[#140626]/95 border border-purple-300/20 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.85),0_0_60px_-20px_rgba(168,85,247,0.3)] p-5 sm:p-6 space-y-5 backdrop-blur-xl"
            >
              {/* Header Row */}
              <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-white/10">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-fuchsia-300 block">
                    OUR PRODUCT SUITE
                  </span>
                  <h2 className="font-display font-semibold text-base sm:text-lg text-white">
                    5 Connected Platforms by RB Curexia
                  </h2>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 font-mono text-[10px] text-emerald-300 flex items-center gap-1.5 shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  100% Paperless
                </span>
              </div>

              {/* Interactive 5-Product Selector Strip */}
              <div
                role="tablist"
                aria-label="RB Curexia Product Suite"
                className="grid grid-cols-5 gap-1.5 p-1 rounded-2xl bg-[#0B0314]/85 border border-white/[0.08]"
              >
                {PRODUCT_SUITE.map((item, idx) => {
                  const isSelected = idx === activeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveIdx(idx)}
                      className={`py-2 px-1 rounded-xl text-[11px] transition-all cursor-pointer truncate ${isSelected
                        ? 'font-semibold bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow-md'
                        : 'font-medium text-purple-200/75 hover:text-white'
                        }`}
                    >
                      {item.tabLabel}
                    </button>
                  );
                })}
              </div>

              {/* Active Product Stage Card */}
              <div className="rounded-2xl bg-gradient-to-br from-[#1D0A38] to-[#0D041B] border border-fuchsia-400/25 p-5 sm:p-6 space-y-5 relative overflow-hidden transition-all duration-300">
                {/* Top Auto-Cycle Progress Line */}
                <div
                  className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-purple-400 via-fuchsia-400 to-amber-300 transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />

                {/* Product Identity + Audience Tag */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-fuchsia-500/20 border border-fuchsia-400/35 font-mono text-[10px] uppercase tracking-wider text-fuchsia-200 mb-2">
                      {activeProduct.audience}
                    </span>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-white leading-tight">
                      {activeProduct.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-purple-100/80 mt-1 leading-relaxed">
                      {activeProduct.tagline}
                    </p>
                  </div>
                  {activeProduct.domainUrl ? (
                    <a
                      href={activeProduct.domainUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hidden sm:inline-flex font-mono text-[10px] px-2.5 py-1 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-amber-200 shrink-0 transition-colors"
                    >
                      {activeProduct.domain}
                    </a>
                  ) : (
                    <span className="hidden sm:inline-flex font-mono text-[10px] px-2.5 py-1 rounded-lg bg-white/[0.06] border border-white/10 text-amber-200 shrink-0">
                      {activeProduct.domain}
                    </span>
                  )}
                </div>

                {/* 3 Crisp Product Workflow Rows */}
                <div className="rounded-xl bg-[#090214]/90 border border-white/10 p-3.5 sm:p-4 space-y-2.5">
                  {activeProduct.rows.map((row) => (
                    <div
                      key={row.badge}
                      className="flex items-center justify-between gap-3 p-2.5 rounded-lg bg-white/[0.03] border border-white/[0.06]"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="px-2 py-0.5 rounded bg-purple-950/90 border border-purple-400/25 font-mono text-[10px] text-purple-200 shrink-0">
                          {row.badge}
                        </span>
                        <span className="text-xs text-white/95 font-medium truncate">
                          {row.title}
                        </span>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-full border font-mono text-[10px] shrink-0 ${TONE_MAP[row.tone]
                          }`}
                      >
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Footer Row: Key Impact + Explore CTA */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="font-mono text-[11px] text-purple-200/85">
                      {activeProduct.impact}
                    </span>
                  </div>
                  <Link
                    to={activeProduct.route}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#120724] font-display font-semibold text-xs hover:bg-fuchsia-100 transition-colors shadow-md"
                  >
                    <span>{activeProduct.cta}</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>

              {/* Bottom Connected-Flow Strip */}
              <div className="flex items-center justify-between gap-1.5 px-2 pt-1 text-[10px] font-mono text-purple-200/70 overflow-x-auto">
                <span className="shrink-0 text-white font-semibold">Patient Check-in (PulsePort)</span>
                <span className="text-fuchsia-400">→</span>
                <span className="shrink-0 text-white font-semibold">Consult (Panacea)</span>
                <span className="text-fuchsia-400">→</span>
                <span className="shrink-0 text-white font-semibold">Labs (Labonix)</span>
                <span className="text-fuchsia-400">→</span>
                <span className="shrink-0 text-white font-semibold">Meds (PharmiXO)</span>
              </div>
            </div>
          </div>

          {/* Right Column on Desktop (6 cols): Editorial Headline, CTAs & Telemetry Strip */}
          <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-fuchsia-500/15 border border-fuchsia-400/35">
              <span className="w-2 h-2 rounded-full bg-fuchsia-400 shadow-[0_0_10px_#D946EF] animate-pulse" />
              <span className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-fuchsia-200">
                LIVE · 6 INTEGRATED HEALTH PLATFORMS
              </span>
            </div>

            <MaskedHeading
              as="h2"
              title="Transforming healthcare"
              highlight="paperless & human."
              className="font-display font-bold text-4xl sm:text-5xl lg:text-[62px] leading-[1.03] tracking-tight text-white"
            />

            <p className="text-base sm:text-lg text-purple-100/75 max-w-xl leading-relaxed">
              An integrated healthcare ecosystem connecting clinical intelligence, hospital operations, and patient care—Panacea, Labonix, PharmiXO, PulsePort, Plugins Social, and CureNEST eliminate paper silos while restoring speed, privacy, and respect to patient care.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link to="/concierge#concierge-form-section" className="btn-glow">
                <span>Book a Hospital Demo</span>
                <span>→</span>
              </Link>
              <Link to="/overview#workflow" className="btn-ghost-dark">
                <span>See how it runs</span>
              </Link>
            </div>

            {/* 2x2 Micro-Feature Strip */}
            <div className="grid grid-cols-2 gap-3 pt-4 max-w-lg reveal-stagger">
              <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-white/[0.04] border border-purple-300/15">
                <span className="w-7 h-7 rounded-xl bg-fuchsia-500/20 text-fuchsia-300 flex items-center justify-center text-xs font-bold shrink-0">
                  ⚡
                </span>
                <span className="font-mono text-[11px] sm:text-xs text-purple-100 font-medium">
                  &lt; 14ms Local Cache
                </span>
              </div>
              <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-white/[0.04] border border-purple-300/15">
                <span className="w-7 h-7 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center text-xs font-bold shrink-0">
                  ✦
                </span>
                <span className="font-mono text-[11px] sm:text-xs text-purple-100 font-medium">
                  Stylus OCR e-Rx
                </span>
              </div>
              <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-white/[0.04] border border-purple-300/15">
                <span className="w-7 h-7 rounded-xl bg-amber-400/20 text-amber-200 flex items-center justify-center text-xs font-bold shrink-0">
                  ◈
                </span>
                <span className="font-mono text-[11px] sm:text-xs text-purple-100 font-medium">
                  42ms Labonix LIS
                </span>
              </div>
              <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-white/[0.04] border border-purple-300/15">
                <span className="w-7 h-7 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center text-xs font-bold shrink-0">
                  ✓
                </span>
                <span className="font-mono text-[11px] sm:text-xs text-purple-100 font-medium">
                  AES-256 Encrypted
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
