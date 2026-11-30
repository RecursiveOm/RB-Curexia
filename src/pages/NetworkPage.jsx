import { useState } from 'react';
import PageHero from '../components/ui/PageHero.jsx';
import NextPageCta from '../components/ui/NextPageCta.jsx';
import NetworkTopology3D from '../components/3d/NetworkTopology3D.jsx';
import MaskedHeading from '../components/animations/MaskedHeading.jsx';

const CLINICAL_ROUNDS = [
  {
    id: 'r1',
    clan: 'Cardiology Clan',
    author: 'Dr. Farrukh · Senior Cardiologist (Golden Tick Verified)',
    location: 'South Mumbai · 12 mins ago',
    title: '60s Case Round: Rapid Door-to-Balloon ECG Triage via PulsePort & Panacea',
    summary:
      'Reviewing a 54M acute inferior STEMI presentation where wearable pre-hospital single-lead ECG synced cleanly into the Panacea catheterization cockpit.',
    pollQuestion: 'Preferred post-stent telemetry alert window for high-risk outpatients?',
    pollOptions: [
      { label: 'Continuous 7-day Medicore rhythm stream', baseVotes: 48 },
      { label: 'Automated threshold escalation on SpO2 < 93%', baseVotes: 31 },
      { label: 'Combined Panacea + Plugins on-call ping', baseVotes: 62 }
    ]
  },
  {
    id: 'r2',
    clan: 'Surgical Clan',
    author: 'Dr. Abdul K. · Chief of Surgery (Golden Tick Verified)',
    location: 'Andheri West · 42 mins ago',
    title: 'Multidisciplinary Surgical Board: Pre-Op Clearance & Encrypted Case Handoff',
    summary:
      'Step-by-step surgical readiness briefing sharing lab trends from Labonix and anesthesia allergy checks directly inside our restricted hospital clan.',
    pollQuestion: 'Biggest bottleneck eliminated by encrypted Plugins Social referrals?',
    pollOptions: [
      { label: 'Eliminating WhatsApp screenshots of PDFs', baseVotes: 74 },
      { label: 'Live view of patient drug allergy ledger', baseVotes: 45 },
      { label: 'Instant post-op follow-up handback', baseVotes: 53 }
    ]
  },
  {
    id: 'r3',
    clan: 'Research Clan',
    author: 'Dr. Nina T. · Clinical Research Lead (Golden Tick Verified)',
    location: 'Bandra Kurla Complex · 1 hr ago',
    title: 'Scriptorium & Research Copilot: Weekly Glycemic & Hypertension Guideline Digest',
    summary:
      'Co-authored multi-clinic treatment protocol summarized from latest peer-reviewed trials and saved directly into member doctors’ Scriptorium libraries.',
    pollQuestion: 'Which Research Copilot workflow saves your practice the most time?',
    pollOptions: [
      { label: 'Summarizing new journal guidelines in 30s', baseVotes: 58 },
      { label: 'Saving clinic protocols inside Scriptorium', baseVotes: 41 },
      { label: 'Comparing anonymous cohort biomarker outcomes', baseVotes: 37 }
    ]
  }
];

const FEATURE_PILLARS = [
  {
    num: '01',
    eyebrow: 'DOORS VERIFIED · ZERO NOISE',
    title: 'Doctor-Only Credential Verification',
    lead: 'Unlike noisy public social platforms, every profile on Plugins Social undergoes medical registration and institutional verification.',
    points: [
      'Golden Tick verification tied to active MCI/NMC practitioner credentials',
      'Private specialty-only channels protected from unverified public posts or spam',
      'Clean institutional directory across clinics, multi-specialty hospitals & teaching hubs'
    ],
    tag: 'plugins.social · Verified Directory'
  },
  {
    num: '02',
    eyebrow: 'SPECIALTY CLANS & 60s ROUNDS',
    title: 'Peer Case Discussions & Live Medical Polls',
    lead: 'Doctors share concise 60-second clinical case videos, imaging panels, and real-time diagnostic polls with fellow specialists.',
    points: [
      'Dedicated channels for Cardiology, Surgery, Orthopedics, Pediatrics & Critical Care',
      'Structured case threads capturing symptoms, lab values, and outcome follow-ups',
      'Rapid peer second-opinions when managing rare or complex presentations'
    ],
    tag: 'plugins.social · Specialty Clans'
  },
  {
    num: '03',
    eyebrow: 'SCRIPTORIUM & RESEARCH COPILOT',
    title: 'AI Literature Synthesizer & Protocol Library',
    lead: 'Stay current without reading hundreds of pages every evening—author clinical guides, save vetted research, and share updates with your team.',
    points: [
      'Research Copilot distills newly published journals into crisp chairside takeaways',
      'Scriptorium builds your personal indexed library of treatment SOPs & teaching cases',
      'Publish case write-ups and collaborate on multi-center clinical studies'
    ],
    tag: 'plugins.social · Scriptorium AI'
  },
  {
    num: '04',
    eyebrow: 'ENCRYPTED REFERRAL PIPELINE',
    title: 'Seamless Specialist & Hospital Transfers',
    lead: 'Stop forwarding blurry phone photos of patient charts. Transfer complete EHR history securely from Panacea directly to the receiving specialist.',
    points: [
      'One-click patient transfer carrying longitudinal history, Labonix reports & e-Rx',
      'Closed-loop referral status updates back to the referring family physician',
      'Direct coordination between OPD practitioners and CureNEST inpatient consultants'
    ],
    tag: 'Connected to: Panacea & CureNEST'
  }
];

const COMPARE_ROWS = [
  {
    area: 'Doctor Collaboration',
    publicApps: 'Mixed chat groups with blurry images & lost case messages',
    pluginsWay: 'Organized specialty clans & structured 60s clinical rounds'
  },
  {
    area: 'Member Privacy',
    publicApps: 'Unverified public accounts & frequent non-clinical chatter',
    pluginsWay: 'Strict Golden-Tick verified clinician-only membership'
  },
  {
    area: 'Specialist Referrals',
    publicApps: 'Re-typing patient histories and chasing discharged updates',
    pluginsWay: 'Encrypted EHR + lab chart handoff straight from Panacea'
  },
  {
    area: 'Medical Literature',
    publicApps: 'Bookmarks scattered across browsers and messaging threads',
    pluginsWay: 'Scriptorium protocol vault & AI Research Copilot summaries'
  }
];

const NETWORK_FAQS = [
  {
    q: 'Who is allowed inside Plugins Social (plugins.social)?',
    a: 'Only verified physicians, surgeons, medical researchers, and credentialed clinical institutions. Every applicant passes credential verification before receiving a Golden Tick profile.'
  },
  {
    q: 'How does Plugins Social connect directly with Panacea?',
    a: 'Doctors working inside Panacea can refer a patient to a specialist clan with one tap—encrypting the patient’s approved report trends and e-Rx history rather than sending manual screenshots.'
  },
  {
    q: 'What is the difference between Scriptorium and Research Copilot?',
    a: 'Research Copilot helps summarize medical journals and clinical trial insights cleanly, while Scriptorium acts as your personal organized library of treatment guidelines and teaching cases.'
  },
  {
    q: 'Can regional hospitals create private internal clans?',
    a: 'Yes. Multi-specialty hospitals and teaching colleges can host verified inter-departmental channels for tumor boards, mortality reviews, and grand rounds.'
  }
];

export default function NetworkPage() {
  const [selectedClan, setSelectedClan] = useState('All Clans');
  const [selectedRoundId, setSelectedRoundId] = useState(CLINICAL_ROUNDS[0].id);
  const [votedOptions, setVotedOptions] = useState({});
  const [pillarIdx, setPillarIdx] = useState(0);

  const clans = ['All Clans', 'Cardiology Clan', 'Surgical Clan', 'Research Clan'];
  const visibleRounds =
    selectedClan === 'All Clans'
      ? CLINICAL_ROUNDS
      : CLINICAL_ROUNDS.filter((r) => r.clan === selectedClan);

  const activeRound =
    visibleRounds.find((r) => r.id === selectedRoundId) || visibleRounds[0];
  const activePillar = FEATURE_PILLARS[pillarIdx];

  const handleVote = (roundId, optionIdx) => {
    setVotedOptions((prev) => ({ ...prev, [roundId]: optionIdx }));
  };

  return (
    <div className="w-full relative z-10 flex flex-col" id="act-network">
      {/* 1. Network Hero with Enlarged SVG */}
      <PageHero
        eyebrowNum="07"
        eyebrowText="DOCTORS-ONLY CLINICAL NETWORK"
        title="Plugins Social: Where Verified Doctors"
        highlight="Think & Refer Together."
        description="A private clinical community at plugins.social uniting verified physicians, surgeons, and partner hospitals—for 60-second case rounds, Research Copilot digests, Scriptorium libraries, and encrypted patient referrals."
        primaryCtaText="Explore plugins.social"
        primaryCtaLink="https://plugins.social/"
        secondaryCtaText="Try Live Clinical Feed"
        secondaryCtaLink="#plugins-live-feed"
        liveUrl="https://plugins.social/"
        liveUrlLabel="Visit Plugins Social · plugins.social"
        pageId="network"
      />

      {/* 2. Dark Two-Pane Interactive Workbench: Live Clinical Rounds & Consensus Polls (Non-Card Split Layout) */}
      <section className="relative z-10 w-full py-12 px-5 sm:px-10 lg:px-14" id="plugins-live-feed">
        <div className="w-full max-w-[1320px] mx-auto rounded-[2rem] border border-fuchsia-400/25 bg-[#0F041D] overflow-hidden shadow-2xl">
          {/* Header Strip */}
          <div className="px-6 sm:px-9 py-6 border-b border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-[#140626]/70">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-fuchsia-300 font-semibold">
                  LIVE PLUGINS.SOCIAL CASE STREAM &amp; PEER POLLS
                </span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
                Explore Specialty Clans &amp; 60s Clinical Rounds
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {clans.map((clan) => (
                <button
                  key={clan}
                  type="button"
                  onClick={() => {
                    setSelectedClan(clan);
                    const first =
                      clan === 'All Clans'
                        ? CLINICAL_ROUNDS[0]
                        : CLINICAL_ROUNDS.find((r) => r.clan === clan);
                    if (first) setSelectedRoundId(first.id);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                    selectedClan === clan
                      ? 'bg-gradient-to-r from-purple-600 to-fuchsia-500 text-white border-fuchsia-300/40'
                      : 'bg-white/[0.04] text-purple-200 border-white/15 hover:text-white'
                  }`}
                >
                  {clan}
                </button>
              ))}
            </div>
          </div>

          {/* Asymmetric Split Workspace */}
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            {/* Left Thread Selector Rail */}
            <div className="lg:col-span-5 divide-y divide-white/10">
              {visibleRounds.map((round) => {
                const selected = activeRound?.id === round.id;
                return (
                  <button
                    key={round.id}
                    type="button"
                    onClick={() => setSelectedRoundId(round.id)}
                    className={`w-full text-left p-6 transition-colors cursor-pointer space-y-2 border-l-4 ${
                      selected
                        ? 'bg-[#1D0B38]/85 border-fuchsia-400'
                        : 'hover:bg-white/[0.03] border-transparent'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-amber-200 font-semibold">
                        {round.clan}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 font-mono text-[9px] text-emerald-300">
                        GOLDEN TICK ✓
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-base sm:text-lg text-white leading-snug">
                      {round.title}
                    </h3>
                    <p className="text-xs text-purple-200/70">
                      {round.author} · <span className="font-mono">{round.location}</span>
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Right Interactive Case Discussion & Live Consensus Poll */}
            {activeRound && (
              <div className="lg:col-span-7 p-6 sm:p-9 space-y-6 bg-[#130526]/45">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-cyan-300 block">
                      {activeRound.clan} · VERIFIED DISCUSSION
                    </span>
                    <p className="text-xs text-purple-200/80 mt-0.5">{activeRound.author}</p>
                  </div>
                  <a
                    href="https://plugins.social/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-1.5 rounded-full bg-white/[0.07] border border-white/15 text-xs font-mono text-fuchsia-200 hover:text-white hover:border-fuchsia-400 transition-colors"
                  >
                    Open Thread on plugins.social ↗
                  </a>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display font-bold text-2xl text-white">
                    {activeRound.title}
                  </h3>
                  <p className="text-sm text-purple-100/80 leading-relaxed">
                    {activeRound.summary}
                  </p>
                </div>

                {/* Live Interactive Clinician Poll */}
                <div className="p-5 rounded-2xl bg-[#090212] border border-purple-400/25 space-y-3.5">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-amber-200 block">
                    CLINICAL PEER POLL · CLICK TO VOTE
                  </span>
                  <p className="font-display font-semibold text-sm text-white">
                    {activeRound.pollQuestion}
                  </p>

                  <div className="space-y-2">
                    {(() => {
                      const userChoice = votedOptions[activeRound.id];
                      const totalVotes =
                        activeRound.pollOptions.reduce((sum, o) => sum + o.baseVotes, 0) +
                        (userChoice !== undefined ? 1 : 0);

                      return activeRound.pollOptions.map((opt, idx) => {
                        const votes = opt.baseVotes + (userChoice === idx ? 1 : 0);
                        const pct = Math.round((votes / totalVotes) * 100);
                        const chosen = userChoice === idx;

                        return (
                          <button
                            key={opt.label}
                            type="button"
                            onClick={() => handleVote(activeRound.id, idx)}
                            className={`relative w-full text-left px-4 py-2.5 rounded-xl border overflow-hidden transition-all cursor-pointer flex items-center justify-between gap-3 ${
                              chosen
                                ? 'border-fuchsia-400 bg-fuchsia-950/50 text-white'
                                : 'border-white/10 bg-white/[0.03] text-purple-100 hover:border-purple-400/40'
                            }`}
                          >
                            <div
                              className="absolute inset-y-0 left-0 bg-gradient-to-r from-purple-600/25 to-fuchsia-500/20 pointer-events-none transition-all duration-300"
                              style={{ width: `${pct}%` }}
                            />
                            <span className="relative z-10 text-xs sm:text-sm font-medium">
                              {chosen ? '✓ ' : ''}
                              {opt.label}
                            </span>
                            <span className="relative z-10 font-mono text-xs text-amber-200 shrink-0">
                              {pct}%
                            </span>
                          </button>
                        );
                      });
                    })()}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. Interactive Network Topology Constellation Radar */}
      <section className="relative z-10 w-full py-20 px-5 sm:px-10 lg:px-14" id="network-topology">
        <div className="w-full max-w-[1300px] mx-auto space-y-12">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-mono tracking-widest uppercase text-fuchsia-300 block font-semibold">
              PLUGINS SOCIAL · VERIFIED MEDICAL NETWORK
            </span>
            <MaskedHeading
              as="h2"
              title="Interactive Specialist"
              highlight="Constellation."
              className="font-display font-bold text-3xl sm:text-5xl text-white"
            />
            <p className="text-sm sm:text-base text-purple-100/75 leading-relaxed">
              Filter by medical specialty clan or click any physician node to inspect verified credentials, published protocols, and active hospital referral links.
            </p>
          </div>

          <div className="reveal">
            <NetworkTopology3D />
          </div>
        </div>
      </section>

      {/* 4. Lavender-White Split-Rail Platform Explorer (Non-Card Editorial Index + Details Panel) */}
      <section className="relative z-10 bg-[#F8F6FF] text-[#120724] rounded-[2.5rem] sm:rounded-[3.5rem] mx-2 sm:mx-5 my-4 px-6 sm:px-12 lg:px-16 py-20 sm:py-24">
        <div className="w-full max-w-[1260px] mx-auto space-y-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-mono tracking-widest uppercase text-purple-700 block font-semibold">
                BUILT FOR MODERN CLINICIANS
              </span>
              <MaskedHeading
                as="h2"
                title="Peer Knowledge, AI Literature &"
                highlight="Verified Referrals."
                highlightClass="grad-serif-light"
                className="font-display font-bold text-3xl sm:text-5xl text-[#120724]"
              />
            </div>
            <p className="text-sm text-slate-600 max-w-md leading-relaxed">
              Explore what makes Plugins Social fundamentally different from general consumer groups or messaging threads.
            </p>
          </div>

          {/* Hairline-Divided Telemetry Ribbon */}
          <div className="border-y border-purple-200/80 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-purple-200/80 reveal-stagger">
            {[
              { val: 'Golden Tick', label: 'Credential-Verified Doctors Only' },
              { val: '60s Rounds', label: 'Clinical Video & Case Polls' },
              { val: 'Scriptorium', label: 'AI Summaries & Shared Protocols' },
              { val: 'AES-256', label: 'Encrypted Patient EHR Transfers' }
            ].map((item) => (
              <div key={item.val} className="py-6 px-4 sm:px-6 first:pl-0">
                <span className="font-display font-bold text-2xl sm:text-3xl grad-serif-light">
                  {item.val}
                </span>
                <p className="text-xs text-slate-600 mt-1.5 font-medium">{item.label}</p>
              </div>
            ))}
          </div>

          {/* Split-Rail Interactive Spec Explorer */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 divide-y divide-purple-200/80 border-b border-purple-200/80">
              {FEATURE_PILLARS.map((item, idx) => {
                const active = idx === pillarIdx;
                return (
                  <button
                    key={item.num}
                    type="button"
                    onClick={() => setPillarIdx(idx)}
                    className={`w-full text-left py-5 px-3 flex items-start justify-between gap-4 transition-all cursor-pointer border-l-4 ${
                      active
                        ? 'border-fuchsia-600 bg-white/85 pl-5'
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

            <div className="lg:col-span-7 bg-[#140626] text-white rounded-3xl p-8 sm:p-10 space-y-6 shadow-2xl border border-purple-400/20">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <span className="font-mono text-xs uppercase tracking-widest text-fuchsia-300 font-semibold">
                  PILLAR {activePillar.num} · {activePillar.eyebrow}
                </span>
                <span className="font-mono text-[10px] px-3 py-1 rounded-full bg-white/[0.08] text-amber-200">
                  {activePillar.tag}
                </span>
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
                {activePillar.title}
              </h3>
              <p className="text-sm sm:text-base text-purple-100/80 leading-relaxed">
                {activePillar.lead}
              </p>
              <ul className="space-y-3 pt-2 border-t border-white/10">
                {activePillar.points.map((pt) => (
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

          {/* Comparison Matrix + Hairline FAQ */}
          <div className="space-y-12 pt-6 border-t border-purple-200/80">
            <div className="overflow-hidden rounded-3xl border border-purple-200 bg-white shadow-sm reveal-wipe">
              <div className="hidden md:grid grid-cols-12 px-6 py-4 bg-purple-50/90 border-b border-purple-200 font-mono text-[11px] uppercase tracking-wider text-purple-800 font-semibold">
                <span className="col-span-3">Workflow Area</span>
                <span className="col-span-4 text-slate-500">Informal Chat Groups</span>
                <span className="col-span-5 text-purple-900">Plugins Social Network</span>
              </div>
              <div className="divide-y divide-purple-100">
                {COMPARE_ROWS.map((row) => (
                  <div key={row.area} className="grid grid-cols-1 md:grid-cols-12 gap-3 px-6 py-5 items-center">
                    <div className="md:col-span-3 font-display font-bold text-base text-[#120724]">
                      {row.area}
                    </div>
                    <div className="md:col-span-4 flex items-start gap-2 text-xs sm:text-sm text-slate-500">
                      <span className="text-rose-500 font-bold shrink-0">✕</span>
                      <span>{row.publicApps}</span>
                    </div>
                    <div className="md:col-span-5 flex items-start gap-2 text-xs sm:text-sm font-medium text-[#120724]">
                      <span className="text-emerald-600 font-bold shrink-0">✓</span>
                      <span>{row.pluginsWay}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4 space-y-2">
                <span className="text-xs font-mono tracking-widest uppercase text-purple-700 font-semibold block">
                  NETWORK QUESTIONS
                </span>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#120724]">
                  Verification, Referrals &amp; Privacy
                </h3>
              </div>
              <div className="lg:col-span-8 divide-y divide-purple-200/80 border-b border-purple-200/80">
                {NETWORK_FAQS.map((item) => (
                  <details key={item.q} name="plugins-faq" className="group py-4 cursor-pointer">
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
        </div>
      </section>

      {/* Live Production Plugins Social Network Portal */}
      <section className="relative z-10 w-full py-10 px-5 sm:px-10 lg:px-14">
        <div className="w-full max-w-[1300px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8 p-8 sm:p-12 rounded-[2.5rem] bg-gradient-to-br from-[#6D28D9] via-[#A21CAF] to-[#D946EF] shadow-[0_28px_80px_rgba(217,70,239,0.38)] reveal-scale">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-300 animate-ping" />
              <span className="text-[10px] font-mono tracking-widest uppercase text-amber-100 font-semibold">
                LIVE PRODUCTION CLINICIAN NETWORK
              </span>
            </div>
            <h3 className="font-display font-bold text-2xl sm:text-4xl text-white">
              Ready to explore{' '}
              <span className="text-amber-200">
                Plugins Social in detail?
              </span>
            </h3>
            <p className="text-sm text-white/90 max-w-xl leading-relaxed">
              Visit the verified doctors-only medical network directly at{' '}
              <a
                href="https://plugins.social/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-200 font-mono underline underline-offset-4 hover:text-white"
              >
                https://plugins.social/
              </a>{' '}
              to connect across specialty clans, inspect 60-second clinical rounds, and coordinate inter-hospital referrals.
            </p>
          </div>
          <a
            href="https://plugins.social/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-white-glow shrink-0"
          >
            <span>Explore plugins.social</span>
            <span>↗</span>
          </a>
        </div>
      </section>

      {/* Next Page CTA */}
      <NextPageCta
        nextNum="08"
        nextLabel="Contact Us"
        title="Contact Us &amp; Mumbai HQ"
        description="Schedule a private hospital deployment walkthrough, apply for internships, or sign up for free institutional healthcare tech seminars."
        link="/concierge"
      />
    </div>
  );
}
