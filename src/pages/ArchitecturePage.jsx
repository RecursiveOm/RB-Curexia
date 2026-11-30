import { useRef, useState } from 'react';
import PageHero from '../components/ui/PageHero.jsx';
import NextPageCta from '../components/ui/NextPageCta.jsx';
import HeroSection from '../components/sections/HeroSection.jsx';
import MaskedHeading from '../components/animations/MaskedHeading.jsx';
import { useDynamicStaggerRefresh } from '../components/animations/useScrollAnimations.js';
import { ALL_24_SERVICES_DATA } from '../data/ecosystemData.js';

const MAJOR_SERVICE_IDS = [
  'clinical-mode',
  'curenest',
  'labonix',
  'pharmixo',
  'digital-pad',
  'drug-locker',
  'biometric-id',
  'report-vault'
];

export default function ArchitecturePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPillar, setSelectedPillar] = useState('all');
  const [activeService, setActiveService] = useState(ALL_24_SERVICES_DATA[0]);
  const [showAllServices, setShowAllServices] = useState(false);
  const gridRef = useRef(null);

  useDynamicStaggerRefresh(gridRef, `${selectedPillar}-${showAllServices}-${searchQuery}`);

  const filteredServices = ALL_24_SERVICES_DATA.filter((s) => {
    const matchesSearch =
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.sub.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesPillar =
      selectedPillar === 'all' ||
      (selectedPillar === 'support' && s.cat === 'support') ||
      (selectedPillar === 'analytics' && s.cat === 'analytics') ||
      (selectedPillar === 'core' && s.cat === 'core');

    return matchesSearch && matchesPillar;
  });

  const displayedServices =
    !showAllServices && !searchQuery.trim() && selectedPillar === 'all'
      ? filteredServices.filter((s) => MAJOR_SERVICE_IDS.includes(s.id))
      : filteredServices;

  return (
    <div className="w-full relative z-10 flex flex-col" id="act-services">
      {/* 1. Architecture Hero */}
      <PageHero
        eyebrowNum="06"
        eyebrowText="PLATFORM ARCHITECTURE"
        title="One Connected Healthcare Ecosystem for"
        highlight="Modern Care."
        description="A synchronized clinical network unifying outpatient consultation, critical inpatient telemetry, automated pathology diagnostics, and pharmacy fulfillment into a secure, low-latency framework."
        primaryCtaText="Explore Connected Platforms"
        primaryCtaLink="#act-hero"
        secondaryCtaText="Book Architecture Briefing"
        secondaryCtaLink="/concierge"
        pageId="architecture"
      />

      {/* 2. Split 2-Column Connected Platforms Suite + Crossed Marquee */}
      <HeroSection />

      {/* 3. Lavender-White Bento Service Matrix Explorer */}
      <section
        id="services-24-matrix-anchor"
        className="relative z-10 bg-[#F8F6FF] text-[#120724] rounded-[2.5rem] sm:rounded-[3.5rem] mx-2 sm:mx-5 my-4 px-6 sm:px-12 lg:px-16 py-20 sm:py-28"
      >
        <div className="w-full max-w-[1300px] mx-auto space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-purple-200/80">
            <div className="space-y-3">
              <span className="text-xs font-mono tracking-widest uppercase text-purple-700 block font-semibold">
                SYSTEM CATALOG · {showAllServices || selectedPillar !== 'all' || searchQuery ? '24 SERVICES' : '8 FLAGSHIP ENGINES'}
              </span>
              <MaskedHeading
                as="h2"
                title="Core Platform"
                highlight="Service Matrix."
                highlightClass="grad-serif-light"
                className="font-display font-bold text-3xl sm:text-5xl text-[#120724]"
              />
              <p className="text-sm text-slate-600 max-w-xl leading-relaxed">
                Showing major flagship engines powering clinical care, inpatient telemetry, and automated pathology. Expand below to inspect all 24 ecosystem modules.
              </p>
            </div>

            {/* Pillar Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: 'all', label: 'All 24 Services' },
                { id: 'support', label: 'Clinical support' },
                { id: 'analytics', label: 'Analytics & operations' },
                { id: 'core', label: 'Core platforms' }
              ].map((tab) => {
                const active = selectedPillar === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setSelectedPillar(tab.id);
                      setShowAllServices(true);
                    }}
                    className={`px-4 py-2 rounded-full text-xs font-semibold cursor-pointer transition-all ${active
                      ? 'bg-[#120724] text-white shadow-md'
                      : 'bg-white text-purple-900 border border-purple-200 hover:border-fuchsia-400'
                      }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Search Bar + Featured Spotlight */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 space-y-3">
              <label htmlFor="service-search-input" className="block font-mono text-[10px] uppercase tracking-wider text-purple-700 font-semibold">
                Search Ecosystem Modules
              </label>
              <input
                id="service-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (e.target.value) setShowAllServices(true);
                }}
                placeholder="Search e.g. eRx, Ward, Drug Locker, OCR..."
                className="w-full px-5 py-3 rounded-2xl bg-white border border-purple-200 text-sm text-[#120724] placeholder-slate-400 focus:outline-none focus:border-fuchsia-500 shadow-sm"
              />
            </div>

            <div
              id="featured-service-panel"
              className="lg:col-span-8 p-6 sm:p-7 rounded-3xl bg-[#140626] text-white border border-fuchsia-400/30 space-y-2.5 shadow-xl"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono tracking-widest uppercase text-fuchsia-300">
                  SERVICE SPOTLIGHT · {activeService.catName}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-fuchsia-500/20 border border-fuchsia-400/35 text-[10px] font-mono text-fuchsia-200">
                  {activeService.badge}
                </span>
              </div>
              <h3 id="spot-title" className="font-display text-2xl font-bold text-white">
                {activeService.title}
              </h3>
              <p className="text-xs text-amber-200 font-mono">
                {activeService.sub}
              </p>
              <p className="text-sm text-purple-100/80 leading-relaxed">
                {activeService.desc}
              </p>
            </div>
          </div>

          {/* Responsive Bento Grid (1 / 2 / 4 cols) */}
          <div
            id="services-24-grid"
            ref={gridRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 reveal-stagger"
          >
            {displayedServices.map((service) => {
              const isSelected = activeService.id === service.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveService(service)}
                  className={`bento-light-card p-6 rounded-3xl text-left flex flex-col justify-between gap-4 cursor-pointer ${isSelected ? 'ring-2 ring-fuchsia-500 border-fuchsia-400' : ''
                    }`}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] tracking-widest text-purple-700 uppercase font-semibold">
                        {service.cat}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-fuchsia-100 text-fuchsia-800 font-semibold">
                        {service.badge}
                      </span>
                    </div>
                    <h4 className="font-display text-lg font-bold text-[#120724]">
                      {service.title}
                    </h4>
                    <p className="text-xs text-purple-700 font-mono">
                      {service.sub}
                    </p>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {service.desc}
                    </p>
                  </div>
                  <div className="pt-2 text-xs font-semibold text-purple-700 flex items-center justify-between">
                    <span>Inspect module</span>
                    <span>→</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Toggle Matrix Button */}
          <div className="flex flex-col items-center justify-center pt-4 gap-2">
            <button
              type="button"
              onClick={() => {
                setSelectedPillar('all');
                setSearchQuery('');
                setShowAllServices((prev) => !prev);
              }}
              className="px-8 py-3.5 rounded-full bg-[#120724] hover:bg-purple-800 text-white text-xs font-semibold tracking-wider uppercase transition-all flex items-center gap-3 shadow-lg cursor-pointer"
            >
              <span>{showAllServices ? 'Show Major Services Only ↑' : 'View All 24 Services Matrix ↓'}</span>
            </button>
            <span className="text-[11px] font-mono text-slate-500">
              {showAllServices
                ? 'Showing all 24 connected platform services'
                : 'Showing 8 major flagship engines (click above to view all 24)'}
            </span>
          </div>
        </div>
      </section>

      {/* 4. Dark Security & Cryptographic Data Vault */}
      <section className="relative z-10 w-full py-20 px-5 sm:px-10 lg:px-14">
        <div className="w-full max-w-[1300px] mx-auto space-y-12">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-mono tracking-widest uppercase text-emerald-300 block font-semibold">
              DATA SECURITY &amp; CRYPTOGRAPHY
            </span>
            <MaskedHeading
              as="h2"
              title="Zero-Trust Architecture for"
              highlight="Sensitive Records."
              className="font-display font-bold text-3xl sm:text-5xl text-white"
            />
            <p className="text-sm sm:text-base text-purple-100/75 leading-relaxed">
              Patient health information is guarded with end-to-end client encryption, localized database caching, and immutable audit logs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 reveal-stagger">
            <div className="p-7 rounded-3xl bg-[#140626] border border-emerald-400/25 space-y-3">
              <span className="text-xs font-mono text-emerald-300 uppercase font-semibold">01 · ENCRYPTION</span>
              <h3 className="font-display text-xl font-bold text-white">AES-256 Client-Side Hashing</h3>
              <p className="text-xs sm:text-sm text-purple-100/75 leading-relaxed">
                Clinical notes and biometric data are encrypted locally before transmission. Keys are maintained under institutional authority.
              </p>
            </div>

            <div className="p-7 rounded-3xl bg-[#140626] border border-cyan-400/25 space-y-3">
              <span className="text-xs font-mono text-cyan-300 uppercase font-semibold">02 · PERSISTENCE</span>
              <h3 className="font-display text-xl font-bold text-white">Local-First Dexie Storage</h3>
              <p className="text-xs sm:text-sm text-purple-100/75 leading-relaxed">
                Doctors never face consultation delays. All active records are cached in IndexedDB via Dexie for sub-15ms interaction latency.
              </p>
            </div>

            <div className="p-7 rounded-3xl bg-[#140626] border border-fuchsia-400/25 space-y-3">
              <span className="text-xs font-mono text-fuchsia-300 uppercase font-semibold">03 · AUDITABILITY</span>
              <h3 className="font-display text-xl font-bold text-white">Cryptographic Prescription Trail</h3>
              <p className="text-xs sm:text-sm text-purple-100/75 leading-relaxed">
                Every issued prescription carries a cryptographic hash preventing unauthorized alteration and pharmacy dispensation fraud.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Next Page CTA */}
      <NextPageCta
        nextNum="07"
        nextLabel="Network"
        title="Plugins Social · Clinician Network"
        description="Inspect the connected community of specialists, inter-departmental referrals, and clinical clans across Mumbai."
        link="/network"
      />
    </div>
  );
}
