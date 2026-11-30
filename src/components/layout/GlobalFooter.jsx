import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import './GlobalFooter.css';

const EXPLORE_LINKS = [
  { label: 'Overview', path: '/overview' },
  { label: 'Mission', path: '/mission' },
  { label: 'Architecture', path: '/architecture' },
  { label: 'Network', path: '/network' },
  { label: 'Contact Us', path: '/concierge' }
];

const PLATFORMS = [
  { name: 'Panacea Clinical OS', url: 'https://panaceadashboard.in/' },
  { name: 'CureNEST Ward OS', path: '/curenest' },
  { name: 'Labonix Gateway', url: 'https://labonix.in' },
  { name: 'PharmiXO Portal', path: '/pharmixo' },
  { name: 'PulsePort Telemetry', url: 'https://pulseport.in' },
  { name: 'Plugins Social', url: 'https://plugins.social' }
];

const OFFICES = [
  {
    id: 'campus1',
    name: 'Campus I, Mumbai',
    pill: 'Campus I (Mumbai)',
    address: 'Unit No. 5, Sarita Apt, Rustomjee Irani Marg, Jaywant Sawant Marg, Dahisar West, Mumbai, Maharashtra 400068',
    lat: 19.2528,
    lon: 72.8548,
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Sarita+Apartment+Rustomjee+Irani+Marg+Jaywant+Sawant+Marg+Dahisar+West+Mumbai+400068'
  },
  {
    id: 'campus2',
    name: 'Campus II, Mumbai',
    pill: 'Campus II',
    address: '803/A Wing, Jayram Heights, New Link Road, Dahisar West, Mumbai, Maharashtra 400068',
    lat: 19.2496,
    lon: 72.8511,
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Jayram+Heights+New+Link+Road+Dahisar+West+Mumbai+400068'
  },
  {
    id: 'pune',
    name: 'Pune Office',
    pill: 'Pune Office',
    address: 'Office no 215, 2nd floor, Onyx Bizmark 52, Tilekar Nagar, Kondhwa Budruk, Pune, Maharashtra 411048',
    lat: 18.4582,
    lon: 73.8906,
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Onyx+Bizmark+52+Tilekar+Nagar+Kondhwa+Budruk+Pune+Maharashtra+411048'
  }
];

const COMPLIANCE = [
  {
    label: 'NABH & HIPAA aligned',
    description: 'Hospital & clinic workflows structured around NABH 5th Ed. quality protocols and HIPAA PHI safeguards.'
  },
  {
    label: 'AES-256 encrypted EHR',
    description: 'End-to-end AES-256-GCM encryption at rest and TLS 1.3 in transit for patient EHR, diagnostics, and telemetry.'
  },
  {
    label: 'ISO 27001 compliant',
    description: 'Continuous zero-trust access monitoring, immutable audit logs, and automated regional failover across India.'
  }
];

export default function GlobalFooter() {
  const [activeOffice, setActiveOffice] = useState(OFFICES[0]);
  const [mapTheme, setMapTheme] = useState('midnight');
  const [zoomStep, setZoomStep] = useState(0); // -1 (wider), 0 (default), +1 (closer), +2 (street focus)
  const [toastMessage, setToastMessage] = useState('');
  const toastTimer = useRef(null);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  async function copyText(text, label) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      }
      setToastMessage(`Copied ${label} to clipboard.`);
    } catch {
      setToastMessage(`Could not copy ${label}.`);
    }
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMessage(''), 2600);
  }

  const zoomScale = zoomStep === -1 ? 1.65 : zoomStep === 1 ? 0.58 : zoomStep === 2 ? 0.34 : 1;
  const lonHalf = 0.0085 * zoomScale;
  const latHalf = 0.0055 * zoomScale;
  const bbox = `${(activeOffice.lon - lonHalf).toFixed(4)},${(activeOffice.lat - latHalf).toFixed(4)},${(activeOffice.lon + lonHalf).toFixed(4)},${(activeOffice.lat + latHalf).toFixed(4)}`;
  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bbox)}&layer=mapnik&marker=${activeOffice.lat}%2C${activeOffice.lon}`;

  return (
    <footer id="rbcurexiaCreativeFooter" className="site-footer">
      <div className="site-footer__inner space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-7 items-start reveal-stagger">
          {/* LEFT COLUMN (4 cols): Identity + Email Pill + Explore / Platforms */}
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-3.5">
              <Link to="/overview" className="inline-flex items-center gap-2.5 sm:gap-3 py-1 pr-2 group">
                <img
                  src="/assets/rbcurexia-monogram-sm.webp"
                  alt="RB"
                  width="36"
                  height="36"
                  loading="lazy"
                  decoding="async"
                  className="h-8 w-8 sm:h-9 sm:w-9 object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-[0_0_12px_rgba(237,232,208,0.25)]"
                />
                <span className="font-display font-semibold tracking-[0.2em] text-[18px] sm:text-[21px] text-[#EDE8D0] uppercase leading-none transition-colors group-hover:text-white">
                  CUREXIA
                </span>
              </Link>

              <p className="text-xs sm:text-sm text-purple-100/65 leading-relaxed max-w-sm">
                An integrated healthcare ecosystem connecting clinical intelligence, hospital operations, diagnostics, pharmacy, and patient telemetry.
              </p>

              {/* Framed Support Email Pill with hover glow */}
              <div className="flex items-center gap-2 pt-0.5">
                <a
                  href="mailto:support@rbcurexia.com"
                  onClick={() => copyText('support@rbcurexia.com', 'support email')}
                  className="footer-card-hover inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#160928]/80 border border-purple-400/25 text-xs sm:text-sm text-purple-100 hover:text-white"
                >
                  <svg className="w-4 h-4 text-fuchsia-300 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                  <span className="font-mono">support@rbcurexia.com</span>
                </a>
              </div>
            </div>

            {/* Explore (All Navbar Options) & Platforms */}
            <div className="grid grid-cols-2 gap-6 pt-1">
              <nav aria-labelledby="footer-explore-heading">
                <h2 id="footer-explore-heading" className="font-mono text-[10px] tracking-[0.2em] uppercase text-purple-300/65 font-semibold mb-3">
                  EXPLORE
                </h2>
                <ul className="space-y-1.5">
                  {EXPLORE_LINKS.map((item) => (
                    <li key={item.path + item.label}>
                      <NavLink
                        to={item.path}
                        className={({ isActive }) =>
                          `footer-link-hover inline-flex items-center gap-1.5 text-xs py-1 transition-all ${
                            isActive ? 'text-white font-semibold' : 'text-purple-100/70 hover:text-white'
                          }`
                        }
                      >
                        <span className="text-[10px] text-purple-400 footer-link-arrow">↗</span>
                        <span>{item.label}</span>
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </nav>

              <nav aria-labelledby="footer-platforms-heading">
                <h2 id="footer-platforms-heading" className="font-mono text-[10px] tracking-[0.2em] uppercase text-purple-300/65 font-semibold mb-3">
                  PLATFORMS
                </h2>
                <ul className="space-y-1.5">
                  {PLATFORMS.map(({ name, url, path }) => (
                    <li key={name}>
                      {url ? (
                        <a
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="footer-link-hover inline-flex items-center gap-1.5 text-xs py-1 text-purple-100/70 hover:text-white transition-all"
                        >
                          <span className="text-[10px] text-fuchsia-300 footer-link-arrow">↗</span>
                          <span>{name}</span>
                        </a>
                      ) : (
                        <NavLink
                          to={path}
                          className={({ isActive }) =>
                            `footer-link-hover inline-flex items-center gap-1.5 text-xs py-1 transition-all ${
                              isActive ? 'text-white font-semibold' : 'text-purple-100/70 hover:text-white'
                            }`
                          }
                        >
                          <span className="text-[10px] text-fuchsia-300 footer-link-arrow">↗</span>
                          <span>{name}</span>
                        </NavLink>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>

          {/* MIDDLE COLUMN (4 cols): Selectable Offices + Call Us & Working Hours */}
          <div className="lg:col-span-4 space-y-3.5">
            <div className="flex items-center justify-between gap-2 pb-1">
              <h2 id="footer-offices-heading" className="font-mono text-[10px] tracking-[0.2em] uppercase text-purple-300/65 font-semibold">
                OUR OFFICES
              </h2>
              <span className="font-mono text-[10px] text-fuchsia-300/80">
                Click address to locate
              </span>
            </div>

            <div className="space-y-2.5" aria-labelledby="footer-offices-heading">
              {OFFICES.map((office) => {
                const isSelected = activeOffice.id === office.id;
                return (
                  <button
                    key={office.id}
                    type="button"
                    onClick={() => setActiveOffice(office)}
                    className={`footer-card-hover w-full text-left p-3.5 rounded-2xl border transition-all duration-300 cursor-pointer flex items-start gap-3 ${
                      isSelected
                        ? 'bg-[#1D0B38]/90 border-purple-400/75 shadow-[0_0_24px_rgba(168,85,247,0.22)]'
                        : 'bg-[#140724]/70 border-white/10 hover:border-purple-400/40'
                    }`}
                  >
                    <span
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                        isSelected
                          ? 'bg-gradient-to-br from-purple-500 to-fuchsia-500 text-white'
                          : 'bg-purple-900/50 text-purple-300 border border-purple-400/20'
                      }`}
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M12 21s-6-5.2-6-10.2a6 6 0 1 1 12 0C18 15.8 12 21 12 21Z" />
                        <circle cx="12" cy="10.5" r="2.2" />
                      </svg>
                    </span>

                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display font-semibold text-xs sm:text-sm text-white">
                          {office.name}
                        </span>
                        {isSelected && (
                          <span className="px-2 py-0.5 rounded-full bg-purple-600/80 text-[9px] font-mono font-semibold text-white shrink-0">
                            Active on Map
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-purple-100/65 leading-relaxed">
                        {office.address}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Bottom Call Us & Working Hours Pair */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-0.5">
              <a
                href="tel:+919987976863"
                className="footer-card-hover p-3 rounded-2xl bg-[#140724]/70 border border-white/10 hover:border-purple-400/40 flex items-center gap-2.5"
              >
                <span className="w-8 h-8 rounded-xl bg-purple-900/50 border border-purple-400/20 text-purple-300 flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <div className="min-w-0">
                  <span className="block font-display text-xs font-semibold text-white">Call Us</span>
                  <span className="block font-mono text-[10px] text-purple-200/75 truncate">+91 9987976863</span>
                </div>
              </a>

              <div className="footer-card-hover p-3 rounded-2xl bg-[#140724]/70 border border-white/10 flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-xl bg-purple-900/50 border border-purple-400/20 text-purple-300 flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                </span>
                <div className="min-w-0">
                  <span className="block font-display text-xs font-semibold text-white">Working Hours</span>
                  <span className="block font-mono text-[10px] text-purple-200/75 truncate">Mon - Sat: 8 AM - 8 PM</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (4 cols): Multi-Office Map Pins + Pinpoint Live Map */}
          <div className="lg:col-span-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[10px] text-purple-200/80 flex items-center gap-1.5">
                <span className="text-fuchsia-400">✦</span>
                <span>Multi-Office Map Pins:</span>
              </span>

              <div className="flex flex-wrap items-center gap-1.5">
                {OFFICES.map((office) => {
                  const active = activeOffice.id === office.id;
                  return (
                    <button
                      key={office.id}
                      type="button"
                      onClick={() => setActiveOffice(office)}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-semibold transition-all cursor-pointer border ${
                        active
                          ? 'bg-gradient-to-r from-purple-600 to-fuchsia-500 text-white border-fuchsia-300/40 shadow-md shadow-fuchsia-500/25'
                          : 'bg-[#170929] text-purple-200/80 border-white/10 hover:border-purple-400/40 hover:text-white'
                      }`}
                    >
                      {office.pill}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Pinpoint Map Frame */}
            <div className="relative h-[360px] rounded-2xl overflow-hidden border border-purple-400/35 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85),0_0_40px_-15px_rgba(168,85,247,0.35)] bg-[#0E061B] group">
              <iframe
                key={`${activeOffice.id}-${zoomStep}`}
                title={`Pinpoint location for ${activeOffice.name}`}
                src={osmEmbedUrl}
                loading="lazy"
                className={`w-full h-full border-0 transition-all duration-500 ${
                  mapTheme === 'midnight' ? 'footer-map-midnight' : 'footer-map-standard'
                }`}
              />

              {/* Radial Edge Vignette & Subtle Violet Glow Integration */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_54%_52%,transparent_36%,rgba(14,6,27,0.72)_100%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl"
              />

              {/* Top-Right HUD Controls: Layer Toggle + Interactive Zoom */}
              <div className="absolute top-3 right-3 z-20 flex flex-col items-end gap-2">
                <div className="inline-flex items-center p-0.5 rounded-full bg-[#120724]/85 backdrop-blur-md border border-purple-300/25 shadow-lg">
                  <button
                    type="button"
                    onClick={() => setMapTheme('midnight')}
                    className={`px-2.5 py-1 rounded-full font-mono text-[9px] uppercase tracking-wider transition-all cursor-pointer ${
                      mapTheme === 'midnight'
                        ? 'bg-gradient-to-r from-purple-600 to-fuchsia-500 text-white shadow'
                        : 'text-purple-200/75 hover:text-white'
                    }`}
                  >
                    Dark
                  </button>
                  <button
                    type="button"
                    onClick={() => setMapTheme('standard')}
                    className={`px-2.5 py-1 rounded-full font-mono text-[9px] uppercase tracking-wider transition-all cursor-pointer ${
                      mapTheme === 'standard'
                        ? 'bg-white text-[#120724] font-semibold shadow'
                        : 'text-purple-200/75 hover:text-white'
                    }`}
                  >
                    Street
                  </button>
                </div>

                <div className="flex flex-col rounded-xl overflow-hidden bg-[#120724]/85 backdrop-blur-md border border-purple-300/25 shadow-lg">
                  <button
                    type="button"
                    aria-label="Zoom in map"
                    disabled={zoomStep >= 2}
                    onClick={() => setZoomStep((z) => Math.min(2, z + 1))}
                    className="w-7 h-7 flex items-center justify-center text-xs font-bold text-purple-100 hover:bg-purple-500/30 disabled:opacity-35 transition-colors cursor-pointer"
                  >
                    +
                  </button>
                  <span className="h-px w-full bg-white/10" />
                  <button
                    type="button"
                    aria-label="Zoom out map"
                    disabled={zoomStep <= -1}
                    onClick={() => setZoomStep((z) => Math.max(-1, z - 1))}
                    className="w-7 h-7 flex items-center justify-center text-xs font-bold text-purple-100 hover:bg-purple-500/30 disabled:opacity-35 transition-colors cursor-pointer"
                  >
                    −
                  </button>
                </div>
              </div>

              {/* Top-Left Sleek Frosted Glass Location Card */}
              <div className="absolute top-3 left-3 max-w-[235px] bg-[#120724]/88 backdrop-blur-md text-white rounded-2xl p-3.5 shadow-[0_16px_40px_rgba(0,0,0,0.6)] border border-purple-300/25 space-y-2 z-20">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-widest text-fuchsia-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Live Pin
                  </span>
                  <span className="font-mono text-[9px] text-[#EDE8D0]/85">
                    {activeOffice.lat.toFixed(3)}°N, {activeOffice.lon.toFixed(3)}°E
                  </span>
                </div>
                <p className="font-display font-bold text-xs text-white leading-snug">
                  {activeOffice.name}
                </p>
                <p className="text-[10px] text-purple-100/75 leading-snug line-clamp-3">
                  {activeOffice.address}
                </p>
                <a
                  href={activeOffice.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-500 hover:from-purple-500 hover:to-fuchsia-400 text-white text-[10px] font-semibold transition-all shadow-[0_6px_18px_rgba(168,85,247,0.4)]"
                >
                  <span>Open in Maps</span>
                  <span>↗</span>
                </a>
              </div>

              {/* Center Multi-Ring Sonar Beacon Marker Overlay */}
              <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
                <div className="relative flex items-center justify-center">
                  <span className="footer-pin-radar absolute w-16 h-16 rounded-full border border-fuchsia-400/45 bg-fuchsia-500/10" />
                  <span className="footer-pin-pulse absolute w-10 h-10 rounded-full bg-purple-500/35 border border-purple-300/60" />
                  <span className="relative w-5 h-5 rounded-full bg-gradient-to-br from-fuchsia-500 to-purple-700 border-2 border-[#EDE8D0] shadow-[0_0_18px_rgba(217,70,239,0.9)] flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  </span>
                </div>
                <span className="mt-2 px-2 py-0.5 rounded-md bg-[#120724]/90 border border-purple-300/30 font-mono text-[9px] text-[#EDE8D0] shadow-md whitespace-nowrap">
                  {activeOffice.pill}
                </span>
              </div>

              {/* Bottom Floating Directions Bar */}
              <div className="absolute bottom-3 inset-x-0 flex justify-center px-3 z-20 pointer-events-none">
                <a
                  href={activeOffice.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pointer-events-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-purple-600 via-fuchsia-500 to-amber-500/90 text-white text-[11px] font-semibold shadow-[0_12px_30px_rgba(168,85,247,0.55)] hover:scale-[1.03] transition-transform border border-white/20"
                >
                  <span>➤ Get Directions ({activeOffice.name})</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Compliance Strip */}
        <div className="site-footer__legal">
          <p className="text-xs text-purple-200/60">
            &copy; 2026 RBCurexia Healthcare Technologies Pvt. Ltd. All rights reserved.
          </p>
          <ul className="site-footer__compliance">
            {COMPLIANCE.map(({ label, description }) => (
              <li key={label}>
                <details name="footer-compliance">
                  <summary className="hover:border-fuchsia-400/60 transition-colors">{label}</summary>
                  <p>{description}</p>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div role="status" className="site-footer__toast">
        {toastMessage && <span>{toastMessage}</span>}
      </div>
    </footer>
  );
}
