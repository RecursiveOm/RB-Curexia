import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SPECIALIZED_PRODUCTS, MUMBAI_HQ_INFO } from '../../data/ecosystemData.js';

const COMPANY_PAGES = [
  { label: 'Overview', path: '/overview', desc: 'Ecosystem introduction & live clinical workflows' },
  { label: 'Architecture', path: '/architecture', desc: '4 healthcare nodes & 24-service matrix' },
  { label: 'Mission', path: '/mission', desc: 'Digital continuity manifesto & clinical pillars' },
  { label: 'Contact Us', path: '/concierge', desc: 'Hospital demos, seminars & Mumbai HQ' }
];

export default function NavigationOverlay({ isOpen, onClose }) {
  const location = useLocation();
  const [productsExpanded, setProductsExpanded] = useState(true);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const currentPath = location.pathname;

  return (
    <div
      id="editorial-menu-overlay"
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-[70] bg-[#0B0314]/95 backdrop-blur-lg flex flex-col justify-between px-5 sm:px-10 py-5 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isOpen
          ? 'opacity-100 pointer-events-auto translate-y-0'
          : 'opacity-0 pointer-events-none -translate-y-4'
      }`}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
        <Link to="/overview" onClick={onClose} className="flex items-center gap-2.5">
          <img
            src="/assets/rbcurexia-monogram-sm.webp"
            alt="RB"
            width="32"
            height="32"
            className="h-8 w-8 object-contain"
          />
          <span className="font-display font-semibold tracking-[0.2em] text-[18px] text-[#EDE8D0] uppercase leading-none">
            CUREXIA
          </span>
        </Link>

        <button
          id="btn-close-menu"
          type="button"
          onClick={onClose}
          className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.06] border border-white/15 text-xs font-medium text-purple-100 hover:border-fuchsia-400/60 transition-colors cursor-pointer"
        >
          <span>Close</span>
          <span className="text-sm leading-none">✕</span>
        </button>
      </div>

      {/* Scrollable Navigation Body */}
      <div className="flex-1 overflow-y-auto py-6 space-y-6">
        {/* Company Pages */}
        <nav aria-label="Mobile Navigation" className="space-y-2">
          <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-fuchsia-300 block mb-2">
            COMPANY &amp; ARCHITECTURE
          </span>
          {COMPANY_PAGES.map((item) => {
            const isActive =
              currentPath === item.path ||
              (item.path === '/overview' && currentPath === '/');

            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-600/30 to-fuchsia-600/20 border-fuchsia-400/50 text-white'
                    : 'bg-white/[0.03] border-white/[0.08] text-purple-100 hover:border-purple-400/40'
                }`}
              >
                <div>
                  <span className="font-display font-semibold text-base block">{item.label}</span>
                  <span className="text-xs text-purple-200/70">{item.desc}</span>
                </div>
                <span className="text-fuchsia-300 text-sm">→</span>
              </Link>
            );
          })}
        </nav>

        {/* Expandable Products Section */}
        <div className="rounded-2xl bg-[#140626] border border-purple-400/20 overflow-hidden">
          <button
            type="button"
            aria-expanded={productsExpanded}
            onClick={() => setProductsExpanded((prev) => !prev)}
            className="w-full flex items-center justify-between p-4 text-left cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <span className="font-display font-semibold text-base text-white">Products</span>
              <span className="px-2 py-0.5 rounded-full bg-fuchsia-500/25 text-fuchsia-200 font-mono text-[10px]">
                6
              </span>
            </div>
            <svg
              className={`w-4 h-4 text-fuchsia-300 transition-transform duration-200 ${
                productsExpanded ? 'rotate-180' : ''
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

          {productsExpanded && (
            <div className="px-4 pb-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 border-t border-white/[0.06] pt-3">
              {SPECIALIZED_PRODUCTS.map((prod) => {
                const isActive = currentPath === prod.path;
                return (
                  <div
                    key={prod.id}
                    className={`p-3.5 rounded-xl border transition-all flex flex-col justify-between gap-2 ${
                      isActive
                        ? 'bg-fuchsia-500/15 border-fuchsia-400/60'
                        : 'bg-white/[0.03] border-white/10 hover:border-purple-400/50'
                    }`}
                  >
                    <Link to={prod.path} onClick={onClose} className="block">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-fuchsia-300 block mb-0.5">
                        {prod.badge}
                      </span>
                      <span className="font-display text-sm font-semibold text-white block">
                        {prod.name}
                      </span>
                      <span className="text-[11px] text-purple-200/70 block mt-0.5">
                        {prod.tagline}
                      </span>
                    </Link>
                    {prod.liveUrl && (
                      <a
                        href={prod.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[10px] font-mono text-amber-200 hover:text-white inline-flex items-center gap-1 self-start"
                      >
                        <span>{prod.liveUrl.replace('https://', '').replace('/', '')}</span>
                        <span>↗</span>
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Mumbai HQ & Direct Contact Us */}
        <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] space-y-2">
          <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-purple-300 block">
            MUMBAI HQ &amp; CONTACT US
          </span>
          <p className="font-display text-lg text-white">{MUMBAI_HQ_INFO.phone}</p>
          <p className="font-mono text-xs text-fuchsia-300">{MUMBAI_HQ_INFO.email}</p>
          <p className="text-xs text-purple-200/70 leading-relaxed pt-1">
            {MUMBAI_HQ_INFO.campus1}
          </p>
        </div>
      </div>

      {/* Bottom CTA Bar */}
      <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3">
        <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-purple-300/70">
          MUMBAI · PUNE · INDIA
        </span>
        <Link to="/concierge#concierge-form-section" onClick={onClose} className="btn-glow py-2.5 px-5 text-xs">
          Book a Demo →
        </Link>
      </div>
    </div>
  );
}
