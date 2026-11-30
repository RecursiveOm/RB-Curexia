import PageHero from '../components/ui/PageHero.jsx';
import NextPageCta from '../components/ui/NextPageCta.jsx';
import MaskedHeading from '../components/animations/MaskedHeading.jsx';

export default function CureNestPage() {
  return (
    <div className="w-full relative z-10 flex flex-col">
      <PageHero
        eyebrowNum="04.A"
        eyebrowText="INPATIENT WARD OS"
        title="CureNEST: Every Bed, Every Ward,"
        highlight="One Nest of Care."
        description="Enterprise inpatient, ICU, and surgical recovery ward operating system. Unifying multi-parameter bed telemetry, automated nurse shift handover logs, and saline infusion monitoring into a single synchronized hospital cockpit."
        primaryCtaText="Inspect Architecture"
        primaryCtaLink="/architecture"
        secondaryCtaText="Book a Hospital Walkthrough"
        secondaryCtaLink="/concierge"
        pageId="curenest"
      />

      {/* Lavender-White Bento Chapter: Inpatient Capabilities Breakdown */}
      <section className="relative z-10 bg-[#F8F6FF] text-[#120724] rounded-[2.5rem] sm:rounded-[3.5rem] mx-2 sm:mx-5 my-4 px-6 sm:px-12 lg:px-16 py-20 sm:py-24">
        <div className="w-full max-w-[1260px] mx-auto space-y-12">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-mono tracking-widest uppercase text-cyan-700 block font-semibold">
              CRITICAL CARE &amp; INPATIENT SYNCHRONIZATION
            </span>
            <MaskedHeading
              as="h2"
              title="Continuous Telemetry from"
              highlight="Admissions to Discharge."
              highlightClass="grad-serif-light"
              className="font-display font-bold text-3xl sm:text-5xl text-[#120724]"
            />
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              CureNEST eliminates clipboard telemetry handoffs. Ward bedside monitors stream ECG, SpO2, arterial pressure, and infusion pump flow rates directly into nursing station dashboards with automated Early Warning Score (EWS) triggers.
            </p>
          </div>

          {/* Clean Telemetry Metric Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 reveal-stagger">
            <div className="bento-light-card p-5 rounded-2xl">
              <span className="font-mono text-2xl font-bold text-cyan-700">&lt; 0.8s</span>
              <p className="text-xs text-slate-600 mt-1">Telemetry Sync</p>
            </div>
            <div className="bento-light-card p-5 rounded-2xl">
              <span className="font-mono text-2xl font-bold text-purple-700">24/7</span>
              <p className="text-xs text-slate-600 mt-1">ICU Bed Vitals</p>
            </div>
            <div className="bento-light-card p-5 rounded-2xl">
              <span className="font-mono text-2xl font-bold text-emerald-700">15m</span>
              <p className="text-xs text-slate-600 mt-1">IV Pre-Alert Lead</p>
            </div>
            <div className="bento-light-card p-5 rounded-2xl">
              <span className="font-mono text-2xl font-bold text-[#120724]">100%</span>
              <p className="text-xs text-slate-600 mt-1">Biometric Handover</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 reveal-stagger">
            <div className="bento-light-card p-8 rounded-3xl space-y-3">
              <span className="inline-block px-3 py-1 rounded-full bg-cyan-100 text-cyan-800 text-[10px] font-mono uppercase font-semibold">
                MODULE 01 · BEDSIDE TELEMETRY
              </span>
              <h3 className="font-display text-xl font-bold text-[#120724]">
                Multi-Parameter Bed HUD
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Continuous Bluetooth and Wi-Fi streaming from wall-mounted ICU monitors and ambulatory telemetry transmitters. Instant alerts when vitals exceed customized clinical thresholds.
              </p>
            </div>

            <div className="bento-light-card p-8 rounded-3xl space-y-3">
              <span className="inline-block px-3 py-1 rounded-full bg-cyan-100 text-cyan-800 text-[10px] font-mono uppercase font-semibold">
                MODULE 02 · SHIFT HANDOVER
              </span>
              <h3 className="font-display text-xl font-bold text-[#120724]">
                Biometric Nurse Handover OS
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Digital shift logs with biometric nurse verification. Eliminates lost verbal handovers between morning and night shifts with structured medication timelines and pending orders.
              </p>
            </div>

            <div className="bento-light-card p-8 rounded-3xl space-y-3">
              <span className="inline-block px-3 py-1 rounded-full bg-cyan-100 text-cyan-800 text-[10px] font-mono uppercase font-semibold">
                MODULE 03 · INFUSION CONTROL
              </span>
              <h3 className="font-display text-xl font-bold text-[#120724]">
                Smart IV Drip Rate Monitoring
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Optical drop sensors detect saline bag exhaustion and flow rate abnormalities, preventing air embolisms and alerting the ward staff 15 minutes before replacement is required.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Midnight-Purple Ward Telemetry Diagram */}
      <section className="relative z-10 w-full py-20 px-5 sm:px-10 lg:px-14">
        <div className="w-full max-w-[1300px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-mono tracking-widest uppercase text-cyan-300 block font-semibold">
              HOSPITAL OPERATIONAL EFFICIENCY
            </span>
            <MaskedHeading
              as="h2"
              title="Real-Time Bed Occupancy &"
              highlight="Emergency Escalation."
              className="font-display font-bold text-3xl sm:text-4xl text-white leading-tight"
            />
            <p className="text-sm sm:text-base text-purple-100/75 leading-relaxed">
              Hospital administrators view live floor plans across ICU, Step-Down, General Ward, and Isolation wings. Color-coded bed states indicate sanitization status, attending physician, and expected discharge timelines.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <span className="px-4 py-2 rounded-full bg-white/[0.05] border border-cyan-400/30 font-mono text-xs text-cyan-200">
                Automated Code Blue Alerts
              </span>
              <span className="px-4 py-2 rounded-full bg-white/[0.05] border border-purple-400/30 font-mono text-xs text-purple-200">
                NABH Ward Compliance Audit
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 p-7 sm:p-8 rounded-3xl bg-[#140626] border border-cyan-400/25 space-y-6 shadow-2xl reveal-wipe">
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
              <div className="flex items-center gap-3">
                <img
                  src="/assets/brand-curenest.webp"
                  alt="CureNEST"
                  width="32"
                  height="32"
                  loading="lazy"
                  decoding="async"
                  className="h-8 w-8 object-contain"
                />
                <span className="text-xs font-mono text-cyan-300">WARD TELEMETRY METRICS</span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                ALL NODES ONLINE
              </span>
            </div>
            <div className="space-y-3 font-mono text-xs text-white/90">
              <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/[0.08] flex flex-wrap justify-between items-center gap-2">
                <span>ICU BED 04 (VENTILATOR SYNCED)</span>
                <span className="text-cyan-300">SpO2: 98% · HR: 74 BPM</span>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/[0.08] flex flex-wrap justify-between items-center gap-2">
                <span>WARD 2B (POST-OP CARDIAC)</span>
                <span className="text-emerald-300">STABLE · IV SALINE 80ML/HR</span>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/[0.08] flex flex-wrap justify-between items-center gap-2">
                <span>RECOVERY 01 (PEDIATRIC)</span>
                <span className="text-amber-200">NURSE CHECK DUE IN 12 MINS</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <NextPageCta
        nextNum="04.B"
        nextLabel="Labonix"
        title="Labonix Diagnostic Laboratory Gateway"
        description="Inspect the automated high-throughput pathology bridge connecting ward charts to automated chemical analyzers."
        link="/labonix"
      />
    </div>
  );
}
