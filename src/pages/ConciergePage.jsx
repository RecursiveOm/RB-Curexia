import { useRef, useState } from 'react';
import PageHero from '../components/ui/PageHero.jsx';
import MaskedHeading from '../components/animations/MaskedHeading.jsx';
import { MUMBAI_HQ_INFO } from '../data/ecosystemData.js';
import { submitContactInquiry, subscribeToNewsletter } from '../firebase/services.js';

const ENGAGEMENT_PATHWAYS = [
  {
    id: 'demo',
    label: 'Hospital & Clinic Demo',
    mode: 'Hospital & Clinic Demo',
    badge: 'ENTERPRISE & OPD',
    headline: 'Hospital & Clinic Deployment Briefing',
    desc: 'Schedule a private architectural walkthrough of Panacea’s Dashboard, CureNEST Ward OS, Digital Pad e-Rx, and cryptographic EHR integration.',
    programs: [
      'Full Panacea OS + CureNEST Hospital & Ward Deployment',
      'Panacea Clinic & Outpatient Cockpit (Stand-Alone)',
      'Labonix Laboratory Gateway & LIMS Bridge',
      'Pharmixo Pharmacy Dispensation Network'
    ],
    placeholderName: 'Dr. Ayush Sharma / Medical Superintendent',
    placeholderContact: '+91 99879 XXXXX / doctor@hospital.in',
    placeholderInst: 'Evershine Multi-Specialty Hospital, Mumbai',
    placeholderNotes: 'Share your ward bed capacity, specialty focus, or current EHR infrastructure...'
  },
  {
    id: 'seminar',
    label: 'Healthcare Seminars',
    mode: 'Healthcare Seminars',
    badge: 'EDUCATIONAL WORKSHOPS',
    headline: 'Complimentary Healthcare Tech Seminars',
    desc: 'Invite our engineering and clinical teams to conduct free hands-on technology workshops on AI diagnostics, electronic prescription standards, and cybersecurity in modern medicine.',
    programs: [
      'Digital Health Transformation & NABH EHR Compliance (90 mins)',
      'AI in Chairside Diagnosis: Safety, Ethics & Limitations (2 hours)',
      'Modern Hospital Ward Telemetry & Nursing Automation (Half-Day)',
      'Medical Student & Resident Orientation to Health-Tech (Custom)'
    ],
    placeholderName: 'Dean / Academic Coordinator / HOD',
    placeholderContact: '+91 98200 XXXXX / academics@medicalcollege.edu',
    placeholderInst: 'Government / Private Medical College & Hospital',
    placeholderNotes: 'Proposed seminar dates, estimated attendee count, and desired clinical focus areas...'
  },
  {
    id: 'internship',
    label: 'Internship Applications',
    mode: 'Internship Applications',
    badge: 'ACADEMIC & R&D FELLOWSHIPS',
    headline: 'RBCurexia Healthcare Technology Fellowships',
    desc: 'Join our research, engineering, and medical informatics teams in Mumbai. Open to medical students, biomedical engineering graduates, and full-stack software engineers.',
    programs: [
      'Clinical Informatics & Medical Ontologies Track',
      'Full-Stack Healthcare Software Engineering Track',
      'Biomedical Wearable Telemetry & Firmware Track',
      'Hospital Operations & Clinical Workflow Research Track'
    ],
    placeholderName: 'Candidate Full Name / Degree Specialization',
    placeholderContact: '+91 98190 XXXXX / candidate@university.edu',
    placeholderInst: 'Current College, University or Hospital Residency',
    placeholderNotes: 'Share your academic background, GitHub/portfolio links, and term availability...'
  }
];

export default function ConciergePage() {
  const [activePathway, setActivePathway] = useState(ENGAGEMENT_PATHWAYS[0]);

  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    organization: '',
    selection: ENGAGEMENT_PATHWAYS[0].programs[0],
    notes: '',
    honeypot: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitFeedback, setSubmitFeedback] = useState(null);

  const [nlEmail, setNlEmail] = useState('');
  const [nlConsent, setNlConsent] = useState(false);
  const [nlSubmitting, setNlSubmitting] = useState(false);
  const [nlFeedback, setNlFeedback] = useState(null);

  const conciergeLockRef = useRef(false);
  const nlLockRef = useRef(false);
  const conciergeFormRef = useRef(null);
  const nlFormRef = useRef(null);

  const handlePathwayChange = (pathway) => {
    setActivePathway(pathway);
    setFormData((prev) => ({
      ...prev,
      selection: pathway.programs[0]
    }));
    setSubmitFeedback(null);
  };

  const handleConciergeSubmit = async (e) => {
    e.preventDefault();
    if (formData.honeypot || conciergeLockRef.current) return;

    const cleanName = formData.name.trim();
    const cleanContact = formData.contact.trim();
    const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanContact);
    const looksLikePhone = /^[+()\d\s.-]{7,20}$/.test(cleanContact);

    if (cleanName.length < 2 || (!looksLikeEmail && !looksLikePhone)) {
      setSubmitFeedback({
        success: false,
        retryable: false,
        message: 'Please provide your name (at least 2 characters) and a valid phone number or official email address.'
      });
      return;
    }

    conciergeLockRef.current = true;
    setSubmitting(true);
    setSubmitFeedback(null);

    try {
      const res = await submitContactInquiry({
        name: cleanName,
        contact: cleanContact,
        organization: formData.organization.trim(),
        mode: activePathway.mode,
        selection: formData.selection,
        notes: formData.notes.trim(),
        pageUrl: typeof window !== 'undefined' ? window.location.href : ''
      });

      if (res?.success) {
        setSubmitFeedback({
          success: true,
          retryable: false,
          message: `✓ Thank you, ${cleanName}. Your inquiry has been securely saved to our database (ID: ${res.referenceId || 'CONFIRMED'}). Our Mumbai clinical team will contact you shortly.`
        });
        setFormData({
          name: '',
          contact: '',
          organization: '',
          selection: activePathway.programs[0],
          notes: '',
          honeypot: ''
        });
      } else {
        setSubmitFeedback({
          success: false,
          retryable: true,
          message: res?.message || 'Inquiry submission failed (your entered details were preserved).'
        });
      }
    } catch {
      setSubmitFeedback({
        success: false,
        retryable: true,
        message: 'Could not reach the inquiry service right now. Your entered details were preserved.'
      });
    } finally {
      conciergeLockRef.current = false;
      setSubmitting(false);
    }
  };

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (nlLockRef.current) return;

    const cleanEmail = nlEmail.trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail);
    if (!validEmail) {
      setNlFeedback({
        success: false,
        retryable: false,
        message: 'Please enter a valid email address.'
      });
      return;
    }
    if (!nlConsent) {
      setNlFeedback({
        success: false,
        retryable: false,
        message: 'Please check the mailing list consent box above to subscribe.'
      });
      return;
    }

    nlLockRef.current = true;
    setNlSubmitting(true);
    setNlFeedback(null);

    try {
      const res = await subscribeToNewsletter({ email: cleanEmail, source: 'concierge_page' });
      if (res?.success) {
        setNlFeedback({
          success: true,
          retryable: false,
          message: '✓ Subscribed to the RBCurexia Clinical Dispatch.'
        });
        setNlEmail('');
        setNlConsent(false);
      } else {
        setNlFeedback({
          success: false,
          retryable: true,
          message: res?.message || 'Subscription could not be completed.'
        });
      }
    } catch {
      setNlFeedback({
        success: false,
        retryable: true,
        message: 'Connection error while subscribing.'
      });
    } finally {
      nlLockRef.current = false;
      setNlSubmitting(false);
    }
  };

  return (
    <div className="w-full relative z-10 flex flex-col" id="act-concierge">
      {/* 1. Hero */}
      <PageHero
        eyebrowNum="08"
        eyebrowText="CONTACT US"
        title="Let's Build the Future of"
        highlight="Healthcare Together."
        description="Whether you are deploying Panacea & CureNEST across a hospital network, inquiring about our free expert-led healthcare technology seminars, or applying to our internship fellowships, our team in Mumbai is ready to collaborate."
        primaryCtaText="Select Engagement Pathway"
        primaryCtaLink="#concierge-form-section"
        secondaryCtaText="Contact Clinical Desk"
        secondaryCtaLink="#mumbai-hq-section"
        pageId="concierge"
      />

      {/* 2. Vibrant Purple-to-Magenta Executive Closing Card + HQ Directory */}
      <section className="relative z-10 w-full py-12 sm:py-16 px-5 sm:px-10 lg:px-14" id="concierge-form-section">
        <div className="w-full max-w-[1320px] mx-auto space-y-10">
          {/* Executive Gradient Card */}
          <div className="rounded-[2.5rem] bg-gradient-to-br from-[#6D28D9] via-[#A21CAF] to-[#D946EF] p-7 sm:p-12 shadow-[0_30px_90px_rgba(217,70,239,0.4)] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Info (5 cols) */}
            <div className="lg:col-span-5 space-y-6" id="mumbai-hq-section">
              <div className="space-y-3">
                <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-white font-mono text-[10px] uppercase tracking-widest">
                  CONTACT US · MUMBAI HQ
                </span>
                <MaskedHeading
                  as="h2"
                  title="Ready to bring your hospital into"
                  highlight="one pulse?"
                  highlightClass="text-amber-200"
                  className="font-display font-bold text-3xl sm:text-5xl text-white leading-tight"
                />
                <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                  Direct clinical briefings, institutional tech seminars, and engineering fellowships coordinated from our Mumbai and Pune offices.
                </p>
              </div>

              {/* Direct Clinical Desk Card */}
              <div className="p-5 rounded-2xl bg-[#110422]/85 backdrop-blur-xl border border-white/15 flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#1D0A38] border border-fuchsia-400/35 flex items-center justify-center shrink-0">
                  <img
                    src="/assets/rbcurexia-logo-sm.webp"
                    alt="RBCurexia Official Crest"
                    width="40"
                    height="27"
                    loading="lazy"
                    decoding="async"
                    className="w-10 h-auto object-contain"
                  />
                </div>
                <div>
                  <span className="text-[10px] font-mono tracking-widest uppercase text-amber-200 block">
                    DIRECT CLINICAL &amp; ENTERPRISE DESK
                  </span>
                  <p className="font-display text-xl text-white font-semibold mt-0.5">
                    {MUMBAI_HQ_INFO.phone}
                  </p>
                  <p className="text-xs text-fuchsia-200 font-mono">
                    {MUMBAI_HQ_INFO.email}
                  </p>
                </div>
              </div>

              {/* Newsletter Dispatch Box */}
              <div className="p-5 rounded-2xl bg-[#110422]/85 backdrop-blur-xl border border-white/15 space-y-3">
                <span className="text-[10px] font-mono tracking-widest uppercase text-fuchsia-300 block font-semibold">
                  NEWSLETTER DISPATCH
                </span>
                <h3 className="font-display text-base font-semibold text-white">
                  Subscribe to our newsletter · Don’t miss out
                </h3>
                <form ref={nlFormRef} onSubmit={handleNewsletterSubmit} id="newsletter-form" className="space-y-3" noValidate>
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    style={{ position: 'absolute', left: '-10000px', width: '1px', height: '1px', overflow: 'hidden' }}
                    aria-hidden="true"
                  />
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <label htmlFor="nl-email" className="sr-only">
                      Email address for newsletter
                    </label>
                    <input
                      id="nl-email"
                      type="email"
                      value={nlEmail}
                      onChange={(e) => setNlEmail(e.target.value)}
                      placeholder="Enter your email address*"
                      required
                      className="flex-1 px-4 py-2.5 rounded-xl bg-white/[0.06] border border-white/15 text-base sm:text-xs text-white placeholder-purple-200/50 focus:outline-none focus:border-fuchsia-400"
                    />
                    <button
                      type="submit"
                      disabled={nlSubmitting}
                      className="btn-white-glow py-2.5 px-6 text-xs shrink-0"
                    >
                      {nlSubmitting ? '...' : 'Join'}
                    </button>
                  </div>
                  <label htmlFor="nl-consent" className="flex items-center gap-2 cursor-pointer text-[11px] text-purple-100/80">
                    <input
                      id="nl-consent"
                      type="checkbox"
                      checked={nlConsent}
                      onChange={(e) => setNlConsent(e.target.checked)}
                      required
                      className="rb-checkbox"
                    />
                    <span>I want to subscribe to your mailing list.</span>
                  </label>
                  {nlFeedback && (
                    <div
                      id="nl-feedback"
                      role="status"
                      aria-live="polite"
                      className={`text-xs pt-1 font-mono space-y-1.5 ${nlFeedback.success ? 'text-emerald-300' : 'text-rose-200'}`}
                    >
                      <p>{nlFeedback.message}</p>
                      {nlFeedback.retryable && (
                        <button
                          type="button"
                          onClick={() => nlFormRef.current?.requestSubmit()}
                          className="px-3 py-1 rounded-full bg-white text-[#120724] font-semibold hover:bg-fuchsia-100 cursor-pointer"
                        >
                          Retry Join
                        </button>
                      )}
                    </div>
                  )}
                </form>
              </div>
            </div>

            {/* Right Form (7 cols) */}
            <div className="lg:col-span-7 p-6 sm:p-9 rounded-3xl bg-[#110422]/95 backdrop-blur-xl border border-white/15 shadow-2xl space-y-5">
              <div>
                <span className="text-[10px] font-mono tracking-widest uppercase text-fuchsia-300 block mb-2.5 font-semibold">
                  SELECT ENGAGEMENT PATHWAY
                </span>

                {/* Segmented Pathway Pills */}
                <div className="flex flex-wrap gap-2" role="tablist" aria-label="Engagement Pathways">
                  {ENGAGEMENT_PATHWAYS.map((pathway) => {
                    const isSelected = activePathway.id === pathway.id;
                    return (
                      <button
                        key={pathway.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => handlePathwayChange(pathway)}
                        className={`concierge-tab-btn px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${isSelected
                          ? 'bg-white text-[#120724] shadow-lg'
                          : 'bg-white/10 text-purple-100 hover:bg-white/15'
                          }`}
                      >
                        {pathway.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Pathway Description Card */}
              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 space-y-1">
                <span className="text-[10px] font-mono tracking-widest uppercase text-amber-200">
                  {activePathway.badge}
                </span>
                <h3 className="font-display text-base font-bold text-white">
                  {activePathway.headline}
                </h3>
                <p className="text-xs text-purple-100/75 leading-relaxed">
                  {activePathway.desc}
                </p>
              </div>

              <form ref={conciergeFormRef} onSubmit={handleConciergeSubmit} id="concierge-form" className="space-y-4" noValidate>
                <input
                  type="text"
                  name="website"
                  value={formData.honeypot}
                  onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                  tabIndex={-1}
                  autoComplete="off"
                  style={{ position: 'absolute', left: '-10000px', width: '1px', height: '1px', overflow: 'hidden' }}
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="concierge-name"
                      className="block text-[10px] font-mono uppercase tracking-wider text-purple-200/85"
                    >
                      Full Name / Clinician Title *
                    </label>
                    <input
                      id="concierge-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={activePathway.placeholderName}
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.06] border border-white/15 text-base sm:text-sm text-white placeholder-purple-200/45 focus:outline-none focus:border-fuchsia-400"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="concierge-contact"
                      className="block text-[10px] font-mono uppercase tracking-wider text-purple-200/85"
                    >
                      Phone (+91) or Official Email *
                    </label>
                    <input
                      id="concierge-contact"
                      type="text"
                      required
                      value={formData.contact}
                      onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                      placeholder={activePathway.placeholderContact}
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.06] border border-white/15 text-base sm:text-sm text-white placeholder-purple-200/45 focus:outline-none focus:border-fuchsia-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="concierge-organization"
                      className="block text-[10px] font-mono uppercase tracking-wider text-purple-200/85"
                    >
                      Hospital / Institution / University
                    </label>
                    <input
                      id="concierge-organization"
                      type="text"
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      placeholder={activePathway.placeholderInst}
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.06] border border-white/15 text-base sm:text-sm text-white placeholder-purple-200/45 focus:outline-none focus:border-fuchsia-400"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="concierge-selection"
                      className="block text-[10px] font-mono uppercase tracking-wider text-purple-200/85"
                    >
                      Select Program / Architecture *
                    </label>
                    <select
                      id="concierge-selection"
                      value={formData.selection}
                      onChange={(e) => setFormData({ ...formData, selection: e.target.value })}
                      className="custom-select w-full px-4 py-3 rounded-xl bg-[#190831] border border-white/15 text-base sm:text-sm text-white focus:outline-none focus:border-fuchsia-400"
                    >
                      {activePathway.programs.map((prog, idx) => (
                        <option key={idx} value={prog} className="bg-[#140626] text-white">
                          {prog}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="concierge-notes"
                    className="block text-[10px] font-mono uppercase tracking-wider text-purple-200/85"
                  >
                    Inquiry Notes / Clinical Requirements
                  </label>
                  <textarea
                    id="concierge-notes"
                    rows={4}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder={activePathway.placeholderNotes}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.06] border border-white/15 text-base sm:text-sm text-white placeholder-purple-200/45 focus:outline-none focus:border-fuchsia-400"
                  />
                </div>

                {submitFeedback && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`p-4 rounded-xl text-xs font-mono space-y-2 ${submitFeedback.success
                      ? 'bg-emerald-950/60 border border-emerald-400/40 text-emerald-200'
                      : 'bg-rose-950/60 border border-rose-400/40 text-rose-200'
                      }`}
                  >
                    <p>{submitFeedback.message}</p>
                    {!submitFeedback.success && (
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        {submitFeedback.retryable && (
                          <button
                            type="button"
                            onClick={() => conciergeFormRef.current?.requestSubmit()}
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
                  className="btn-white-glow w-full py-4 disabled:opacity-50"
                >
                  {submitting ? 'Sending Securely...' : 'Send Message to RBCurexia Team →'}
                </button>
              </form>
            </div>
          </div>

          {/* Lavender-White Corporate Campuses Bento */}
          <div className="bg-[#F8F6FF] text-[#120724] rounded-[2.5rem] p-7 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-6 border-b border-purple-200/80 mb-6">
              <div>
                <span className="font-mono text-[10px] tracking-widest uppercase text-purple-700 font-semibold block">
                  CORPORATE HEADQUARTERS &amp; REGIONAL CENTERS
                </span>
                <h3 className="font-display font-bold text-2xl text-[#120724]">
                  Mumbai &amp; Pune Operations
                </h3>
              </div>
              <span className="font-mono text-xs text-purple-700 font-medium">
                {MUMBAI_HQ_INFO.workingHours}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="bento-light-card p-6 rounded-2xl space-y-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-purple-700 font-semibold">
                  CAMPUS I · MUMBAI
                </span>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {MUMBAI_HQ_INFO.campus1}
                </p>
              </div>
              <div className="bento-light-card p-6 rounded-2xl space-y-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-fuchsia-700 font-semibold">
                  CAMPUS II · MUMBAI
                </span>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {MUMBAI_HQ_INFO.campus2}
                </p>
              </div>
              <div className="bento-light-card p-6 rounded-2xl space-y-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-700 font-semibold">
                  REGIONAL OFFICE · PUNE
                </span>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {MUMBAI_HQ_INFO.puneOffice}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
