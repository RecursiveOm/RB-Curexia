import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { MUMBAI_HQ_INFO } from '../../data/ecosystemData.js';
import { submitContactInquiry } from '../../firebase/services.js';
import MaskedHeading from '../animations/MaskedHeading.jsx';

const CONCIERGE_PATHWAYS = [
  {
    id: 'demo',
    label: 'Hospital & Clinic Demo',
    mode: 'Hospital & Clinic Demo',
    title: 'Hospital & Clinic Deployment Briefing',
    options: [
      'Full Panacea OS + CureNEST Hospital & Ward Suite',
      'Clinical Mode, Digital Pad e-Rx & Labonix Gateway',
      'Biometric ID Scanners, Wristbands & 24/7 Medicore Wearables',
      'Pharmixo GPS Pharmacy Dispatch & Plugins Social Network'
    ],
    submitText: 'Request Private Briefing →'
  },
  {
    id: 'seminar',
    label: 'Healthcare Seminars',
    mode: 'Healthcare Seminars',
    title: 'Complimentary Healthcare Tech Seminars',
    options: [
      'AI-Driven Clinical Decision Support & EHR Modernization (Free Seminar)',
      'Smart Ward Automation: CureNEST & Wearable Telemetry Deployment',
      'Cryptographic Health Data Security & DISHA/HIPAA Compliance',
      'Virtual Clinic Integration & Remote Specialist Consultation'
    ],
    submitText: 'Reserve Free Seminar Seat →'
  },
  {
    id: 'internship',
    label: 'Internship Applications',
    mode: 'Internship Applications',
    title: 'RBCurexia Healthcare Innovation Fellowships',
    options: [
      'Track 1: Full-Stack Clinical Web & Mobile Engineering (Panacea OS)',
      'Track 2: AI & Clinical Intelligence Algorithms (Diagnostic ML)',
      'Track 3: Biomedical IoT Firmware & Wearable Sensor Integration',
      'Track 4: Hospital Operations, Clinical Outreach & Field Deployment'
    ],
    submitText: 'Submit Internship Application →'
  }
];

export default function ConciergeSection() {
  const [pathway, setPathway] = useState(CONCIERGE_PATHWAYS[0]);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [organization, setOrganization] = useState('');
  const [selection, setSelection] = useState(CONCIERGE_PATHWAYS[0].options[0]);
  const [notes, setNotes] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const submitLockRef = useRef(false);
  const formRef = useRef(null);

  const handleSelectPathway = (next) => {
    setPathway(next);
    setSelection(next.options[0]);
    setFeedback(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (honeypot || submitLockRef.current) return;

    const cleanName = name.trim();
    const cleanContact = contact.trim();
    const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanContact);
    const looksLikePhone = /^[+()\d\s.-]{7,20}$/.test(cleanContact);

    if (cleanName.length < 2 || (!looksLikeEmail && !looksLikePhone)) {
      setFeedback({
        success: false,
        retryable: false,
        message: 'Please provide your name (at least 2 characters) and a valid phone number or official email address.'
      });
      return;
    }

    submitLockRef.current = true;
    setSubmitting(true);
    setFeedback(null);

    try {
      const res = await submitContactInquiry({
        name: cleanName,
        contact: cleanContact,
        organization: organization.trim(),
        mode: pathway.mode,
        selection,
        notes: notes.trim(),
        pageUrl: typeof window !== 'undefined' ? window.location.href : ''
      });

      setFeedback({
        success: true,
        retryable: false,
        message: `✓ Thank you, ${cleanName}. Your inquiry is securely saved (Ref: ${res?.referenceId || 'CONFIRMED'}). Our Mumbai clinical desk will contact you shortly.`
      });
      setName('');
      setContact('');
      setOrganization('');
      setNotes('');
    } catch (err) {
      setFeedback({
        success: false,
        retryable: true,
        message: err?.message?.includes('Firebase')
          ? 'The online contact form is temporarily unavailable.'
          : 'We could not send your inquiry right now (your entered details were kept).'
      });
    } finally {
      submitLockRef.current = false;
      setSubmitting(false);
    }
  };

  return (
    <section
      id="act-concierge"
      className="relative z-20 py-20 px-5 sm:px-10"
    >
      <div className="max-w-[1260px] mx-auto">
        <div className="rounded-[2.5rem] bg-gradient-to-br from-[#6D28D9] via-[#A21CAF] to-[#D946EF] p-7 sm:p-12 shadow-[0_30px_90px_rgba(217,70,239,0.4)] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center reveal-scale">
          {/* Left Column (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-white font-mono text-[10px] uppercase tracking-widest">
              06 · CONTACT US · MUMBAI HQ
            </span>
            <MaskedHeading
              as="h2"
              title="Ready to bring your hospital into"
              highlight="one pulse?"
              highlightClass="text-amber-200"
              className="font-display font-bold text-3xl sm:text-5xl text-white leading-tight"
            />
            <p className="text-sm sm:text-base text-white/85 leading-relaxed">
              Whether you are deploying Panacea &amp; CureNEST across a hospital network, inquiring about free healthcare tech seminars, or applying for internships, our Mumbai &amp; Pune team is ready to collaborate.
            </p>
            <div className="pt-2 space-y-2">
              <p className="font-mono text-xs text-amber-100">
                {MUMBAI_HQ_INFO.phone} · {MUMBAI_HQ_INFO.email}
              </p>
              <Link
                to="/concierge"
                className="inline-flex items-center gap-2 text-xs font-semibold text-white underline underline-offset-4 hover:text-amber-200 transition-colors"
              >
                <span>Open Full Contact Us &amp; Campus Directory</span>
                <span>→</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Dark-Glass Form Card (7 cols) */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="lg:col-span-7 bg-[#110422]/95 backdrop-blur-xl rounded-3xl p-6 sm:p-8 space-y-4 border border-white/15 shadow-2xl"
            noValidate
          >
            <input
              type="text"
              name="website"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{ position: 'absolute', left: '-10000px', width: '1px', height: '1px', overflow: 'hidden' }}
            />

            {/* Segmented Pathway Pills */}
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Engagement Pathway">
              {CONCIERGE_PATHWAYS.map((p) => {
                const active = pathway.id === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectPathway(p)}
                    className={`px-3.5 py-2 rounded-full text-[11px] font-semibold cursor-pointer transition-all ${active
                      ? 'bg-white text-[#120724] shadow-md'
                      : 'bg-white/10 text-purple-100 hover:bg-white/15'
                      }`}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>

            <p className="font-mono text-[11px] text-fuchsia-200">
              {pathway.title}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label
                  htmlFor="overview-c-name"
                  className="block font-mono text-[10px] uppercase tracking-wider text-purple-200/80 mb-1.5"
                >
                  Full Name / Clinician Title *
                </label>
                <input
                  id="overview-c-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Dr. Ayush Sharma"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.06] border border-white/15 text-base sm:text-sm text-white placeholder-purple-200/45 focus:outline-none focus:border-fuchsia-400"
                />
              </div>

              <div>
                <label
                  htmlFor="overview-c-contact"
                  className="block font-mono text-[10px] uppercase tracking-wider text-purple-200/80 mb-1.5"
                >
                  Phone (+91) or Official Email *
                </label>
                <input
                  id="overview-c-contact"
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="+91 99879 XXXXX / doctor@hospital.in"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.06] border border-white/15 text-base sm:text-sm text-white placeholder-purple-200/45 focus:outline-none focus:border-fuchsia-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label
                  htmlFor="overview-c-org"
                  className="block font-mono text-[10px] uppercase tracking-wider text-purple-200/80 mb-1.5"
                >
                  Hospital / Institution / College
                </label>
                <input
                  id="overview-c-org"
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="Evershine Multi-Specialty Hospital"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.06] border border-white/15 text-base sm:text-sm text-white placeholder-purple-200/45 focus:outline-none focus:border-fuchsia-400"
                />
              </div>

              <div>
                <label
                  htmlFor="overview-c-select"
                  className="block font-mono text-[10px] uppercase tracking-wider text-purple-200/80 mb-1.5"
                >
                  Select Program / Track *
                </label>
                <select
                  id="overview-c-select"
                  value={selection}
                  onChange={(e) => setSelection(e.target.value)}
                  className="custom-select w-full px-4 py-3 rounded-xl bg-[#190831] border border-white/15 text-base sm:text-sm text-white focus:outline-none focus:border-fuchsia-400"
                >
                  {pathway.options.map((opt) => (
                    <option key={opt} value={opt} className="bg-[#140626] text-white">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="overview-c-notes"
                className="block font-mono text-[10px] uppercase tracking-wider text-purple-200/80 mb-1.5"
              >
                Inquiry Notes / Clinical Requirements
              </label>
              <textarea
                id="overview-c-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share ward bed capacity, specialty focus, or inquiry notes..."
                className="w-full px-4 py-2.5 rounded-xl bg-white/[0.06] border border-white/15 text-base sm:text-sm text-white placeholder-purple-200/45 focus:outline-none focus:border-fuchsia-400"
              />
            </div>

            {feedback && (
              <div
                role="status"
                aria-live="polite"
                className={`text-xs font-mono rounded-xl p-3.5 border space-y-2 ${feedback.success
                  ? 'text-emerald-300 bg-emerald-950/60 border-emerald-400/35'
                  : 'text-rose-200 bg-rose-950/60 border-rose-400/35'
                  }`}
              >
                <p>{feedback.message}</p>
                {!feedback.success && (
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    {feedback.retryable && (
                      <button
                        type="button"
                        onClick={() => formRef.current?.requestSubmit()}
                        className="px-3 py-1 rounded-full bg-white text-[#120724] font-semibold hover:bg-fuchsia-100 cursor-pointer"
                      >
                        Retry Submission
                      </button>
                    )}
                    <a href="tel:+919987976863" className="underline underline-offset-4 text-amber-200 hover:text-white">
                      Call +91 9987976863
                    </a>
                    <a href="mailto:support@rbcurexia.com" className="underline underline-offset-4 text-fuchsia-200 hover:text-white">
                      Email Support
                    </a>
                  </div>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="btn-white-glow w-full py-3.5 disabled:opacity-50"
            >
              {submitting ? 'Transmitting Securely...' : pathway.submitText}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
