import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const PRODUCT_ITEMS = [
  {
    id: 'panacea',
    name: 'Panacea',
    audience: 'Clinics',
    metric: '< 14ms Cache',
    desc: 'Clinical OS, Chairside EHR & Stylus e-Rx',
    detail: 'Zero-typing clinical documentation, natural stylus OCR, Drug Locker safety checks, and chairside patient flow.',
    domain: 'panaceadashboard.in',
    path: '/panacea',
    dotClass: 'bg-fuchsia-400',
    badgeClass: 'bg-[#351159] text-fuchsia-200 border border-fuchsia-400/40',
    hoverClass: 'hover:bg-[#270C47] hover:border-fuchsia-400/60',
    activeCardClass: 'bg-[#2C0E50] border-fuchsia-400/70',
    titleHoverClass: 'group-hover:text-fuchsia-200',
    modalHoverClass: 'hover:border-fuchsia-400/60 hover:bg-fuchsia-500/10'
  },
  {
    id: 'labonix',
    name: 'Labonix',
    audience: 'Labs',
    metric: '42ms LIS Sync',
    desc: '42ms Diagnostic Labs & LIS Gateway',
    detail: '2D specimen barcode chain of custody, bi-directional ASTM/HL7 analyzers, and instant critical panic alerts.',
    domain: 'labonix.in',
    path: '/labonix',
    dotClass: 'bg-pink-400',
    badgeClass: 'bg-[#3B103D] text-pink-200 border border-pink-400/40',
    hoverClass: 'hover:bg-[#2F0D38] hover:border-pink-400/60',
    activeCardClass: 'bg-[#350E3F] border-pink-400/70',
    titleHoverClass: 'group-hover:text-pink-200',
    modalHoverClass: 'hover:border-pink-400/60 hover:bg-pink-500/10'
  },
  {
    id: 'pharmixo',
    name: 'PharmiXO',
    audience: 'Pharmacy',
    metric: 'Zero Errors',
    desc: 'GPS-Verified Pharmacy & Stock AI',
    detail: 'Cryptographically signed e-Rx dispensing, DataMatrix expiry protection, generic equivalents, and GPS delivery.',
    domain: 'RB Curexia Suite',
    path: '/pharmixo',
    dotClass: 'bg-amber-300',
    badgeClass: 'bg-[#33211E] text-amber-200 border border-amber-300/40',
    hoverClass: 'hover:bg-[#291731] hover:border-amber-300/60',
    activeCardClass: 'bg-[#2F1A36] border-amber-300/70',
    titleHoverClass: 'group-hover:text-amber-200',
    modalHoverClass: 'hover:border-amber-300/60 hover:bg-amber-400/10'
  },
  {
    id: 'pulseport',
    name: 'PulsePort',
    audience: 'Patients',
    metric: '0.8s Check-in',
    desc: '0.8s Biometric ID & Wearable Telemetry',
    detail: 'Touchless facial check-in, live OPD wait queues, longitudinal PHR vault, and MediCore wearable telemetry.',
    domain: 'pulseport.in',
    path: '/pulseport',
    dotClass: 'bg-purple-400',
    badgeClass: 'bg-[#2E1357] text-purple-200 border border-purple-400/40',
    hoverClass: 'hover:bg-[#230E47] hover:border-purple-400/60',
    activeCardClass: 'bg-[#281052] border-purple-400/70',
    titleHoverClass: 'group-hover:text-purple-200',
    modalHoverClass: 'hover:border-purple-400/60 hover:bg-purple-500/10'
  },
  {
    id: 'network',
    name: 'Plugins Social',
    audience: 'Doctors',
    metric: 'Verified Only',
    desc: 'Verified Doctors-Only Clinical Network',
    detail: 'Credential-screened clinician community with 60-second clinical rounds, specialty clans, and encrypted referrals.',
    domain: 'plugins.social',
    path: '/network',
    dotClass: 'bg-emerald-400',
    badgeClass: 'bg-[#102E2C] text-emerald-200 border border-emerald-400/40',
    hoverClass: 'hover:bg-[#132535] hover:border-emerald-400/60',
    activeCardClass: 'bg-[#152A3A] border-emerald-400/70',
    titleHoverClass: 'group-hover:text-emerald-200',
    modalHoverClass: 'hover:border-emerald-400/60 hover:bg-emerald-500/10'
  },
  {
    id: 'curenest',
    name: 'CureNEST',
    audience: 'Wards',
    metric: '24/7 Ward OS',
    desc: 'Inpatient ICU & Ward Bed Telemetry OS',
    detail: 'Continuous nursing handoffs, live bed occupancy radar, eMAR scheduling, and ICU vitals escalation.',
    domain: 'RB Curexia Suite',
    path: '/curenest',
    dotClass: 'bg-cyan-400',
    badgeClass: 'bg-[#0F2A3E] text-cyan-200 border border-cyan-400/40',
    hoverClass: 'hover:bg-[#132242] hover:border-cyan-400/60',
    activeCardClass: 'bg-[#15274B] border-cyan-400/70',
    titleHoverClass: 'group-hover:text-cyan-200',
    modalHoverClass: 'hover:border-cyan-400/60 hover:bg-cyan-500/10'
  }
];

const QUICK_PAGES = [
  { label: 'Overview', path: '/overview', desc: 'Ecosystem home & live demo' },
  { label: 'Architecture', path: '/architecture', desc: 'Platform suite & 24-service matrix' },
  { label: 'Mission', path: '/mission', desc: 'Paperless continuity manifesto' },
  { label: 'Contact Us', path: '/concierge', desc: 'Book hospital demo & Mumbai HQ' }
];

const PRODUCT_PATHS = new Set(PRODUCT_ITEMS.map((p) => p.path));

export default function MainHeader({ isMenuOpen = false, onOpenMenu }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [productsOpen, setProductsOpen] = useState(false);
  const [hoveredProduct, setHoveredProduct] = useState(null);
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [switcherQuery, setSwitcherQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);

  const productsWrapRef = useRef(null);
  const closeTimerRef = useRef(null);
  const searchInputRef = useRef(null);

  const currentPath = location.pathname;
  const isOverview = currentPath === '/overview' || currentPath === '/';
  const isProductRoute = PRODUCT_PATHS.has(currentPath);

  // Clear hover timer on unmount
  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  // Scroll-aware header surface transition (guarded against redundant React state updates)
  useEffect(() => {
    let rafId = null;
    let lastScrolled = window.scrollY > 24;
    const update = () => {
      rafId = null;
      const next = window.scrollY > 24;
      if (next !== lastScrolled) {
        lastScrolled = next;
        setScrolled(next);
      }
    };
    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };
    setScrolled(lastScrolled);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Close menus on route change
  useEffect(() => {
    setProductsOpen(false);
    setHoveredProduct(null);
    setSwitcherOpen(false);
    setSwitcherQuery('');
  }, [currentPath]);

  // Focus search input when launcher opens
  useEffect(() => {
    if (switcherOpen) {
      const id = requestAnimationFrame(() => searchInputRef.current?.focus());
      return () => cancelAnimationFrame(id);
    }
    setSwitcherQuery('');
  }, [switcherOpen]);

  // Close dropdown / switcher on outside click, Escape, or Cmd/Ctrl+K shortcut
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (productsOpen && productsWrapRef.current && !productsWrapRef.current.contains(e.target)) {
        setProductsOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setProductsOpen(false);
        setSwitcherOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        const tag = document.activeElement?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
          if (!switcherOpen) return;
        }
        e.preventDefault();
        setProductsOpen(false);
        setSwitcherOpen((prev) => !prev);
      }
    };
    document.addEventListener('click', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [productsOpen, switcherOpen]);

  const openProducts = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setProductsOpen(true);
  };

  const scheduleCloseProducts = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setProductsOpen(false);
      setHoveredProduct(null);
    }, 150);
  };

  const q = switcherQuery.trim().toLowerCase();
  const filteredProducts = q
    ? PRODUCT_ITEMS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.audience.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q)
    )
    : PRODUCT_ITEMS;

  const filteredPages = q
    ? QUICK_PAGES.filter(
      (p) => p.label.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q)
    )
    : QUICK_PAGES;

  const navItemBase =
    'relative px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 inline-flex items-center gap-1.5';
  const activeNavClass = `${navItemBase} bg-gradient-to-r from-purple-600/90 to-fuchsia-600/90 border-fuchsia-300/40 text-white shadow-[0_0_22px_rgba(217,70,239,0.42)]`;
  const inactiveNavClass = `${navItemBase} border-transparent text-purple-100/80 hover:text-white hover:bg-white/[0.08] hover:border-fuchsia-400/35 hover:shadow-[0_0_16px_rgba(217,70,239,0.2)] hover:-translate-y-[0.5px]`;

  return (
    <>
      <header
        id="main-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${scrolled || productsOpen
          ? 'bg-[#120422]/[0.96] backdrop-blur-sm border-b border-purple-400/20 shadow-[0_14px_42px_rgba(5,1,12,0.72)]'
          : 'bg-[#150227]/85 border-b border-purple-300/10'
          }`}
      >
        <div
          className={`max-w-[1380px] mx-auto px-4 sm:px-8 flex items-center justify-between gap-4 transition-all duration-300 ${scrolled ? 'h-16' : 'h-[72px]'
            }`}
        >
          {/* Left: Unified Brand Mark Matching Official RB CUREXIA Lockup */}
          <Link
            to="/overview"
            onClick={(e) => {
              if (isOverview) {
                e.preventDefault();
                window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
              }
            }}
            className="flex items-center gap-2.5 sm:gap-3 py-1 pr-2 transition-all group shrink-0"
          >
            <img
              src="/assets/rbcurexia-monogram-sm.webp"
              alt="RB"
              width="36"
              height="36"
              fetchPriority="high"
              decoding="async"
              className="h-8 w-8 sm:h-9 sm:w-9 object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-[0_0_12px_rgba(237,232,208,0.22)]"
            />
            <span className="font-display font-semibold tracking-[0.2em] text-[18px] sm:text-[21px] text-[#EDE8D0] uppercase leading-none transition-colors group-hover:text-white">
              CUREXIA
            </span>
          </Link>

          {/* Center: Interactive Inline Primary Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1 relative"
          >
            <Link
              to="/overview"
              onClick={(e) => {
                if (isOverview) {
                  e.preventDefault();
                  window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
                }
              }}
              className={`group ${isOverview ? activeNavClass : inactiveNavClass}`}
            >
              <span>Overview</span>
            </Link>

            {/* Interactive Products Mega-Menu Trigger */}
            <div
              ref={productsWrapRef}
              className="relative"
              onMouseEnter={openProducts}
              onMouseLeave={scheduleCloseProducts}
            >
              <button
                id="btn-products-dropdown"
                type="button"
                aria-expanded={productsOpen}
                aria-controls="products-mega-menu"
                onClick={() => setProductsOpen((prev) => !prev)}
                className={`${isProductRoute
                  ? activeNavClass
                  : productsOpen
                    ? `${navItemBase} text-white bg-white/[0.09] shadow-[0_0_18px_rgba(168,85,247,0.25)]`
                    : inactiveNavClass
                  } cursor-pointer`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-400 animate-pulse" />
                <span>Products</span>
                <span className="px-1.5 py-0.5 rounded-full bg-fuchsia-500/25 text-fuchsia-200 font-mono text-[10px] leading-none">
                  6
                </span>
                <svg
                  className={`w-3.5 h-3.5 text-fuchsia-300 transition-transform duration-200 ${productsOpen ? 'rotate-180' : ''
                    }`}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>

              {/* Solid Opaque Dark-Purple Mega-Menu Dropdown (Zero Transparency Over Light Sections) */}
              {productsOpen && (
                <div
                  id="products-mega-menu"
                  onMouseEnter={openProducts}
                  onMouseLeave={scheduleCloseProducts}
                  className="absolute left-1/2 -translate-x-1/2 top-[calc(100%+14px)] w-[760px] rounded-3xl bg-[#130524] border border-purple-400/35 shadow-[0_32px_90px_rgba(0,0,0,0.9),0_0_50px_rgba(217,70,239,0.22)] p-5 z-50"
                >
                  <div className="grid grid-cols-12 gap-4">
                    <div className="col-span-8 space-y-2.5">
                      <div className="flex items-center justify-between px-1">
                        <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-fuchsia-300">
                          RB Curexia Product Suite
                        </span>
                        <span className="font-mono text-[10px] text-purple-200/80">
                          Hover to preview · Click to explore
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {PRODUCT_ITEMS.map((prod) => {
                          const isCurrent = currentPath === prod.path;
                          const isHovered = hoveredProduct?.id === prod.id;
                          return (
                            <Link
                              key={prod.id}
                              to={prod.path}
                              onMouseEnter={() => setHoveredProduct(prod)}
                              onFocus={() => setHoveredProduct(prod)}
                              onClick={() => setProductsOpen(false)}
                              className={`p-3 rounded-2xl border transition-all group ${isCurrent || isHovered
                                ? prod.activeCardClass
                                : `bg-[#1B0836] border-[#33165B] ${prod.hoverClass}`
                                }`}
                            >
                              <div className="flex items-center justify-between mb-1">
                                <span
                                  className={`font-display font-semibold text-sm text-white flex items-center gap-1.5 ${prod.titleHoverClass}`}
                                >
                                  <span className={`w-1.5 h-1.5 rounded-full ${prod.dotClass}`} />
                                  {prod.name}
                                </span>
                                <span
                                  className={`font-mono text-[10px] px-2 py-0.5 rounded-full ${prod.badgeClass}`}
                                >
                                  {prod.audience}
                                </span>
                              </div>
                              <p className="text-[11px] text-purple-100/85 leading-snug">
                                {prod.desc}
                              </p>
                            </Link>
                          );
                        })}
                      </div>
                    </div>

                    {/* Solid Opaque Interactive Right Spotlight Card */}
                    <div className="col-span-4 rounded-2xl bg-gradient-to-b from-[#250B47] to-[#0D041B] border border-[#401D6E] p-4 flex flex-col justify-between transition-all">
                      {hoveredProduct ? (
                        <>
                          <div className="space-y-2.5">
                            <div className="flex items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-fuchsia-200">
                                <span className={`w-1.5 h-1.5 rounded-full ${hoveredProduct.dotClass} animate-pulse`} />
                                {hoveredProduct.audience}
                              </span>
                              <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#311258] text-amber-200 border border-purple-400/25">
                                {hoveredProduct.metric}
                              </span>
                            </div>
                            <h4 className="font-display font-bold text-lg text-white leading-snug">
                              {hoveredProduct.name}
                            </h4>
                            <p className="text-[11px] text-purple-100/85 leading-relaxed">
                              {hoveredProduct.detail}
                            </p>
                            <span className="inline-block font-mono text-[10px] text-purple-200/80">
                              {hoveredProduct.domain}
                            </span>
                          </div>
                          <Link
                            to={hoveredProduct.path}
                            onClick={() => setProductsOpen(false)}
                            className="mt-4 inline-flex items-center justify-between px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#9333EA] to-[#D946EF] hover:brightness-110 text-xs font-semibold text-white transition-all"
                          >
                            <span>Open {hoveredProduct.name}</span>
                            <span>→</span>
                          </Link>
                        </>
                      ) : (
                        <>
                          <div className="space-y-2">
                            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-amber-200">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                              Unified Ecosystem
                            </span>
                            <h4 className="font-display font-bold text-base text-white leading-snug">
                              Built by RB Curexia
                            </h4>
                            <p className="text-[11px] text-purple-100/85 leading-relaxed">
                              Every product shares one encrypted clinical backbone—so clinics, hospitals, labs, pharmacies, and doctors stay synced in real time.
                            </p>
                          </div>
                          <Link
                            to="/architecture"
                            onClick={() => setProductsOpen(false)}
                            className="mt-4 inline-flex items-center justify-between px-3.5 py-2 rounded-xl bg-[#2E1154] hover:bg-[#9333EA] border border-purple-400/25 text-xs font-semibold text-white transition-colors"
                          >
                            <span>Explore Architecture</span>
                            <span>→</span>
                          </Link>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/architecture"
              className={currentPath === '/architecture' ? activeNavClass : inactiveNavClass}
            >
              Architecture
            </Link>
            <Link
              to="/mission"
              className={currentPath === '/mission' ? activeNavClass : inactiveNavClass}
            >
              Mission
            </Link>
            <Link
              to="/concierge"
              className={currentPath === '/concierge' ? activeNavClass : inactiveNavClass}
            >
              Contact Us
            </Link>
          </nav>

          {/* Right: Live Mesh Status Pill + 9-Dot App Switcher + Book a Demo CTA */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setSwitcherOpen(true)}
              className="hidden xl:inline-flex items-center gap-2 h-9 px-3.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-emerald-400/25 hover:border-emerald-400/50 transition-all cursor-pointer group"
              title="All 7 Ecosystem Nodes Online · Open Quick Switcher (⌘K)"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-emerald-200 group-hover:text-white">
                Mesh Live · &lt; 42ms
              </span>
            </button>

            <button
              id="btn-app-grid"
              type="button"
              aria-expanded={switcherOpen}
              aria-controls="app-switcher-modal"
              aria-label="Open Ecosystem App Switcher (Cmd+K)"
              onClick={() => setSwitcherOpen(true)}
              title="Quick Switcher (⌘K)"
              className="h-9 px-2.5 sm:px-3 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-purple-300/20 hover:border-fuchsia-400/60 flex items-center gap-2 text-purple-200 hover:text-white transition-all cursor-pointer group"
            >
              <svg
                className="w-3.5 h-3.5 text-fuchsia-300 group-hover:rotate-90 transition-transform duration-300"
                viewBox="0 0 16 16"
                fill="currentColor"
              >
                <circle cx="3" cy="3" r="1.4" />
                <circle cx="8" cy="3" r="1.4" />
                <circle cx="13" cy="3" r="1.4" />
                <circle cx="3" cy="8" r="1.4" />
                <circle cx="8" cy="8" r="1.4" />
                <circle cx="13" cy="8" r="1.4" />
                <circle cx="3" cy="13" r="1.4" />
                <circle cx="8" cy="13" r="1.4" />
                <circle cx="13" cy="13" r="1.4" />
              </svg>
              <span className="hidden xl:inline font-mono text-[10px] tracking-wider text-purple-200/75 group-hover:text-white">
                ⌘K
              </span>
            </button>

            <span className="hidden sm:block h-5 w-px bg-purple-300/15" aria-hidden="true" />

            {/* Mobile & Tablet Slide-Over Menu Trigger */}
            <button
              id="btn-menu-trigger"
              type="button"
              onClick={onOpenMenu}
              aria-label="Open Mobile Navigation Menu"
              aria-expanded={isMenuOpen}
              aria-controls="editorial-menu-overlay"
              className="lg:hidden w-9 h-9 rounded-full bg-white/[0.04] border border-purple-300/20 hover:border-fuchsia-400/55 flex flex-col items-center justify-center gap-1.5 text-purple-100 cursor-pointer transition-colors"
            >
              <span className="w-4 h-[1.5px] bg-current rounded-full" />
              <span className="w-4 h-[1.5px] bg-current rounded-full" />
            </button>

            <Link
              to="/concierge#concierge-form-section"
              className="btn-glow py-2 px-4 sm:px-5 text-xs hidden sm:inline-flex group"
            >
              <span>Book a Demo</span>
              <span className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
            </Link>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="h-[1px] w-full bg-gradient-to-r from-transparent via-fuchsia-400/25 to-transparent pointer-events-none"
        />
      </header>

      {/* Interactive Ecosystem App Switcher & Quick-Jump Modal (9-Dot / Cmd+K) */}
      {switcherOpen && (
        <div
          id="app-switcher-modal"
          role="dialog"
          aria-modal="true"
          aria-label="RB Curexia Ecosystem App Launcher"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSwitcherOpen(false);
          }}
          className="fixed inset-0 z-[105] flex items-center justify-center p-4 bg-[#07020E]/85 backdrop-blur-xl"
        >
          <div className="w-full max-w-2xl rounded-3xl bg-[#16072B] border border-fuchsia-400/25 shadow-[0_30px_90px_rgba(217,70,239,0.28)] p-6 sm:p-8 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-fuchsia-300">
                  RB CUREXIA ECOSYSTEM
                </span>
                <h3 className="font-display text-2xl font-bold text-white">
                  Launch any <span className="grad-serif">platform.</span>
                </h3>
              </div>
              <button
                id="btn-close-switcher"
                type="button"
                aria-label="Close App Switcher"
                onClick={() => setSwitcherOpen(false)}
                className="w-9 h-9 rounded-full bg-white/10 text-white hover:bg-fuchsia-500/30 flex items-center justify-center cursor-pointer transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Instant Search Filter inside App Launcher */}
            <div className="relative">
              <input
                ref={searchInputRef}
                type="text"
                value={switcherQuery}
                onChange={(e) => setSwitcherQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    const firstTarget = filteredProducts[0]?.path || filteredPages[0]?.path;
                    if (firstTarget) {
                      setSwitcherOpen(false);
                      navigate(firstTarget);
                    }
                  }
                }}
                placeholder="Search Panacea, Labonix, PharmiXO, PulsePort, CureNEST, or pages..."
                className="w-full px-4 py-2.5 rounded-xl bg-[#0D041B] border border-purple-400/25 text-sm text-white placeholder-purple-300/45 focus:outline-none focus:border-fuchsia-400/70 transition-colors"
              />
              {switcherQuery && (
                <button
                  type="button"
                  onClick={() => setSwitcherQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-purple-300 hover:text-white cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>

            {filteredProducts.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {filteredProducts.map((prod) => (
                  <Link
                    key={prod.id}
                    to={prod.path}
                    onClick={() => setSwitcherOpen(false)}
                    className={`p-4 rounded-2xl bg-white/[0.04] border border-white/10 transition-all group ${prod.modalHoverClass}`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className={`inline-block w-2 h-2 rounded-full ${prod.dotClass}`} />
                      <span className="font-mono text-[10px] text-purple-200/70">
                        {prod.metric}
                      </span>
                    </div>
                    <p className="font-display font-semibold text-white text-sm group-hover:text-fuchsia-200 transition-colors">
                      {prod.name}
                    </p>
                    <p className="text-[11px] text-purple-200/75 mt-0.5">{prod.desc}</p>
                  </Link>
                ))}
              </div>
            )}

            {/* Quick Company Navigation */}
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-2">
                {filteredPages.map((page) => (
                  <Link
                    key={page.path}
                    to={page.path}
                    onClick={() => setSwitcherOpen(false)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${currentPath === page.path
                      ? 'bg-fuchsia-500/30 border border-fuchsia-400/50 text-white'
                      : 'bg-white/[0.06] hover:bg-purple-500/25 text-purple-100'
                      }`}
                  >
                    {page.label}
                  </Link>
                ))}
              </div>
              <Link
                to="/concierge"
                onClick={() => setSwitcherOpen(false)}
                className="btn-glow py-2 px-4 text-xs"
              >
                Book a Demo →
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
