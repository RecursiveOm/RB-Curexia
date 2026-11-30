import PageHero from '../components/ui/PageHero.jsx';
import NextPageCta from '../components/ui/NextPageCta.jsx';
import MaskedHeading from '../components/animations/MaskedHeading.jsx';
import ScrollTextFill from '../components/animations/ScrollTextFill.jsx';
import { MISSION_PILLARS } from '../data/ecosystemData.js';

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

export default function MissionPage() {
  return (
    <div className="w-full relative z-10 flex flex-col" id="act-mission">
      {/* 1. Hero (Dark Midnight-Purple) */}
      <PageHero
        eyebrowNum="02"
        eyebrowText="OUR MISSION"
        title="Empowering Healthcare Innovation Through"
        highlight="Digital Continuity."
        description="We believe technology in medicine should never add administrative burdens. Our mission is to restore clinical intuition, eliminate paper fragmentation, and empower doctors and patients with continuous, secure medical intelligence."
        primaryCtaText="Discover Panacea OS"
        primaryCtaLink="/panacea"
        secondaryCtaText="Explore System Architecture"
        secondaryCtaLink="/architecture"
        pageId="mission"
      />

      {/* 2. Lavender-White Manifesto Chapter with Hollow Watermark & Bento Stats */}
      <section
        id="manifesto-scroll-pin"
        className="relative z-10 bg-[#F8F6FF] text-[#120724] rounded-[2.5rem] sm:rounded-[3.5rem] mx-2 sm:mx-5 my-4 px-6 sm:px-12 lg:px-16 py-20 sm:py-28 overflow-hidden"
      >
        <span
          aria-hidden="true"
          className="hollow-watermark text-[7rem] sm:text-[13rem] leading-none absolute -top-4 right-6"
        >
          Continuity
        </span>

        <div className="max-w-[1260px] mx-auto space-y-14 relative z-10">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100 text-purple-800 font-mono text-[11px] font-semibold uppercase tracking-widest">
            02.B · OUR MANIFESTO · PHILOSOPHY OF HEALING
          </span>

          <ScrollTextFill
            id="mission-manifesto"
            segments={MANIFESTO_SEGMENTS}
            className="font-display font-bold text-3xl sm:text-5xl lg:text-[50px] leading-[1.2] tracking-tight max-w-5xl"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2">
            <div className="lg:col-span-6 rounded-3xl overflow-hidden shadow-2xl border border-purple-200/80 aspect-[4/3] relative group bg-[#140626] reveal-zoom">
              <img
                src="/assets/doctor-consultation-blonde.webp"
                alt="Doctor with digital consultation tools"
                width="1200"
                height="782"
                decoding="async"
                data-parallax="12"
                className="w-full h-full object-cover will-change-transform"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#120724]/80 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-4 px-3.5 py-1.5 rounded-full bg-[#120724]/90 backdrop-blur-md text-xs font-mono text-fuchsia-200 border border-purple-400/25">
                OPD CONSULTATION · CHAIRSIDE AI
              </span>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 reveal-stagger">
              <div className="bento-light-card p-6 rounded-3xl">
                <span className="font-display font-bold text-5xl grad-serif-light">68%</span>
                <p className="text-sm font-semibold text-[#120724] mt-2">Less Typing</p>
                <p className="text-xs text-slate-600 mt-1">
                  Reduction in clinical keyboard typing time reported by practicing general physicians.
                </p>
              </div>
              <div className="bento-light-card p-6 rounded-3xl">
                <span className="font-display font-bold text-5xl grad-serif-light">42ms</span>
                <p className="text-sm font-semibold text-[#120724] mt-2">Lab Sync</p>
                <p className="text-xs text-slate-600 mt-1">
                  Bi-directional pathology analyzer synchronization directly to consultation charts.
                </p>
              </div>
              <div className="bento-light-card p-6 rounded-3xl">
                <span className="font-display font-bold text-5xl grad-serif-light">&lt; 0.8s</span>
                <p className="text-sm font-semibold text-[#120724] mt-2">Ward Telemetry</p>
                <p className="text-xs text-slate-600 mt-1">
                  Wireless telemetry propagation delay from patient biosensor to nursing console.
                </p>
              </div>
              <div className="bento-light-card p-6 rounded-3xl">
                <span className="font-display font-bold text-5xl grad-serif-light">100%</span>
                <p className="text-sm font-semibold text-[#120724] mt-2">Verified e-Rx</p>
                <p className="text-xs text-slate-600 mt-1">
                  Cryptographically verified audit trail connecting clinics to dispensing counters.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. The Fragmentation Problem Section (Dark Midnight-Purple) */}
      <section className="relative z-10 w-full py-20 px-5 sm:px-10 lg:px-14">
        <div className="w-full max-w-[1300px] mx-auto space-y-12">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-mono tracking-widest uppercase text-pink-300 block font-semibold">
              THE HEALTHCARE FRAGMENTATION DILEMMA
            </span>
            <MaskedHeading
              as="h2"
              title="Why Healthcare Needs an"
              highlight="Architectural Reset."
              className="font-display font-bold text-3xl sm:text-5xl text-white"
            />
            <p className="text-sm sm:text-base text-purple-100/75 leading-relaxed">
              Every single day, medical practitioners make life-critical clinical decisions with fragmented data. Paper discharge summaries get misplaced, pathology records are delayed, and doctors are forced to stare at clunky software screens instead of looking into the eyes of their patients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 reveal-stagger">
            <div className="p-6 rounded-3xl bg-[#140626] border border-pink-500/25 space-y-3">
              <span className="text-xs font-mono text-pink-300 font-semibold uppercase">Challenge 01</span>
              <h3 className="font-display text-lg font-semibold text-white">Lost Medical History</h3>
              <p className="text-xs text-purple-100/75 leading-relaxed">
                Patients arrive at new clinics without their past prescriptions, leading to duplicate testing and delayed interventions.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-[#140626] border border-amber-400/25 space-y-3">
              <span className="text-xs font-mono text-amber-200 font-semibold uppercase">Challenge 02</span>
              <h3 className="font-display text-lg font-semibold text-white">Administrative Burnout</h3>
              <p className="text-xs text-purple-100/75 leading-relaxed">
                Physicians spend more than 40% of consultation time manually typing billing codes and EHR entries rather than examining patients.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-[#140626] border border-fuchsia-400/25 space-y-3">
              <span className="text-xs font-mono text-fuchsia-300 font-semibold uppercase">Challenge 03</span>
              <h3 className="font-display text-lg font-semibold text-white">Silent Drug Interactions</h3>
              <p className="text-xs text-purple-100/75 leading-relaxed">
                Cross-specialty prescription collisions go undetected due to siloed pharmacy counters without algorithmic contraindication screening.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-[#140626] border border-cyan-400/25 space-y-3">
              <span className="text-xs font-mono text-cyan-300 font-semibold uppercase">Challenge 04</span>
              <h3 className="font-display text-lg font-semibold text-white">Inpatient Telemetry Gaps</h3>
              <p className="text-xs text-purple-100/75 leading-relaxed">
                Ward telemetry often relies on periodic manual nurse clipboard checks rather than continuous wireless biosensor telemetry streams.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Lavender-White 5 Core Mission Pillars */}
      <section className="relative z-10 bg-[#F8F6FF] text-[#120724] rounded-[2.5rem] sm:rounded-[3.5rem] mx-2 sm:mx-5 my-4 px-6 sm:px-12 lg:px-16 py-20 sm:py-24">
        <div className="w-full max-w-[1260px] mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="font-mono text-xs tracking-widest uppercase text-purple-700 block font-semibold">
              ARCHITECTURAL FOUNDATION
            </span>
            <MaskedHeading
              as="h2"
              title="The Five Pillars of"
              highlight="Clinical Dignity."
              highlightClass="grad-serif-light"
              className="font-display font-bold text-3xl sm:text-5xl text-[#120724]"
            />
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Our technology is engineered around five inviolable principles that protect both the clinical practice and the patient experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 reveal-stagger">
            {MISSION_PILLARS.map((pillar) => (
              <div
                key={pillar.num}
                className="bento-light-card p-7 rounded-3xl space-y-4 group"
              >
                <div className="flex items-center justify-between pb-3 border-b border-purple-100">
                  <span className="text-xs font-mono text-purple-700 font-semibold">
                    PILLAR {pillar.num}
                  </span>
                  <span className="w-2.5 h-2.5 rounded-full bg-fuchsia-500 group-hover:scale-125 transition-transform" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#120724]">
                  {pillar.title}
                </h3>
                <p className="text-xs font-mono text-purple-700 uppercase">
                  {pillar.headline}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Photographic Split-Screen Visual Storytelling (Dark Midnight-Purple) */}
      <section className="relative z-10 w-full py-24 px-5 sm:px-10 lg:px-14">
        <div className="w-full max-w-[1300px] mx-auto space-y-24">
          {/* Scene 01 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-16">
            <div className="relative w-full max-w-[600px]">
              <div className="rounded-3xl overflow-hidden border border-purple-400/20 shadow-2xl aspect-[4/3] w-full relative group bg-[#140626] reveal-zoom">
                <img
                  src="/assets/doctor-consultation-blonde.webp"
                  alt="Doctor with digital consultation tools"
                  width="1200"
                  height="782"
                  decoding="async"
                  data-parallax="12"
                  className="w-full h-full object-cover will-change-transform"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0314]/80 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                  <span className="text-xs font-mono text-white/95 bg-[#140626]/85 px-3 py-1.5 rounded-full border border-fuchsia-400/30 backdrop-blur-md">
                    OPD CONSULTATION · CHAIRSIDE AI
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <span className="text-xs font-mono tracking-widest uppercase text-fuchsia-300 font-semibold">
                SCENE 01 · CLINICAL EYE-CONTACT
              </span>
              <h3 className="font-display font-bold text-2xl sm:text-4xl text-white leading-tight">
                Restoring the Sacred Bond Between{' '}
                <span className="grad-serif">Doctor and Patient.</span>
              </h3>
              <p className="text-sm sm:text-base text-purple-100/75 leading-relaxed">
                Traditional Electronic Health Records forced clinicians to face glowing desktop monitors, typing billing metadata while patients spoke of their vulnerabilities. RBCurexia redesigns the interface with intelligent natural stylus input and real-time audio parsing, returning eye-contact to the medical examination room.
              </p>
              <div className="pt-2 flex items-center gap-4">
                <span className="font-display font-bold text-4xl grad-serif">68%</span>
                <span className="text-xs text-purple-200/75 max-w-xs leading-tight">
                  Reduction in clinical keyboard typing time reported by practicing general physicians.
                </span>
              </div>
            </div>
          </div>

          {/* Scene 02 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-16">
            <div className="order-2 lg:order-1 space-y-6">
              <span className="text-xs font-mono tracking-widest uppercase text-cyan-300 font-semibold">
                SCENE 02 · REAL-TIME BIOSENSORS
              </span>
              <h3 className="font-display font-bold text-2xl sm:text-4xl text-white leading-tight">
                Continuous Telemetry Beyond{' '}
                <span className="grad-serif">Ward Checkpoints.</span>
              </h3>
              <p className="text-sm sm:text-base text-purple-100/75 leading-relaxed">
                Inpatient recovery should never depend on periodic manual vital chart checks every four hours. Through CureNEST integration, pulse oximetry, cardiac rhythm, and physiological trends stream wirelessly to duty station consoles, warning of clinical deterioration hours before emergency intervention is required.
              </p>
              <div className="pt-2 flex items-center gap-4">
                <span className="font-display font-bold text-4xl text-cyan-300">&lt; 0.8s</span>
                <span className="text-xs text-purple-200/75 max-w-xs leading-tight">
                  Wireless telemetry propagation delay from patient biosensor to central nursing console.
                </span>
              </div>
            </div>

            <div className="order-1 lg:order-2 relative w-full max-w-[600px]">
              <div className="rounded-3xl overflow-hidden border border-cyan-400/20 shadow-2xl aspect-[4/3] w-full relative group bg-[#140626] reveal-zoom">
                <img
                  src="/assets/doctors-collaboration-specialists.webp"
                  alt="Nurse station with wireless tablet telemetry"
                  width="1200"
                  height="822"
                  decoding="async"
                  data-parallax="12"
                  className="w-full h-full object-cover will-change-transform"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0314]/80 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                  <span className="text-xs font-mono text-cyan-200 bg-[#140626]/85 px-3 py-1.5 rounded-full border border-cyan-400/30 backdrop-blur-md">
                    CURENEST WARD OS · REAL-TIME TELEMETRY
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Scene 03 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-16">
            <div className="relative w-full max-w-[600px]">
              <div className="rounded-3xl overflow-hidden border border-purple-400/20 shadow-2xl aspect-[4/3] w-full relative group bg-[#140626] reveal-zoom">
                <img
                  src="/assets/doctors-hospital-hallway-scrubs.webp"
                  alt="Doctor with elderly patient discussing continuous care"
                  width="1200"
                  height="800"
                  decoding="async"
                  data-parallax="12"
                  className="w-full h-full object-cover will-change-transform"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0314]/80 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                  <span className="text-xs font-mono text-amber-200 bg-[#140626]/85 px-3 py-1.5 rounded-full border border-amber-300/30 backdrop-blur-md">
                    CONTINUOUS CARE · ZERO PAPER LOSS
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <span className="text-xs font-mono tracking-widest uppercase text-amber-200 font-semibold">
                SCENE 03 · LIFELONG MEDICAL MEMORY
              </span>
              <h3 className="font-display font-bold text-2xl sm:text-4xl text-white leading-tight">
                No Record Forgotten.{' '}
                <span className="grad-serif">No Prescription Misplaced.</span>
              </h3>
              <p className="text-sm sm:text-base text-purple-100/75 leading-relaxed">
                From childhood immunizations to chronic geriatric management, RBCurexia secures a patient&apos;s complete clinical journey within an encrypted, tamper-evident repository. When visiting a specialist across town, clinical history precedes the consultation, eliminating dangerous prescription amnesia.
              </p>
              <div className="pt-2 flex items-center gap-4">
                <span className="font-display font-bold text-4xl grad-serif">100%</span>
                <span className="text-xs text-purple-200/75 max-w-xs leading-tight">
                  Cryptographically verified e-Prescription audit trail connecting clinics to dispensing counters.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Next Page CTA */}
      <NextPageCta
        nextNum="03"
        nextLabel="Panacea"
        title="Panacea OS · Clinical Workstation"
        description="Experience the next-generation operating system engineered for outpatient consultation, digital pen prescriptions, and algorithmic patient queues."
        link="/panacea"
      />
    </div>
  );
}
