import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/ui/PageHero.jsx';
import NextPageCta from '../components/ui/NextPageCta.jsx';
import MaskedHeading from '../components/animations/MaskedHeading.jsx';

const INITIAL_SPECIMENS = [
  {
    id: 'LBX-2041',
    patient: 'Aarav Sharma · 44M',
    panel: 'Complete Blood Count (CBC) + HbA1c',
    vial: 'Blood Sample',
    source: 'Clinic Counter',
    stageIdx: 2,
    paid: true,
    critical: false
  },
  {
    id: 'LBX-2042',
    patient: 'Priya Kapoor · 31F',
    panel: 'Cholesterol & Liver Health Check',
    vial: 'Serum Tube',
    source: 'Home Visit · Route B2',
    stageIdx: 1,
    paid: true,
    critical: false
  },
  {
    id: 'LBX-2043',
    patient: 'Rohan Deshmukh · 61M',
    panel: 'Urgent Heart Check (Troponin-I)',
    vial: 'ICU Sample',
    source: 'Hospital ICU · Bed 04',
    stageIdx: 3,
    paid: true,
    critical: true
  },
  {
    id: 'LBX-2044',
    patient: 'Sneha Joshi · 28F',
    panel: 'Thyroid Health Check (T3, T4, TSH)',
    vial: 'Blood Sample',
    source: 'Walk-in Reception',
    stageIdx: 0,
    paid: false,
    critical: false
  }
];

const PIPELINE_STAGES = [
  { label: '01 · Sample Collected', tone: 'bg-purple-500/20 text-purple-200 border-purple-400/35' },
  { label: '02 · Barcode Scanned', tone: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/35' },
  { label: '03 · Machine Tested', tone: 'bg-amber-400/20 text-amber-200 border-amber-300/35' },
  { label: '04 · Report Ready', tone: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/35' }
];

const LABONIX_PORTALS = [
  {
    id: 'executive',
    tab: 'Lab Owners & Admins',
    badge: 'FOR LAB OWNERS & BRANCH MANAGERS',
    title: 'Branch Overview & Earnings Control',
    desc: 'See how all your lab branches and collection centers are performing in one simple view. Check daily revenue, pending reports, and staff activity without calling every desk.',
    highlights: [
      'Watch daily bookings, revenue, and lab speed across all branches live',
      'Spot delayed test reports early so patients never have to wait',
      'Control what each staff member can view or edit with full activity history'
    ],
    statLabel: 'CONNECTED CENTERS',
    statValue: '450+ Partner Labs'
  },
  {
    id: 'operations',
    tab: 'Front Desk & Lab Techs',
    badge: 'FOR RECEPTION, BILLING & LAB STAFF',
    title: 'Fast Registration, Billing & Report Desk',
    desc: 'Register walk-in patients, accept Cash or UPI payments, scan sample barcodes, pull results directly from lab machines, and send signed PDFs cleanly.',
    highlights: [
      'Accept Cash, UPI, cards, and partner accounts with easy end-of-day cash tally',
      'Pull numbers directly from blood & chemistry machines—zero manual typing mistakes',
      'Ready-to-use report formats with automatic high/low value highlights'
    ],
    statLabel: 'REPORT SPEED',
    statValue: 'Instant Digital Sync'
  },
  {
    id: 'collection',
    tab: 'Home Collection Team',
    badge: 'FOR FIELD PHLEBOTOMISTS',
    title: 'Home Pickups & Safe Sample Transport',
    desc: 'Built for sample collectors visiting patients at home. View daily pickup routes, stick barcodes on tubes at the doorstep, and log cold-box drops cleanly.',
    highlights: [
      'Clear daily home-visit schedule with customer location and time slots',
      'Hold processing automatically if test payment has not been cleared yet',
      'Track insulated sample boxes from the patient’s home to the lab bench'
    ],
    statLabel: 'TUBE TRACKING',
    statValue: '100% Barcode Tracked'
  }
];

const CONNECTED_NODES = [
  {
    tag: 'CORE LAB SYSTEM',
    name: 'Labonix Dashboard',
    desc: 'Keeps samples, lab machines, billing, and daily lab operations running smoothly.',
    accent: 'text-pink-300 border-pink-400/30'
  },
  {
    tag: 'FOR DOCTORS',
    name: 'Panacea Doctor App',
    desc: 'Doctors order lab tests in one tap and see finished reports right on their screen.',
    accent: 'text-fuchsia-300 border-fuchsia-400/30'
  },
  {
    tag: 'FOR PATIENTS',
    name: 'Panacea Patient Portal',
    desc: 'Patients get QR-verified PDF reports straight on WhatsApp and in their health account.',
    accent: 'text-cyan-300 border-cyan-400/30'
  },
  {
    tag: 'WAITING ROOM',
    name: 'Panacea Queue Screen',
    desc: 'Live waiting-area token displays keep morning sample collection calm and organized.',
    accent: 'text-amber-200 border-amber-300/30'
  },
  {
    tag: 'FOR PHARMACIES',
    name: 'PharmiXo Pharmacy Sync',
    desc: 'Connects lab findings smoothly when doctors update follow-up medicines.',
    accent: 'text-emerald-300 border-emerald-400/30'
  }
];

const CAPABILITY_MODULES = [
  {
    tag: '01 · HOME COLLECTIONS',
    title: 'Easy Doorstep Sample Pickups',
    desc: 'Manage walk-in desks and home blood pickups together. Give field staff clear visit lists, sample kit checklists, and instant mobile updates.'
  },
  {
    tag: '02 · SAMPLE TRACKING',
    title: 'No Lost or Mixed-Up Tubes',
    desc: 'Every blood or urine sample gets a unique barcode sticker at collection and is scanned at every step until the final report is approved.'
  },
  {
    tag: '03 · LAB MACHINE SYNC',
    title: 'Direct Lab Machine Results',
    desc: 'Connects directly with blood and biochemistry testing machines so numbers appear in reports automatically—no manual re-typing errors.'
  },
  {
    tag: '04 · BILLING & SAFETY LOCKS',
    title: 'Clean Desk Billing & Payment Hold',
    desc: 'Handles Cash, UPI, cards, and partner clinic bills effortlessly, with a smart payment lock so unpaid samples aren’t processed by mistake.'
  },
  {
    tag: '05 · STOCK REMINDERS',
    title: 'Smart Test Kit & Stock Alerts',
    desc: 'Watches how many testing kits and chemicals your lab uses each day and warns you early before important supplies run low.'
  },
  {
    tag: '06 · FAST REPORTS',
    title: 'WhatsApp Reports & Urgent Doctor Alerts',
    desc: 'Send easy-to-read, QR-verified PDF reports directly to patients on WhatsApp and alert the doctor right away if any value looks risky.'
  }
];

const LIFECYCLE_STEPS = [
  {
    num: '01',
    color: 'text-pink-300',
    title: 'Book & Collect',
    desc: 'Whether ordered by a doctor or booked at reception, billing and tube labels are ready in seconds.'
  },
  {
    num: '02',
    color: 'text-cyan-300',
    title: 'Scan Barcode',
    desc: 'The sample tube is scanned at pickup and arrival so every vial is tracked clearly.'
  },
  {
    num: '03',
    color: 'text-amber-200',
    title: 'Test & Verify',
    desc: 'Lab machines send values directly for the pathologist to review and approve with one click.'
  },
  {
    num: '04',
    color: 'text-emerald-300',
    title: 'Deliver Instantly',
    desc: 'Reports reach the doctor’s screen and the patient’s phone immediately—no printing delays.'
  }
];

export default function LabonixPage() {
  const [specimens, setSpecimens] = useState(INITIAL_SPECIMENS);
  const [activePortal, setActivePortal] = useState(LABONIX_PORTALS[0]);
  const [statusBanner, setStatusBanner] = useState('');

  const advanceStage = (id) => {
    setSpecimens((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        if (!item.paid) {
          setStatusBanner(`#${item.id} is on hold because payment is pending. Mark it Paid first to test.`);
          return item;
        }
        const nextStage = (item.stageIdx + 1) % PIPELINE_STAGES.length;
        setStatusBanner(
          `#${item.id} (${item.panel}) moved to: ${PIPELINE_STAGES[nextStage].label}`
        );
        return { ...item, stageIdx: nextStage };
      })
    );
  };

  const togglePayment = (id) => {
    setSpecimens((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextPaid = !item.paid;
        setStatusBanner(
          nextPaid
            ? `#${item.id} marked Paid — ready for barcode scan and testing.`
            : `#${item.id} marked Payment Pending — sample hold lock turned on.`
        );
        return { ...item, paid: nextPaid };
      })
    );
  };

  const addHomeDraw = () => {
    const newId = `LBX-${2045 + specimens.length}`;
    const entry = {
      id: newId,
      patient: 'Meera Nair · 39F',
      panel: 'Vitamin D3 + B12 Check',
      vial: 'Blood Sample',
      source: 'Home Visit · Route A1',
      stageIdx: 0,
      paid: true,
      critical: false
    };
    setSpecimens((prev) => [entry, ...prev]);
    setStatusBanner(`New home pickup #${newId} added with a fresh sample barcode.`);
  };

  return (
    <div className="w-full relative z-10 flex flex-col">
      {/* 1. Hero Section */}
      <PageHero
        eyebrowNum="04"
        eyebrowText="DIAGNOSTIC LABS · 450+ CONNECTED CENTERS"
        title="Labonix: Smart, Paperless"
        highlight="Lab Management."
        description="Run every blood test, home pickup, and lab report from one clear dashboard. Connect lab machines directly, track every sample with barcodes, handle billing cleanly, and deliver WhatsApp reports without manual typing."
        primaryCtaText="Open Live App: labonix.in"
        primaryCtaLink="https://labonix.in"
        secondaryCtaText="Explore Architecture"
        secondaryCtaLink="/architecture"
        liveUrl="https://labonix.in"
        liveUrlLabel="Visit Labonix Portal · labonix.in"
        pageId="labonix"
      />

      {/* 2. Interactive Specimen Tracking Demo */}
      <section className="relative z-10 w-full py-12 px-5 sm:px-10 lg:px-14">
        <div className="w-full max-w-[1300px] mx-auto rounded-[2rem] bg-[#140626] border border-pink-400/25 p-6 sm:p-9 shadow-2xl space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-white/10">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-mono text-[10px] tracking-widest uppercase text-pink-300 font-semibold">
                  TRY LIVE LAB WORKFLOW
                </span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
                Interactive Sample &amp; Report Tracker
              </h2>
              <p className="text-xs sm:text-sm text-purple-100/75 max-w-2xl">
                Click any patient row below to move a sample from collection to finished report—or click Payment Status to see how unpaid orders are paused automatically.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={addHomeDraw}
                className="px-4 py-2.5 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs font-semibold hover:brightness-110 transition-all cursor-pointer shadow-md"
              >
                + Add Home Pickup
              </button>
              <a
                href="https://labonix.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-full bg-white/[0.06] border border-white/15 text-xs font-mono text-purple-100 hover:border-pink-400/50 hover:text-white transition-colors"
              >
                labonix.in ↗
              </a>
            </div>
          </div>

          {statusBanner && (
            <div
              role="status"
              aria-live="polite"
              className="px-4 py-2.5 rounded-xl bg-fuchsia-950/70 border border-fuchsia-400/35 font-mono text-xs text-fuchsia-100 flex items-center justify-between gap-3"
            >
              <span>{statusBanner}</span>
              <button
                type="button"
                onClick={() => setStatusBanner('')}
                className="text-purple-300 hover:text-white text-xs cursor-pointer"
                aria-label="Dismiss message"
              >
                ✕
              </button>
            </div>
          )}

          <div className="space-y-3">
            {specimens.map((item) => {
              const stage = PIPELINE_STAGES[item.stageIdx];
              return (
                <div
                  key={item.id}
                  className="p-4 sm:p-5 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-pink-400/35 transition-colors flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="flex flex-wrap items-start sm:items-center gap-3.5 min-w-0">
                    <span className="px-3 py-1 rounded-lg bg-pink-500/15 border border-pink-400/30 font-mono text-xs font-bold text-pink-200 shrink-0">
                      #{item.id}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-display font-bold text-sm sm:text-base text-white">
                          {item.patient}
                        </span>
                        {item.critical && (
                          <span className="px-2 py-0.5 rounded-full bg-rose-500/20 border border-rose-400/40 font-mono text-[10px] text-rose-200 font-semibold">
                            URGENT DOCTOR ALERT
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-purple-200/80 mt-0.5">
                        {item.panel} <span className="text-purple-400">·</span> {item.vial}{' '}
                        <span className="text-purple-400">·</span>{' '}
                        <span className="font-mono text-[11px] text-cyan-200">{item.source}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => togglePayment(item.id)}
                      className={`px-3 py-1.5 rounded-full font-mono text-[11px] border transition-colors cursor-pointer ${
                        item.paid
                          ? 'bg-emerald-500/15 border-emerald-400/35 text-emerald-200 hover:bg-emerald-500/25'
                          : 'bg-rose-500/15 border-rose-400/40 text-rose-200 hover:bg-rose-500/25'
                      }`}
                    >
                      {item.paid ? '✓ Paid · Ready' : '🔒 Payment Pending'}
                    </button>

                    <button
                      type="button"
                      onClick={() => advanceStage(item.id)}
                      className={`px-3.5 py-1.5 rounded-full font-mono text-[11px] border transition-all cursor-pointer hover:brightness-125 ${stage.tone}`}
                      title="Click to move to next step"
                    >
                      {stage.label} →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Lavender-White Role-Based Portals & Key Numbers */}
      <section className="relative z-10 bg-[#F8F6FF] text-[#120724] rounded-[2.5rem] sm:rounded-[3.5rem] mx-2 sm:mx-5 my-4 px-6 sm:px-12 lg:px-16 py-20 sm:py-24">
        <div className="w-full max-w-[1260px] mx-auto space-y-14">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-mono tracking-widest uppercase text-pink-700 block font-semibold">
              BUILT FOR EVERY LAB TEAM MEMBER
            </span>
            <MaskedHeading
              as="h2"
              title="Three Clear Portals."
              highlight="Zero Paper Confusion."
              highlightClass="grad-serif-light"
              className="font-display font-bold text-3xl sm:text-5xl text-[#120724]"
            />
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Whether you own multiple lab branches, work at the front desk, or collect samples at patients&apos; homes, everyone gets a simple screen built specifically for their daily job.
            </p>
          </div>

          {/* 4-Metric Telemetry Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 reveal-stagger">
            <div className="bento-light-card p-5 rounded-2xl">
              <span className="font-mono text-2xl font-bold text-pink-700">450+</span>
              <p className="text-xs text-slate-600 mt-1">Trusted Lab Centers</p>
            </div>
            <div className="bento-light-card p-5 rounded-2xl">
              <span className="font-mono text-2xl font-bold text-purple-700">42ms</span>
              <p className="text-xs text-slate-600 mt-1">Instant Report Sync</p>
            </div>
            <div className="bento-light-card p-5 rounded-2xl">
              <span className="font-mono text-2xl font-bold text-emerald-700">Auto-Sync</span>
              <p className="text-xs text-slate-600 mt-1">Lab Machines Connected</p>
            </div>
            <div className="bento-light-card p-5 rounded-2xl">
              <span className="font-mono text-2xl font-bold text-[#120724]">100%</span>
              <p className="text-xs text-slate-600 mt-1">Privacy &amp; Data Safe</p>
            </div>
          </div>

          {/* Interactive Role Portal Explorer */}
          <div className="space-y-6">
            <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Choose a lab role">
              {LABONIX_PORTALS.map((portal) => {
                const isSelected = activePortal.id === portal.id;
                return (
                  <button
                    key={portal.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActivePortal(portal)}
                    className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#120724] text-white shadow-lg'
                        : 'bg-white text-purple-900 border border-purple-200 hover:border-pink-400'
                    }`}
                  >
                    {portal.tab}
                  </button>
                );
              })}
            </div>

            <div className="bento-light-card p-8 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <span className="inline-block px-3 py-1 rounded-full bg-pink-100 text-pink-800 text-[10px] font-mono uppercase font-semibold">
                  {activePortal.badge}
                </span>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#120724]">
                  {activePortal.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {activePortal.desc}
                </p>
                <ul className="space-y-2.5 pt-2">
                  {activePortal.highlights.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#120724]">
                      <span className="text-emerald-600 font-mono font-bold mt-0.5">✓</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 p-6 rounded-2xl bg-[#140626] text-white border border-purple-400/25 space-y-5">
                <div className="space-y-1">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-pink-300 block">
                    {activePortal.statLabel}
                  </span>
                  <p className="font-display font-bold text-2xl text-white">
                    {activePortal.statValue}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.05] border border-white/10 space-y-1.5">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-amber-200 block">
                    SAFE TEAM LOGIN
                  </span>
                  <p className="text-xs text-purple-100/80 leading-relaxed">
                    Each staff member logs in securely with access tailored only to their daily work and full activity records.
                  </p>
                </div>
                <a
                  href="https://labonix.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono text-pink-200 hover:text-white underline underline-offset-4"
                >
                  <span>Open Portal on labonix.in</span>
                  <span>↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Dark Ecosystem Convergence Strip */}
      <section className="relative z-10 w-full py-20 px-5 sm:px-10 lg:px-14">
        <div className="w-full max-w-[1300px] mx-auto space-y-10">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-mono tracking-widest uppercase text-fuchsia-300 block font-semibold">
              EVERYTHING CONNECTED
            </span>
            <MaskedHeading
              as="h2"
              title="All Your Lab Systems."
              highlight="Working as One."
              className="font-display font-bold text-3xl sm:text-5xl text-white"
            />
            <p className="text-sm sm:text-base text-purple-100/75 leading-relaxed">
              Labonix shares updates automatically with doctors, patients, waiting room screens, and pharmacies so nothing ever gets lost between departments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 reveal-stagger">
            {CONNECTED_NODES.map((node) => (
              <div
                key={node.name}
                className={`p-5 rounded-3xl bg-[#140626] border ${node.accent.split(' ')[1]} space-y-2.5 flex flex-col justify-between`}
              >
                <div className="space-y-2">
                  <span className={`font-mono text-[10px] font-semibold uppercase tracking-wider block ${node.accent.split(' ')[0]}`}>
                    {node.tag}
                  </span>
                  <h3 className="font-display font-bold text-lg text-white">
                    {node.name}
                  </h3>
                  <p className="text-xs text-purple-100/75 leading-relaxed">
                    {node.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Lavender-White 6 Core Everyday Features */}
      <section className="relative z-10 bg-[#F8F6FF] text-[#120724] rounded-[2.5rem] sm:rounded-[3.5rem] mx-2 sm:mx-5 my-4 px-6 sm:px-12 lg:px-16 py-20 sm:py-24">
        <div className="w-full max-w-[1260px] mx-auto space-y-12">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-mono tracking-widest uppercase text-purple-700 block font-semibold">
              EVERYDAY LAB TOOLS
            </span>
            <MaskedHeading
              as="h2"
              title="What Labonix"
              highlight="Simplifies for You."
              highlightClass="grad-serif-light"
              className="font-display font-bold text-3xl sm:text-5xl text-[#120724]"
            />
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Designed for busy diagnostic centers, hospital labs, and neighborhood collection counters to save time and avoid manual mistakes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 reveal-stagger">
            {CAPABILITY_MODULES.map((mod) => (
              <div key={mod.tag} className="bento-light-card p-8 rounded-3xl space-y-3">
                <span className="inline-block px-3 py-1 rounded-full bg-pink-100 text-pink-800 text-[10px] font-mono uppercase font-semibold">
                  {mod.tag}
                </span>
                <h3 className="font-display text-xl font-bold text-[#120724]">
                  {mod.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {mod.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Dark 4-Step Sample Journey */}
      <section className="relative z-10 w-full py-20 px-5 sm:px-10 lg:px-14">
        <div className="w-full max-w-[1300px] mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-mono tracking-widest uppercase text-pink-300 block font-semibold">
              HOW IT WORKS
            </span>
            <MaskedHeading
              as="h2"
              title="From Sample Pickup to"
              highlight="Finished Report."
              className="font-display font-bold text-3xl sm:text-5xl text-white"
            />
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-11 left-12 right-12 h-[2px] bg-gradient-to-r from-pink-500 via-cyan-400 to-emerald-400 timeline-draw"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 reveal-stagger relative z-10">
            {LIFECYCLE_STEPS.map((step) => (
              <div
                key={step.num}
                className="p-7 rounded-3xl bg-[#140626] border border-purple-400/20 space-y-3 relative overflow-hidden"
              >
                <span
                  aria-hidden="true"
                  className="font-display font-extrabold text-6xl text-white/[0.05] absolute bottom-2 right-4 select-none"
                >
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

      {/* 7. Live Production Lab Portal */}
      <section className="relative z-10 w-full py-10 px-5 sm:px-10 lg:px-14">
        <div className="w-full max-w-[1300px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8 p-8 sm:p-12 rounded-[2.5rem] bg-gradient-to-br from-[#6D28D9] via-[#A21CAF] to-[#D946EF] shadow-[0_28px_80px_rgba(217,70,239,0.38)] reveal-scale">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-300 animate-ping" />
              <span className="text-[10px] font-mono tracking-widest uppercase text-amber-100 font-semibold">
                LIVE LAB PLATFORM
              </span>
            </div>
            <h3 className="font-display font-bold text-2xl sm:text-4xl text-white">
              Ready to explore{' '}
              <span className="text-amber-200">
                Labonix in detail?
              </span>
            </h3>
            <p className="text-sm text-white/90 max-w-xl leading-relaxed">
              Visit{' '}
              <a
                href="https://labonix.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-200 font-mono underline underline-offset-4 hover:text-white"
              >
                https://labonix.in/
              </a>{' '}
              to see live lab dashboards, barcode sample tracking, and instant WhatsApp report delivery in action.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link to="/concierge" className="btn-ghost-dark">
              <span>Book Lab Demo</span>
            </Link>
            <a
              href="https://labonix.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-white-glow"
            >
              <span>Explore labonix.in</span>
              <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      <NextPageCta
        nextNum="05"
        nextLabel="PulsePort"
        title="PulsePort Biometric & Continuous Telemetry"
        description="Explore touchless facial identification check-in kiosks paired with 24/7 continuous Medicore wearable vital monitoring."
        link="/pulseport"
      />
    </div>
  );
}
