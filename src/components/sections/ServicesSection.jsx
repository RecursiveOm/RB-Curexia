import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ALL_24_SERVICES_DATA } from '../../data/ecosystemData.js';
import MaskedHeading from '../animations/MaskedHeading.jsx';
import { useDynamicStaggerRefresh } from '../animations/useScrollAnimations.js';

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

const SERVICE_ICONS = {
  'clinical-mode': '⚡',
  curenest: '🏥',
  labonix: '🧪',
  pharmixo: '💊',
  'digital-pad': '✍️',
  'drug-locker': '🛡️',
  'biometric-id': '👁️',
  'report-vault': '📊',
  'doc-essentials': '📘',
  'issued-erx': '📜',
  'handwriting-ai': '✨',
  'trial-desk': '🔬',
  'panacea-exclusive': '🛍️',
  appointments: '📅',
  'course-planner': '🧭',
  'treatment-planner': '🧬',
  'staff-rota': '👥',
  inventory: '📦',
  'patient-edu': '🎓',
  'research-copilot': '💡',
  scriptorium: '📚',
  horizon: '🎥',
  'plugins-social': '🌐',
  settings: '⚙️'
};

const ROUTE_BY_SERVICE = {
  'clinical-mode': '/panacea',
  curenest: '/curenest',
  labonix: '/labonix',
  pharmixo: '/pharmixo',
  'biometric-id': '/pulseport',
  'plugins-social': '/network'
};

export default function ServicesSection() {
  const [selectedCat, setSelectedCat] = useState('all');
  const [showAll, setShowAll] = useState(false);
  const gridRef = useRef(null);

  useDynamicStaggerRefresh(gridRef, `${selectedCat}-${showAll}`);

  const filtered = ALL_24_SERVICES_DATA.filter((item) => {
    if (selectedCat === 'all') return true;
    return item.cat === selectedCat;
  });

  const displayed =
    !showAll && selectedCat === 'all'
      ? filtered.filter((item) => MAJOR_SERVICE_IDS.includes(item.id))
      : filtered;

  return (
    <section
      id="act-services"
      className="relative z-20 bg-[#F8F6FF] text-[#120724] rounded-[2.5rem] sm:rounded-[3.5rem] mx-2 sm:mx-5 my-4 px-6 sm:px-12 lg:px-16 py-20 sm:py-28 overflow-hidden"
    >
      <div className="max-w-[1300px] mx-auto space-y-10">
        {/* Header & Category Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-purple-700 font-semibold block">
              04 · INSIDE THE ECOSYSTEM
            </span>
            <MaskedHeading
              as="h2"
              title={showAll || selectedCat !== 'all' ? 'All 24 clinical modules,' : 'All 8 flagship engines,'}
              highlight="one bento grid."
              highlightClass="grad-serif-light"
              className="font-display font-bold text-3xl sm:text-5xl text-[#120724]"
            />
            <p className="text-sm text-slate-600 leading-relaxed">
              Four core healthcare nodes—Clinics, Hospitals, Labs, and Pharmacies—synchronized across 24 specialized modules.{' '}
              <Link
                to="/architecture"
                className="font-semibold text-purple-700 hover:text-fuchsia-600 underline underline-offset-4 transition-colors"
              >
                Explore Full Platform Architecture →
              </Link>
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All' },
              { id: 'support', label: 'Clinical' },
              { id: 'analytics', label: 'Ops & Pharmacy' },
              { id: 'core', label: 'Core OS' }
            ].map((tab) => {
              const active = selectedCat === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedCat(tab.id)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold cursor-pointer transition-all ${active
                    ? 'bg-[#120724] text-white shadow-md'
                    : 'bg-white border border-purple-200 text-purple-900 hover:border-fuchsia-400'
                    }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive 4-Column Bento Grid */}
        <div
          id="services-24-grid"
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 reveal-stagger"
        >
          {displayed.map((service) => {
            const targetRoute = ROUTE_BY_SERVICE[service.id] || '/architecture';
            return (
              <Link
                key={service.id}
                to={targetRoute}
                className="bento-light-card p-6 rounded-3xl flex flex-col justify-between gap-5 group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="w-10 h-10 rounded-2xl bg-purple-100 text-lg flex items-center justify-center">
                      {SERVICE_ICONS[service.id] || '✦'}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-fuchsia-100 text-fuchsia-800 font-mono text-[10px] font-bold uppercase">
                      {service.badge}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#120724] group-hover:text-purple-700 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {service.desc}
                  </p>
                </div>
                <span className="text-xs font-semibold text-purple-700 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                  <span>Explore module</span>
                  <span>→</span>
                </span>
              </Link>
            );
          })}
        </div>

        {/* Toggle + Inline Node Portals Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-purple-200/70">
          <button
            type="button"
            onClick={() => {
              setSelectedCat('all');
              setShowAll((prev) => !prev);
            }}
            className="px-6 py-3 rounded-full bg-[#120724] text-white hover:bg-purple-800 text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer shadow-md"
          >
            {showAll ? 'Show 8 Flagship Engines ↑' : 'View All 24 Services Matrix ↓'}
          </button>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {[
              { label: 'CureNEST', to: '/curenest' },
              { label: 'Labonix', to: '/labonix' },
              { label: 'PharmiXO', to: '/pharmixo' },
              { label: 'PulsePort', to: '/pulseport' }
            ].map((node) => (
              <Link
                key={node.to}
                to={node.to}
                className="px-3.5 py-1.5 rounded-full bg-white border border-purple-200 hover:border-fuchsia-400 text-xs font-mono font-medium text-purple-900 transition-colors"
              >
                {node.label} ↗
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
