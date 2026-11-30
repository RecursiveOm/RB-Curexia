import { useRef, useState } from 'react';
import PageHero from '../components/ui/PageHero.jsx';
import NextPageCta from '../components/ui/NextPageCta.jsx';
import LivePatientQueueDemo from '../components/interactive/LivePatientQueueDemo.jsx';
import MaskedHeading from '../components/animations/MaskedHeading.jsx';
import { useScrollTiltFaceOn } from '../components/animations/useScrollAnimations.js';

const PANACEA_MODULES = [
  {
    id: 'clinical-mode',
    name: 'Clinical Mode Cockpit',
    badge: 'PRIMARY WORKSPACE',
    headline: 'Unified Consultation & Electronic Health Records',
    desc: 'The central consultation screen presents patient vitals, active medications, allergy red flags, and previous clinical summaries on a single pane. Doctors navigate with keyboard shortcuts or touch gestures, cutting EHR documentation time by 60%.',
    features: [
      'Zero-latency chairside EHR charting with SNOMED CT coding',
      'Unified historical timeline of pathology, radiology & surgical notes',
      'One-tap previous prescription cloning and refill authorizations'
    ]
  },
  {
    id: 'digital-pad',
    name: 'Digital Pad & OCR AI',
    badge: 'STYLUS & PEN ENGINE',
    headline: 'Handwrite Naturally While AI Structures the Data',
    desc: 'Clinicians who prefer writing with a stylus on iPads or Android tablets can write freely. The clinical OCR neural engine converts bedside cursive handwriting into structured Electronic Health Record fields in real time.',
    features: [
      'Preserves original handwritten ink strokes for medico-legal verification',
      'Clinical handwriting parser specialized in Indian medical terminology',
      'Automatic dosage conversion and generic drug matching'
    ]
  },
  {
    id: 'drug-locker',
    name: 'Drug Locker & Safety',
    badge: 'SAFETY & ALERTS',
    headline: 'Real-Time Adverse Drug Interaction Screening',
    desc: 'As drugs are selected on the prescription pad, Panacea screens against known drug-drug contraindications, patient allergy profiles, hepatic/renal clearance thresholds, and pregnancy risks before cryptographic signing.',
    features: [
      'Comprehensive database of generic and branded Indian pharmaceuticals',
      'Severity-graded clinical alerts (Critical, Moderate, Advisory)',
      'Suggested generic substitutes with equivalent therapeutic bio-availability'
    ]
  },
  {
    id: 'appointments',
    name: 'OPD Queue & Appointments',
    badge: 'OPERATIONS & QUEUES',
    headline: 'WhatsApp QR Check-in & Intelligent Triage',
    desc: 'Patients scan a QR code at the clinic reception to enter the OPD queue on WhatsApp. Panacea calculates dynamic wait times based on consultation complexity and alerts patients as their turn approaches.',
    features: [
      'Multi-channel queue coordination (walk-ins, appointments, emergencies)',
      'Automated multilingual WhatsApp appointment reminders and follow-up alerts',
      'Real-time doctor room status indicators across waiting area displays'
    ]
  },
  {
    id: 'report-vault',
    name: 'Medical Report Vault',
    badge: 'AI PARSER',
    headline: 'Instant AI Synthesis of Scans & Pathology PDFs',
    desc: 'Upload multi-page pathology PDFs, blood panels, or scan reports. The report vault extracts key biomarker values, graphs longitudinal trends (e.g. HbA1c over 24 months), and flags out-of-range panic values.',
    features: [
      'Automated extraction of lab reference ranges and specimen timestamps',
      'Interactive visual biomarker trend charts across multi-year histories',
      'Instant clinical summary generation for rapid specialist referrals'
    ]
  }
];

export default function PanaceaPage() {
  const [activeModule, setActiveModule] = useState(PANACEA_MODULES[0]);
  const monolithRef = useRef(null);

  useScrollTiltFaceOn(monolithRef);

  return (
    <div className="w-full relative z-10 flex flex-col" id="act-panacea">
      {/* 1. Product Hero */}
      <PageHero
        eyebrowNum="03"
        eyebrowText="PRODUCT SHOWCASE"
        title="Panacea Clinical"
        highlight="Operating System."
        description="The next-generation clinician cockpit: unifying longitudinal EHR dossiers, natural stylus digital pad handwriting, adverse drug interaction screening, and smart OPD queues into one fluid 3D workstation interface."
        primaryCtaText="Launch Panacea Live (panaceadashboard.in)"
        primaryCtaLink="https://panaceadashboard.in/"
        secondaryCtaText="Inspect Architecture"
        secondaryCtaLink="/architecture"
        liveUrl="https://panaceadashboard.in/"
        liveUrlLabel="Visit Panacea · https://panaceadashboard.in/"
        pageId="panacea"
      />

      {/* 2. 3D Floating Monitor Chassis with Real UI + Live OPD Queue Simulator */}
      <section className="relative z-10 w-full py-12 px-5 sm:px-10 lg:px-14 overflow-hidden">
        <div className="w-full max-w-[1300px] mx-auto space-y-10">
          <div className="perspective-stage relative pt-4 pb-6">
            <div
              id="panacea-3d-monolith"
              ref={monolithRef}
              className="product-frame-3d relative mx-auto rounded-3xl bg-[#140626] border border-fuchsia-400/25 p-3 sm:p-5 will-change-transform"
            >
              {/* Top Monitor Bezel */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-[#0B0314]/90 rounded-2xl border border-white/10 mb-3 backdrop-blur-md">
                <div className="flex items-center gap-2.5">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80 border border-rose-400/50 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80 border border-amber-400/50 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80 border border-emerald-400/50 inline-block" />
                  <div className="h-4 w-[1px] bg-white/15 mx-2" />
                  <span className="text-[11px] font-mono tracking-wider text-purple-200 font-medium">
                    PANACEA CLINICAL OS · SECURE CHAIRSIDE WORKSPACE
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-[10px] font-mono text-emerald-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    99.99% UPTIME · ENCRYPTED
                  </div>
                  <a
                    href="https://panaceadashboard.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-white-glow py-1.5 px-4 text-[11px]"
                  >
                    <span>Launch Panacea Live</span>
                    <span>↗</span>
                  </a>
                </div>
              </div>

              {/* Main Product UI Image */}
              <div className="relative rounded-xl overflow-hidden bg-white shadow-inner group">
                <a
                  href="https://panaceadashboard.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block relative cursor-pointer"
                  title="Open live Panacea Dashboard at https://panaceadashboard.in/"
                >
                  <img
                    src="/assets/embedded-23185802ea52.webp"
                    alt="Panacea Dashboard Interface Preview"
                    width="2048"
                    height="1028"
                    decoding="async"
                    className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.01]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-purple-950/0 group-hover:bg-purple-950/25 transition-colors flex items-center justify-center pointer-events-none">
                    <span className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 px-5 py-2.5 rounded-full bg-[#0B0314]/95 border border-fuchsia-400 text-fuchsia-100 text-xs font-mono font-semibold tracking-wider uppercase shadow-2xl flex items-center gap-2">
                      <span>Visit Live System · https://panaceadashboard.in/</span>
                      <span>↗</span>
                    </span>
                  </div>
                </a>
              </div>

              {/* HUD Telemetry Bar */}
              <div className="mt-4 pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                  <span className="text-xs font-mono text-purple-100">
                    LATENCY: &lt; 14ms (ZERO-LATENCY LOCAL DEXIE CACHE)
                  </span>
                </div>
                <div className="flex items-center gap-4 text-xs font-mono">
                  <span className="text-fuchsia-300">
                    AES-256 ENCRYPTED · DIGITAL PAD SYNCED
                  </span>
                  <a
                    href="https://panaceadashboard.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-200 hover:text-white flex items-center gap-1 transition-colors underline underline-offset-4"
                  >
                    <span>https://panaceadashboard.in/</span>
                    <span>↗</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <LivePatientQueueDemo />
        </div>
      </section>

      {/* 3. Lavender-White Interactive Clinical Modules Suite */}
      <section className="relative z-10 bg-[#F8F6FF] text-[#120724] rounded-[2.5rem] sm:rounded-[3.5rem] mx-2 sm:mx-5 my-4 px-6 sm:px-12 lg:px-16 py-20 sm:py-24">
        <div className="w-full max-w-[1260px] mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="font-mono text-xs tracking-widest uppercase text-purple-700 block font-semibold">
              CORE CAPABILITIES
            </span>
            <MaskedHeading
              as="h2"
              title="Engineered for the Full"
              highlight="Consultation Cycle."
              highlightClass="grad-serif-light"
              className="font-display font-bold text-3xl sm:text-5xl text-[#120724]"
            />
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Explore the five integrated software engines that power Panacea inside clinics and multi-specialty OPDs.
            </p>
          </div>

          {/* Module Selector Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {PANACEA_MODULES.map((mod) => {
              const isSelected = activeModule.id === mod.id;
              return (
                <button
                  key={mod.id}
                  onClick={() => setActiveModule(mod)}
                  type="button"
                  className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer ${isSelected
                    ? 'bg-[#120724] text-white shadow-lg'
                    : 'bg-white text-purple-900 border border-purple-200 hover:border-fuchsia-400'
                    }`}
                >
                  {mod.name}
                </button>
              );
            })}
          </div>

          {/* Active Module Detail White Bento Card */}
          <div className="bento-light-card p-8 sm:p-12 rounded-3xl relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
              <div className="lg:col-span-7 space-y-5">
                <span className="inline-block text-[10px] font-mono tracking-widest uppercase px-3 py-1 rounded-full bg-fuchsia-100 text-fuchsia-800 font-semibold">
                  {activeModule.badge}
                </span>
                <h3 className="font-display font-bold text-3xl sm:text-4xl text-[#120724]">
                  {activeModule.headline}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {activeModule.desc}
                </p>

                <div className="pt-2 space-y-3">
                  <span className="text-xs font-mono uppercase text-purple-700 block font-semibold">
                    KEY CAPABILITIES
                  </span>
                  <ul className="space-y-2">
                    {activeModule.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-[#120724]">
                        <span className="text-emerald-600 font-mono font-bold">✓</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-5 p-6 rounded-2xl bg-[#140626] text-white border border-purple-400/25 space-y-4">
                <span className="text-xs font-mono text-fuchsia-300 uppercase block">
                  WORKFLOW IMPACT
                </span>
                <div className="space-y-3 text-xs text-purple-100/80 leading-relaxed">
                  <p>
                    <strong className="text-white block mb-0.5">Zero Transcription Delay:</strong>
                    Direct sync to pharmacy dispatch (PharmiXO) and diagnostic testing (Labonix).
                  </p>
                  <p>
                    <strong className="text-white block mb-0.5">Patient WhatsApp Sync:</strong>
                    Handouts automatically formatted in Hindi, Marathi, or English delivered to the patient&apos;s phone.
                  </p>
                  <p>
                    <strong className="text-white block mb-0.5">Audit Security:</strong>
                    Cryptographic signature attached to every issued prescription.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Dark Bedside to Pharmacy Journey */}
      <section className="relative z-10 w-full py-24 px-5 sm:px-10 lg:px-14">
        <div className="w-full max-w-[1300px] mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-mono tracking-widest uppercase text-fuchsia-300 block font-semibold">
              END-TO-END PATIENT JOURNEY
            </span>
            <MaskedHeading
              as="h2"
              title="How Care Moves Through"
              highlight="Panacea."
              className="font-display font-bold text-3xl sm:text-5xl text-white"
            />
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-11 left-12 right-12 h-[2px] bg-gradient-to-r from-fuchsia-500 via-cyan-400 to-emerald-400 timeline-draw"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 reveal-stagger relative z-10">
            {[
              { num: '01', color: 'text-fuchsia-300', title: 'QR Check-in & Vitals', desc: 'Patient checks in via WhatsApp QR terminal. Vitals recorded at triage sync immediately to the consultation chart.' },
              { num: '02', color: 'text-cyan-300', title: 'Physician Consultation', desc: 'Doctor examines patient, reviews longitudinal report trends, writes e-Rx with stylus pen, and receives live allergy alerts.' },
              { num: '03', color: 'text-pink-300', title: 'Automated Dispatch', desc: 'Medication order syncs to PharmiXO pharmacy counter; diagnostic panels dispatch to Labonix analyzer queues.' },
              { num: '04', color: 'text-emerald-300', title: 'Follow-up & Telemetry', desc: 'Patient receives personalized multilingual instructions on WhatsApp; wearable vitals continue post-discharge monitoring.' }
            ].map((step) => (
              <div
                key={step.num}
                className="p-7 rounded-3xl bg-[#140626] border border-purple-400/20 space-y-3 relative overflow-hidden"
              >
                <span aria-hidden="true" className="font-display font-extrabold text-6xl text-white/[0.05] absolute bottom-2 right-4 select-none">
                  {step.num}
                </span>
                <span className={`text-xs font-mono ${step.color} font-semibold relative z-10`}>
                  STEP {step.num}
                </span>
                <h3 className="font-display text-lg font-bold text-white relative z-10">
                  {step.title}
                </h3>
                <p className="text-xs text-purple-100/75 leading-relaxed relative z-10">
                  {step.desc}
                </p>
              </div>
            ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Vibrant Purple-to-Magenta Live Cloud Deployment Banner */}
      <section className="relative z-10 w-full py-10 px-5 sm:px-10 lg:px-14">
        <div className="w-full max-w-[1300px] mx-auto flex flex-col md:flex-row items-center justify-between gap-8 p-8 sm:p-12 rounded-[2.5rem] bg-gradient-to-br from-[#6D28D9] via-[#A21CAF] to-[#D946EF] shadow-[0_28px_80px_rgba(217,70,239,0.38)] reveal-scale">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-300 animate-ping" />
              <span className="text-[10px] font-mono tracking-widest uppercase text-amber-100 font-semibold">
                LIVE PRODUCTION CLOUD DEPLOYMENT
              </span>
            </div>
            <h3 className="font-display font-bold text-2xl sm:text-4xl text-white">
              Ready to explore{' '}
              <span className="text-amber-200">
                Panacea Clinical OS?
              </span>
            </h3>
            <p className="text-sm text-white/85 max-w-xl leading-relaxed">
              Launch the live clinician cockpit directly at{' '}
              <a
                href="https://panaceadashboard.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-200 font-mono underline underline-offset-4 hover:text-white"
              >
                https://panaceadashboard.in/
              </a>{' '}
              to experience zero-latency longitudinal EHR dossiers, stylus OCR, and smart OPD queues.
            </p>
          </div>
          <a
            href="https://panaceadashboard.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-white-glow shrink-0"
          >
            <span>Launch panaceadashboard.in</span>
            <span>↗</span>
          </a>
        </div>
      </section>

      {/* 6. Next Page CTA */}
      <NextPageCta
        nextNum="04"
        nextLabel="Labonix"
        title="Labonix Pathology Diagnostic Gateway"
        description="Explore automated biochemistry interfacing, reagent supply AI, and 42ms specimen tracking."
        link="/labonix"
      />
    </div>
  );
}
