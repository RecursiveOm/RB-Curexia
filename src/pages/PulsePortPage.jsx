import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/ui/PageHero.jsx';
import NextPageCta from '../components/ui/NextPageCta.jsx';
import MaskedHeading from '../components/animations/MaskedHeading.jsx';

const CHECKIN_MODES = [
  {
    id: 'face',
    tab: 'Facial Scan (0.8s)',
    speed: '0.8 sec',
    token: '#OPD-14',
    patient: 'Siddharth Kulkarni · 52M',
    cardId: 'MC-IND-90482',
    allergy: 'Penicillin Sensitivity Flagged',
    note: 'Look at the reception kiosk once—your encrypted record opens on the doctor’s screen automatically.'
  },
  {
    id: 'band',
    tab: 'Digital Handband (NFC)',
    speed: '0.3 sec',
    token: '#IPD-08',
    patient: 'Anjali Deshmukh · 38F',
    cardId: 'HB-WARD-4410',
    allergy: 'No Known Drug Allergies',
    note: 'Nurses tap the smart wristband once to view meds due, recent blood reports, and bed vitals without asking twice.'
  },
  {
    id: 'qr',
    tab: 'WhatsApp QR Pass',
    speed: '1.2 sec',
    token: '#OPD-19',
    patient: 'Rohan Malhotra · 29M',
    cardId: 'WA-PASS-7721',
    allergy: 'Sulfa Allergy · Safe Alert Active',
    note: 'Show your WhatsApp booking pass at reception to join the live queue and see wait time estimates on your phone.'
  }
];

const VITALS_PRESETS = [
  {
    id: 'normal',
    tab: 'Resting in Clinic',
    status: 'STABLE · ALL CLEAR',
    statusTone: 'text-emerald-300 border-emerald-400/35 bg-emerald-500/15',
    hr: '72 bpm',
    spo2: '99%',
    bp: '118 / 78',
    temp: '98.4°F',
    resp: '16 /min',
    rhythm: 'Normal Sinus',
    ecgPath: 'M0 40 H36 L44 34 L50 40 L55 46 L62 12 L69 58 L75 40 H120 L128 34 L134 40 L139 46 L146 12 L153 58 L159 40 H210 L218 34 L224 40 L229 46 L236 12 L243 58 L249 40 H300',
    stroke: '#34D399',
    summary: 'Everything looks calm. Vitals saved straight to your health timeline with zero manual chart entry.'
  },
  {
    id: 'home',
    tab: 'Home Recovery Watch',
    status: 'HOME SYNC ACTIVE',
    statusTone: 'text-cyan-200 border-cyan-400/35 bg-cyan-500/15',
    hr: '78 bpm',
    spo2: '98%',
    bp: '124 / 80',
    temp: '98.6°F',
    resp: '17 /min',
    rhythm: 'Regular Recovery',
    ecgPath: 'M0 40 H30 L38 35 L44 40 L48 45 L55 15 L62 56 L68 40 H112 L120 35 L126 40 L130 45 L137 15 L144 56 L150 40 H205 L213 35 L219 40 L223 45 L230 15 L237 56 L243 40 H300',
    stroke: '#38BDF8',
    summary: 'Medicore wearable syncs readings over home Wi-Fi or 4G so your specialist reviews daily progress from the clinic.'
  },
  {
    id: 'alert',
    tab: 'Unusual Rhythm Alert',
    status: 'DOCTOR ALERT SENT (0.8s)',
    statusTone: 'text-rose-200 border-rose-400/45 bg-rose-500/20',
    hr: '134 bpm',
    spo2: '91%',
    bp: '148 / 94',
    temp: '99.4°F',
    resp: '24 /min',
    rhythm: 'Irregular Spike (AFib Flag)',
    ecgPath: 'M0 40 H16 L22 14 L27 58 L32 40 H48 L54 12 L59 60 L64 40 H86 L92 16 L97 56 L102 40 H126 L132 10 L137 62 L142 40 H164 L170 15 L175 58 L180 40 H204 L210 12 L215 60 L220 40 H244 L250 14 L255 58 L260 40 H300',
    stroke: '#FB7185',
    summary: 'Unusual heart rhythm & oxygen drop spotted immediately. Alert sent to your treating doctor and care family.'
  }
];

const SYSTEM_PILLARS = [
  {
    num: '01',
    eyebrow: 'NO FRONT-DESK PAPERWORK',
    title: '0.8s Touchless Check-In Kiosk',
    lead: 'Patients step up to reception without repeating their phone number, address, or symptoms on paper forms.',
    details: [
      'Privacy-safe face verification pulls up your medical card in under a second',
      'Live token updates tell waiting patients how many turns are ahead on WhatsApp',
      'Instant emergency allergy and blood group visibility for triage nurses'
    ],
    syncTag: 'Connected to: Panacea Queue & Reception'
  },
  {
    num: '02',
    eyebrow: 'ONE SMART IDENTITY IN WARDS',
    title: 'Digital Handbands & Medicore Health Card',
    lead: 'Each patient wears a clean smart handband mapped to their Medicore profile so every nurse and lab tech sees the right chart.',
    details: [
      'Replaces messy wrist paper tags and hand-written bed folders in inpatient wards',
      'Instant scan links bed vitals, lab test samples, and medicines cleanly',
      'Works seamlessly for elderly patients, families, and pediatric care'
    ],
    syncTag: 'Connected to: CureNEST Wards & Labonix'
  },
  {
    num: '03',
    eyebrow: '24/7 CARE AFTER DISCHARGE',
    title: 'Medicore Watch & 6-in-1 Health Monitors',
    lead: 'Care doesn’t end when you walk out of the hospital door. Wearable sensors keep watching important body signals quietly at home.',
    details: [
      'Tracks 6 key vital signs: ECG rhythm, heart rate, blood oxygen, BP trends, breathing, and temperature',
      'Simple automatic syncing—no complicated spreadsheets or daily manual logging',
      'Easy visual graphs doctors can check in seconds before follow-up visits'
    ],
    syncTag: 'Connected to: Panacea Doctor Timeline'
  },
  {
    num: '04',
    eyebrow: 'PROACTIVE SAFETY NET',
    title: 'Early Warning Alerts Before Emergencies',
    lead: 'Instead of waiting until someone feels dizzy or visits an ER days later, PulsePort catches sudden drops or spikes early.',
    details: [
      'Flags irregular heartbeat patterns, sudden pulse spikes, and low oxygen levels',
      'Notifies the treating cardiology or critical care team directly inside Panacea',
      'Gives cardiac, post-surgery, and senior-care families real peace of mind'
    ],
    syncTag: 'Connected to: Plugins Social On-Call Doctors'
  }
];

const JOURNEY_STEPS = [
  {
    num: '01',
    title: 'Walk In Touchlessly',
    desc: 'Scan your face, WhatsApp QR, or Medicore Card at the entrance kiosk and get a live queue token in under a second.'
  },
  {
    num: '02',
    title: 'Wear Your Digital Band',
    desc: 'During clinic visits or hospital stays, your Digital Handband keeps every nurse, lab sample, and doctor synced to your exact profile.'
  },
  {
    num: '03',
    title: 'Go Home Stay Connected',
    desc: 'Put on a Medicore wearable or use a 6-in-1 health monitor at home. Vitals flow quietly into your living health record.'
  },
  {
    num: '04',
    title: 'Stay Ahead of Risks',
    desc: 'If heart rhythm or oxygen levels shift unexpectedly, your care team receives an instant alert to step in early.'
  }
];

const COMPARISON_ROWS = [
  {
    aspect: 'Hospital Check-In',
    oldWay: '15–20 mins filling paper forms at reception every visit',
    pulseWay: '0.8 seconds with touchless face scan, QR, or Medicore card'
  },
  {
    aspect: 'Carrying Old Files',
    oldWay: 'Bulky plastic folders of lost prescriptions and blood reports',
    pulseWay: 'One living digital health record synced with doctors & labs'
  },
  {
    aspect: 'After Discharge Safety',
    oldWay: 'Zero doctor visibility at home until your next appointment',
    pulseWay: '24/7 wearable vitals tracking with automatic anomaly alerts'
  },
  {
    aspect: 'Emergency Readiness',
    oldWay: 'ER staff wait to ask family about allergies & past illnesses',
    pulseWay: 'One-tap Digital Handband or Health Card reveals everything cleanly'
  }
];

const PULSEPORT_FAQS = [
  {
    q: 'Do elderly patients have to operate complicated apps?',
    a: 'No. At the hospital, facial check-in or tapping their Digital Handband takes less than a second. At home, Medicore wearables sync readings automatically with no tricky phone menus required.'
  },
  {
    q: 'What six health signals can the wearable ecosystem track?',
    a: 'Paired Medicore smartwatches and 6-in-1 health monitors cover Heart Rate, Blood Oxygen (SpO2), single-lead ECG rhythm, Blood Pressure trends, Skin Temperature, and Respiration.'
  },
  {
    q: 'Is biometric facial data stored as photos?',
    a: 'No. Privacy-first encrypted mathematical patterns verify returning patients locally within RB Curexia’s secure boundary without exposing raw photographs.'
  },
  {
    q: 'How does PulsePort help my doctor?',
    a: 'Every reading—both in the clinic and from home wearables—appears cleanly inside your doctor’s Panacea timeline, so they make faster, well-informed decisions during consultations.'
  }
];

export default function PulsePortPage() {
  const [checkInIdx, setCheckInIdx] = useState(0);
  const [vitalIdx, setVitalIdx] = useState(0);
  const [pillarIdx, setPillarIdx] = useState(0);
  const [journeyIdx, setJourneyIdx] = useState(0);

  const activeCheckIn = CHECKIN_MODES[checkInIdx];
  const activeVitals = VITALS_PRESETS[vitalIdx];
  const activePillar = SYSTEM_PILLARS[pillarIdx];
  const activeStep = JOURNEY_STEPS[journeyIdx];

  return (
    <div className="w-full relative z-10 flex flex-col">
      {/* 1. Hero Section */}
      <PageHero
        eyebrowNum="05"
        eyebrowText="PATIENT COMPANION · WEARABLES & BIOMETRICS"
        title="PulsePort: Check In Fast &"
        highlight="Stay Cared For 24/7."
        description="Touchless check-in kiosks, smart Digital Handbands, and continuous Medicore wearables built on pulseport.in—so hospitals skip paperwork and doctors keep watch over recovery even at home."
        primaryCtaText="Open Live Portal: pulseport.in"
        primaryCtaLink="https://pulseport.in"
        secondaryCtaText="Explore Architecture"
        secondaryCtaLink="/architecture"
        liveUrl="https://pulseport.in"
        liveUrlLabel="Visit PulsePort · pulseport.in"
        pageId="pulseport"
      />

      {/* 2. Dual Interactive Workbench: Touchless Reception Kiosk + Live 6-in-1 Vitals Waveform Console */}
      <section className="relative z-10 w-full py-12 px-5 sm:px-10 lg:px-14">
        <div className="w-full max-w-[1320px] mx-auto rounded-[2rem] border border-cyan-400/25 bg-[#0F041D] overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            {/* Left Console: Touchless Check-In Simulator */}
            <div className="lg:col-span-5 p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-300 font-semibold block">
                  RECEPTION KIOSK &amp; DIGITAL HANDBAND SIMULATOR
                </span>
                <h2 className="font-display font-bold text-2xl text-white">
                  Instant Check-In Without Forms
                </h2>
              </div>

              {/* Method Selector Strip */}
              <div className="flex flex-wrap gap-1.5 bg-white/[0.04] p-1 rounded-2xl border border-white/10">
                {CHECKIN_MODES.map((mode, idx) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setCheckInIdx(idx)}
                    className={`flex-1 min-w-[115px] px-3 py-2 rounded-xl text-[11px] font-semibold transition-all cursor-pointer ${
                      idx === checkInIdx
                        ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-md'
                        : 'text-purple-200/80 hover:text-white'
                    }`}
                  >
                    {mode.tab}
                  </button>
                ))}
              </div>

              {/* Verified Patient Identity Terminal Screen */}
              <div className="p-5 rounded-2xl bg-[#070210] border border-cyan-400/30 space-y-4 font-mono">
                <div className="flex items-center justify-between text-[11px] border-b border-white/10 pb-3">
                  <span className="text-emerald-300 font-semibold">● VERIFIED IN {activeCheckIn.speed}</span>
                  <span className="text-amber-200">{activeCheckIn.token}</span>
                </div>
                <div>
                  <span className="text-[10px] text-purple-300/70 uppercase block">PATIENT RECORD</span>
                  <p className="font-display text-lg font-bold text-white mt-0.5">{activeCheckIn.patient}</p>
                  <p className="text-xs text-cyan-300 mt-0.5">Health ID: {activeCheckIn.cardId}</p>
                </div>
                <div className="px-3 py-2 rounded-xl bg-rose-500/15 border border-rose-400/30 text-[11px] text-rose-200">
                  ⚠ {activeCheckIn.allergy}
                </div>
                <p className="font-sans text-xs text-purple-100/75 leading-relaxed">
                  {activeCheckIn.note}
                </p>
              </div>
            </div>

            {/* Right Console: Live 6-in-1 Wearable Monitor & ECG Waveform */}
            <div className="lg:col-span-7 p-6 sm:p-8 space-y-6 bg-[#140626]/60">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-fuchsia-300 font-semibold block">
                    MEDICORE WEARABLE &amp; 6-IN-1 BIOSENSOR STREAM
                  </span>
                  <h2 className="font-display font-bold text-2xl text-white">
                    Live Patient Telemetry View
                  </h2>
                </div>
                <span className={`px-3 py-1 rounded-full font-mono text-[10px] font-bold border ${activeVitals.statusTone}`}>
                  {activeVitals.status}
                </span>
              </div>

              {/* Telemetry Mode Tabs */}
              <div className="flex flex-wrap gap-2">
                {VITALS_PRESETS.map((preset, idx) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setVitalIdx(idx)}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                      idx === vitalIdx
                        ? 'bg-white text-[#120724] border-white shadow-md'
                        : 'bg-white/[0.05] text-purple-200 border-white/15 hover:border-cyan-400/50'
                    }`}
                  >
                    {preset.tab}
                  </button>
                ))}
              </div>

              {/* Waveform Screen */}
              <div className="p-4 rounded-2xl bg-[#070210] border border-white/10 space-y-3">
                <div className="flex items-center justify-between font-mono text-[11px] text-purple-200/80">
                  <span>SINGLE-LEAD ECG MONITOR</span>
                  <span style={{ color: activeVitals.stroke }}>{activeVitals.rhythm}</span>
                </div>
                <svg viewBox="0 0 300 72" className="w-full h-20 overflow-visible" role="img" aria-label="ECG Rhythm Graph">
                  <line x1="0" y1="40" x2="300" y2="40" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 4" />
                  <path
                    d={activeVitals.ecgPath}
                    fill="none"
                    stroke={activeVitals.stroke}
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Clean Borderless Divided 6-Metric Vital Strip (No boxy cards) */}
              <div className="grid grid-cols-3 sm:grid-cols-6 divide-x divide-white/10 border border-white/10 rounded-2xl bg-white/[0.03]">
                {[
                  { k: 'HEART', v: activeVitals.hr },
                  { k: 'SpO2', v: activeVitals.spo2 },
                  { k: 'BP', v: activeVitals.bp },
                  { k: 'TEMP', v: activeVitals.temp },
                  { k: 'RESP', v: activeVitals.resp },
                  { k: 'SYNC', v: '< 0.8s' }
                ].map((m) => (
                  <div key={m.k} className="p-3 text-center">
                    <span className="block font-mono text-[9px] text-purple-300/70 tracking-wider">{m.k}</span>
                    <span className="block font-mono text-xs sm:text-sm font-bold text-white mt-0.5">{m.v}</span>
                  </div>
                ))}
              </div>

              <p className="text-xs sm:text-sm text-purple-100/80 leading-relaxed">
                {activeVitals.summary}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Lavender-White Section: Borderless Telemetry Ribbon + Sticky Split-Rail Feature Ledger */}
      <section className="relative z-10 bg-[#F8F6FF] text-[#120724] rounded-[2.5rem] sm:rounded-[3.5rem] mx-2 sm:mx-5 my-4 px-6 sm:px-12 lg:px-16 py-20 sm:py-24">
        <div className="w-full max-w-[1260px] mx-auto space-y-16">
          {/* Editorial Intro */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-4">
              <span className="text-xs font-mono tracking-widest uppercase text-cyan-700 block font-semibold">
                HOW PULSEPORT HELPS PATIENTS &amp; HOSPITALS
              </span>
              <MaskedHeading
                as="h2"
                title="Simple for Families."
                highlight="Essential for Doctors."
                highlightClass="grad-serif-light"
                className="font-display font-bold text-3xl sm:text-5xl text-[#120724]"
              />
            </div>
            <p className="text-sm text-slate-600 max-w-md leading-relaxed">
              From smart reception kiosks and hospital wristbands to 24/7 home smartwatches, PulsePort keeps a patient&apos;s health timeline connected automatically.
            </p>
          </div>

          {/* Hairline Divided Metric Rail (No Cards) */}
          <div className="border-y border-purple-200/80 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-purple-200/80 reveal-stagger">
            {[
              { val: '0.8 sec', label: 'Touchless Face & Card Check-In' },
              { val: 'Smart Band', label: 'Instant Ward Wristband Identity' },
              { val: '6-in-1', label: 'Wearable Vital Sensors at Home' },
              { val: '24/7 Alerts', label: 'Automatic Doctor Escalation' }
            ].map((item) => (
              <div key={item.val} className="py-6 px-4 sm:px-6 first:pl-0">
                <span className="font-display font-bold text-2xl sm:text-3xl grad-serif-light">
                  {item.val}
                </span>
                <p className="text-xs text-slate-600 mt-1.5 font-medium">{item.label}</p>
              </div>
            ))}
          </div>

          {/* Split-Rail Interactive Ledger (Left Menu + Right Editorial Panel) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Index List */}
            <div className="lg:col-span-5 divide-y divide-purple-200/80 border-b border-purple-200/80">
              {SYSTEM_PILLARS.map((item, idx) => {
                const active = idx === pillarIdx;
                return (
                  <button
                    key={item.num}
                    type="button"
                    onClick={() => setPillarIdx(idx)}
                    className={`w-full text-left py-5 px-3 flex items-start justify-between gap-4 transition-all cursor-pointer border-l-4 ${
                      active
                        ? 'border-fuchsia-600 bg-white/80 pl-5'
                        : 'border-transparent hover:border-purple-300 hover:bg-white/40'
                    }`}
                  >
                    <div className="space-y-1">
                      <span className="font-mono text-[10px] tracking-widest uppercase text-purple-700 font-semibold block">
                        {item.num} · {item.eyebrow}
                      </span>
                      <h3 className={`font-display text-lg sm:text-xl font-bold ${active ? 'text-[#120724]' : 'text-slate-700'}`}>
                        {item.title}
                      </h3>
                    </div>
                    <span className={`font-mono text-lg mt-2 transition-transform ${active ? 'text-fuchsia-600 translate-x-1' : 'text-slate-400'}`}>
                      →
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Expanded Specification View */}
            <div className="lg:col-span-7 bg-[#140626] text-white rounded-3xl p-8 sm:p-10 space-y-6 shadow-2xl border border-purple-400/20">
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                <span className="font-mono text-xs uppercase tracking-widest text-cyan-300 font-semibold">
                  SYSTEM {activePillar.num} · {activePillar.eyebrow}
                </span>
                <span className="font-mono text-[10px] px-3 py-1 rounded-full bg-white/[0.08] text-amber-200">
                  {activePillar.syncTag}
                </span>
              </div>

              <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
                {activePillar.title}
              </h3>

              <p className="text-sm sm:text-base text-purple-100/80 leading-relaxed">
                {activePillar.lead}
              </p>

              <ul className="space-y-3 pt-2 border-t border-white/10">
                {activePillar.details.map((pt) => (
                  <li key={pt} className="flex items-start gap-3 text-xs sm:text-sm text-purple-100">
                    <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center text-[11px] font-bold shrink-0 mt-0.5">
                      ✓
                    </span>
                    <span className="leading-relaxed">{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Dark Horizontal Metro Timeline Track (Zero Repeated Boxes) */}
      <section className="relative z-10 w-full py-20 px-5 sm:px-10 lg:px-14">
        <div className="w-full max-w-[1260px] mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-mono tracking-widest uppercase text-cyan-300 font-semibold block">
              CONTINUOUS CARE TIMELINE
            </span>
            <MaskedHeading
              as="h2"
              title="From Reception Desk to"
              highlight="Safe Home Recovery."
              className="font-display font-bold text-3xl sm:text-5xl text-white"
            />
            <p className="text-sm text-purple-100/75">
              Select any stage along the timeline to see how PulsePort stays with the patient.
            </p>
          </div>

          {/* Connected Metro Step Track */}
          <div className="relative">
            <div className="hidden md:block absolute top-6 left-10 right-10 h-[2px] bg-gradient-to-r from-fuchsia-500 via-cyan-400 to-emerald-400 opacity-75 timeline-draw" />
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative z-10 reveal-stagger">
              {JOURNEY_STEPS.map((step, idx) => {
                const selected = idx === journeyIdx;
                return (
                  <button
                    key={step.num}
                    type="button"
                    onClick={() => setJourneyIdx(idx)}
                    className={`text-left p-5 rounded-2xl transition-all cursor-pointer border ${
                      selected
                        ? 'bg-[#1D0B38] border-cyan-400/60 shadow-[0_12px_36px_rgba(56,189,248,0.2)]'
                        : 'bg-[#120422]/70 border-white/10 hover:border-purple-400/40'
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <span
                        className={`w-8 h-8 rounded-full font-mono text-xs font-bold flex items-center justify-center ${
                          selected
                            ? 'bg-gradient-to-r from-cyan-400 to-fuchsia-500 text-[#0B0314]'
                            : 'bg-white/10 text-purple-200'
                        }`}
                      >
                        {step.num}
                      </span>
                      <span className="font-display font-bold text-base text-white">
                        {step.title}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Wide Timeline Detail Strip */}
          <div className="p-7 sm:p-9 rounded-3xl bg-gradient-to-r from-[#1A0835] via-[#120624] to-[#0E162B] border border-cyan-400/25 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="font-mono text-[11px] uppercase tracking-widest text-cyan-300 font-semibold">
                STEP {activeStep.num} · {activeStep.title}
              </span>
              <p className="text-base sm:text-lg text-white leading-relaxed">
                {activeStep.desc}
              </p>
            </div>
            <a
              href="https://pulseport.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-white-glow shrink-0 text-xs py-2.5 px-5"
            >
              <span>Try Live on pulseport.in</span>
              <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* 5. Lavender-White Structured Comparison Table & Accordion Q&A */}
      <section className="relative z-10 bg-[#F8F6FF] text-[#120724] rounded-[2.5rem] sm:rounded-[3.5rem] mx-2 sm:mx-5 my-4 px-6 sm:px-12 lg:px-16 py-20 sm:py-24">
        <div className="w-full max-w-[1260px] mx-auto space-y-16">
          {/* Paperless Comparison Ledger */}
          <div className="space-y-8">
            <div className="max-w-2xl space-y-2">
              <span className="text-xs font-mono tracking-widest uppercase text-purple-700 font-semibold block">
                BEFORE VS. WITH PULSEPORT
              </span>
              <MaskedHeading
                as="h2"
                title="Why Hospitals & Patients Prefer"
                highlight="PulsePort."
                highlightClass="grad-serif-light"
                className="font-display font-bold text-3xl sm:text-4xl text-[#120724]"
              />
            </div>

            <div className="overflow-hidden rounded-3xl border border-purple-200 bg-white shadow-sm reveal-wipe">
              <div className="hidden md:grid grid-cols-12 px-6 py-4 bg-purple-50/90 border-b border-purple-200 font-mono text-[11px] uppercase tracking-wider text-purple-800 font-semibold">
                <span className="col-span-3">Experience Step</span>
                <span className="col-span-4 text-slate-500">Traditional Paper Hospital</span>
                <span className="col-span-5 text-purple-900">With PulsePort Ecosystem</span>
              </div>
              <div className="divide-y divide-purple-100">
                {COMPARISON_ROWS.map((row) => (
                  <div key={row.aspect} className="grid grid-cols-1 md:grid-cols-12 gap-3 px-6 py-5 items-center">
                    <div className="md:col-span-3 font-display font-bold text-base text-[#120724]">
                      {row.aspect}
                    </div>
                    <div className="md:col-span-4 flex items-start gap-2 text-xs sm:text-sm text-slate-500">
                      <span className="text-rose-500 font-bold shrink-0">✕</span>
                      <span>{row.oldWay}</span>
                    </div>
                    <div className="md:col-span-5 flex items-start gap-2 text-xs sm:text-sm font-medium text-[#120724]">
                      <span className="text-emerald-600 font-bold shrink-0">✓</span>
                      <span>{row.pulseWay}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Expandable Hairline FAQ Rows */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-4 border-t border-purple-200/80">
            <div className="lg:col-span-4 space-y-2">
              <span className="text-xs font-mono tracking-widest uppercase text-purple-700 font-semibold block">
                COMMON QUESTIONS
              </span>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#120724]">
                Quick Answers for Families &amp; Clinics
              </h3>
            </div>
            <div className="lg:col-span-8 divide-y divide-purple-200/80 border-b border-purple-200/80">
              {PULSEPORT_FAQS.map((item) => (
                <details key={item.q} name="pulseport-faq" className="group py-4 cursor-pointer">
                  <summary className="list-none flex items-center justify-between gap-4 font-display font-semibold text-sm sm:text-base text-[#120724] group-open:text-purple-700">
                    <span>{item.q}</span>
                    <span className="font-mono text-base text-purple-700 group-open:rotate-45 transition-transform shrink-0">+</span>
                  </summary>
                  <p className="pt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Live Production Biometrics & Patient Telemetry Portal */}
      <section className="relative z-10 w-full py-10 px-5 sm:px-10 lg:px-14">
        <div className="w-full max-w-[1300px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8 p-8 sm:p-12 rounded-[2.5rem] bg-gradient-to-br from-[#6D28D9] via-[#A21CAF] to-[#D946EF] shadow-[0_28px_80px_rgba(217,70,239,0.38)] reveal-scale">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-300 animate-ping" />
              <span className="text-[10px] font-mono tracking-widest uppercase text-amber-100 font-semibold">
                LIVE PRODUCTION TELEMETRY PORTAL
              </span>
            </div>
            <h3 className="font-display font-bold text-2xl sm:text-4xl text-white">
              Ready to explore{' '}
              <span className="text-amber-200">
                PulsePort in detail?
              </span>
            </h3>
            <p className="text-sm text-white/90 max-w-xl leading-relaxed">
              Visit{' '}
              <a
                href="https://pulseport.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-200 font-mono underline underline-offset-4 hover:text-white"
              >
                https://pulseport.in/
              </a>{' '}
              to experience touchless reception check-in, Digital Handbands, and continuous 24/7 wearable vitals tracking.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link to="/concierge" className="btn-ghost-dark">
              <span>Contact Us</span>
            </Link>
            <a
              href="https://pulseport.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-white-glow"
            >
              <span>Explore pulseport.in</span>
              <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      <NextPageCta
        nextNum="06"
        nextLabel="Architecture"
        title="Complete 24-Service System Architecture"
        description="Inspect the cryptographic data vault, connected platforms, and all 24 ecosystem modules."
        link="/architecture"
      />
    </div>
  );
}
