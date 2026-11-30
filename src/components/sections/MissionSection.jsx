import { Link } from 'react-router-dom';
import ScrollTextFill from '../animations/ScrollTextFill.jsx';

const MANIFESTO_SEGMENTS = [
  { text: 'RBCurexia is dedicated to ', grad: false },
  { text: 'revolutionizing healthcare by making it entirely digital. ', grad: true },
  { text: 'Our mission is to achieve a landmark transformation in patient care ', grad: false },
  { text: 'by providing seamless, secure access to medical records ', grad: true },
  { text: 'and AI-driven health assessments ', grad: true },
  { text: 'for patients, medical practitioners, and pharmacists—', grad: false },
  { text: 'building a fully digitized healthcare ecosystem ', grad: true },
  { text: 'that enhances accessibility, clinical precision, and well-being.', grad: false }
];

const CAPABILITY_PILLARS = [
  {
    num: '01 · ACCESS & SECURITY',
    title: 'Seamless Access & Cryptographic EHR',
    desc: 'Medical records accessible to authorized clinicians via QR code, facial biometric authentication, and cryptographic audit trails.'
  },
  {
    num: '02 · UNIFIED ECOSYSTEM',
    title: 'One-Stop Healthcare Platform',
    desc: 'Centralized access to longitudinal medical records, e-prescriptions, lab orders, pharmacy fulfillment, and follow-up reminders.'
  },
  {
    num: '03 · CLINICAL INTELLIGENCE',
    title: 'AI-Powered Health Management',
    desc: 'Structured report summarization, drug-interaction screening, and predictive resource analytics supporting proactive clinical care.'
  },
  {
    num: '04 · PHARMACY COORDINATION',
    title: 'Verified Prescription & GPS Dispatch',
    desc: 'Prescriptions are cross-verified against clinical records before routing to nearby partner pharmacies with real-time GPS tracking.'
  },
  {
    num: '05 · HOSPITAL AUTOMATION',
    title: 'Biometric Workflow Automation',
    desc: 'Biometric wristbands, digital stylus prescription pads, and automated ward logging streamline OPD and IPD operations.'
  },
  {
    num: '06 · CONTINUOUS TELEMETRY',
    title: '24/7 Wearable Vitals & Voice AI',
    desc: 'Continuous tracking of patient vitals via Medicore wearables paired with a multilingual AI calling assistant for regional Indian languages.'
  }
];

export default function MissionSection() {
  return (
    <section
      id="act-mission"
      className="relative z-20 bg-[#F8F6FF] text-[#120724] rounded-[2.5rem] sm:rounded-[3.5rem] mx-2 sm:mx-5 my-4 px-6 sm:px-12 lg:px-16 py-20 sm:py-28 overflow-hidden"
    >
      {/* Hollow Outlined Serif Watermark */}
      <span
        aria-hidden="true"
        className="hollow-watermark text-[7rem] sm:text-[13rem] leading-none absolute -top-4 right-6"
      >
        Continuity
      </span>

      <div className="max-w-[1260px] mx-auto space-y-16 relative z-10">
        {/* Eyebrow + Inline Link to /mission */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100 text-purple-800 font-mono text-[11px] font-semibold uppercase tracking-widest">
            02 · OUR MISSION · EMPOWERING HEALTHCARE INNOVATION
          </span>
          <Link
            to="/mission"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-purple-200/80 hover:border-fuchsia-400 text-xs font-semibold text-[#120724] shadow-sm transition-all"
          >
            <span>Explore Full Mission &amp; Story</span>
            <span className="text-purple-700">→</span>
          </Link>
        </div>

        {/* PulsePort-Style Word-by-Word Scroll-Linked Text Contrast Fill */}
        <ScrollTextFill
          id="mission-manifesto"
          segments={MANIFESTO_SEGMENTS}
          className="font-display font-bold text-3xl sm:text-5xl lg:text-[50px] leading-[1.2] tracking-tight max-w-5xl"
        />

        {/* Split Clinical Photo (Gentle Zoom + Subtle Parallax) & Bento Stat Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2">
          <div className="lg:col-span-6 rounded-3xl overflow-hidden shadow-2xl border border-purple-200/80 aspect-[4/3] relative group bg-[#140626] reveal-zoom">
            <img
              src="/assets/doctor-consultation-blonde.webp"
              alt="Physician examining real-time patient diagnostics"
              width="1200"
              height="782"
              decoding="async"
              data-parallax="12"
              className="w-full h-full object-cover will-change-transform"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#120724]/80 via-transparent to-transparent" />
            <span className="absolute bottom-4 left-4 px-3.5 py-1.5 rounded-full bg-[#120724]/90 backdrop-blur-md text-xs font-mono text-fuchsia-200 border border-purple-400/25">
              BIOSENSOR TELEMETRY · 68% LESS KEYBOARD TIME
            </span>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="grid grid-cols-2 gap-4 reveal-stagger">
              <div className="bento-light-card p-6 rounded-3xl">
                <span className="font-display font-bold text-4xl sm:text-5xl grad-serif-light">68%</span>
                <p className="text-sm font-semibold text-[#120724] mt-2">Less Typing</p>
                <p className="text-xs text-slate-600 mt-1">
                  Stylus Digital Pad OCR captures prescriptions naturally while preserving eye contact.
                </p>
              </div>
              <div className="bento-light-card p-6 rounded-3xl">
                <span className="font-display font-bold text-4xl sm:text-5xl grad-serif-light">42ms</span>
                <p className="text-sm font-semibold text-[#120724] mt-2">Lab Sync</p>
                <p className="text-xs text-slate-600 mt-1">
                  Labonix analyzer results flow directly to the consultation desk without paper slips.
                </p>
              </div>
            </div>

            <div className="bento-light-card p-6 rounded-3xl flex items-center justify-between gap-4 reveal-wipe">
              <div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-mono text-[10px] font-bold uppercase">
                  Zero Paper Loss
                </span>
                <p className="text-sm font-semibold text-[#120724] mt-2">
                  Cryptographic audit trail from OPD check-in to pharmacy counter and inpatient wards.
                </p>
              </div>
              <Link
                to="/mission"
                aria-label="Open Mission Page"
                className="shrink-0 w-11 h-11 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold hover:bg-fuchsia-600 transition-colors"
              >
                →
              </Link>
            </div>
          </div>
        </div>

        {/* 6 Core Capability Pillars in Clean Staggered Bento */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pt-4 reveal-stagger">
          {CAPABILITY_PILLARS.map((pillar) => (
            <div
              key={pillar.num}
              className="bento-light-card p-6 rounded-3xl flex flex-col justify-between gap-3"
            >
              <span className="font-mono text-[10px] font-semibold tracking-wider uppercase text-purple-700">
                {pillar.num}
              </span>
              <h3 className="font-display font-bold text-lg text-[#120724]">
                {pillar.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Clinical Specs Strip */}
        <div className="bento-light-card rounded-3xl p-6 sm:px-10 grid grid-cols-2 md:grid-cols-4 gap-6 reveal-stagger">
          <div>
            <span className="font-display font-bold text-3xl sm:text-4xl grad-serif-light">24</span>
            <span className="block font-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-slate-600 mt-1">
              Integrated Clinical &amp; Ops Modules
            </span>
          </div>
          <div>
            <span className="font-display font-bold text-3xl sm:text-4xl grad-serif-light">24/7</span>
            <span className="block font-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-slate-600 mt-1">
              Medicore Wearable Vital Telemetry
            </span>
          </div>
          <div>
            <span className="font-display font-bold text-3xl sm:text-4xl grad-serif-light">4 Cohorts</span>
            <span className="block font-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-slate-600 mt-1">
              Clinical, Tech, Ground &amp; Marketing
            </span>
          </div>
          <div>
            <span className="font-display font-bold text-3xl sm:text-4xl grad-serif-light">Multi-Lingual</span>
            <span className="block font-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-slate-600 mt-1">
              AI Voice &amp; Regional Patient Handouts
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
