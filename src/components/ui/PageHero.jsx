import { Link } from 'react-router-dom';
import PageThemedVisual from '../animations/PageThemedVisual.jsx';
import MaskedHeading from '../animations/MaskedHeading.jsx';

export default function PageHero({
  eyebrowNum = '01',
  eyebrowText = 'HEALTHCARE ECOSYSTEM',
  title = '',
  highlight = '',
  description = '',
  primaryCtaText = 'Explore The Platform',
  primaryCtaLink = '/panacea',
  secondaryCtaText = 'Book a Demo',
  secondaryCtaLink = '/concierge',
  pageId = '',
  liveUrl = '',
  liveUrlLabel = '',
  children
}) {
  return (
    <section className="relative z-10 w-full pt-32 sm:pt-36 pb-16 sm:pb-20 px-5 sm:px-10 lg:px-14 overflow-hidden bg-[radial-gradient(ellipse_at_20%_15%,rgba(168,85,247,0.24),transparent_55%),radial-gradient(ellipse_at_85%_35%,rgba(217,70,239,0.18),transparent_50%)]">
      <div className="w-full max-w-[1360px] mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column */}
          <div className={`${pageId === 'architecture' ? 'lg:col-span-6' : 'lg:col-span-7'} space-y-6`}>
            {liveUrl && (
              <div className="pb-1">
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-fuchsia-500/15 border border-fuchsia-400/35 hover:border-fuchsia-300 shadow-[0_0_24px_rgba(217,70,239,0.22)] hover:shadow-[0_0_32px_rgba(217,70,239,0.38)] transition-all duration-300"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400 shadow-[0_0_8px_#34D399]" />
                  </span>
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-fuchsia-100 group-hover:text-white uppercase">
                    {liveUrlLabel || `Visit Live Application · ${liveUrl.replace('https://', '').replace(/\/$/, '')}`}
                  </span>
                  <span className="text-amber-200 font-mono text-xs group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                    ↗
                  </span>
                </a>
              </div>
            )}

            <div className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-purple-300/15">
              <span className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-fuchsia-300">
                {eyebrowNum} · {eyebrowText}
              </span>
              <span className="w-4 h-[1px] bg-white/20" />
              <span className="text-[10px] font-mono tracking-[0.16em] uppercase text-purple-200/75">
                RBCUREXIA ECOSYSTEM
              </span>
            </div>

            <MaskedHeading
              as="h1"
              immediate
              title={title}
              highlight={highlight}
              highlightClass="grad-serif"
              className={`font-display font-bold text-4xl sm:text-5xl ${
                pageId === 'architecture' ? 'lg:text-[52px]' : 'lg:text-[60px]'
              } leading-[1.06] text-white tracking-tight`}
            />

            <p className="text-base sm:text-lg text-purple-100/75 font-light max-w-xl leading-relaxed">
              {description}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              {primaryCtaText && primaryCtaLink && (
                primaryCtaLink.startsWith('http') ? (
                  <a
                    href={primaryCtaLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-glow group"
                  >
                    <span>{primaryCtaText}</span>
                    <span className="transition-transform duration-300 group-hover:translate-x-0.5">↗</span>
                  </a>
                ) : primaryCtaLink.startsWith('#') ? (
                  <a href={primaryCtaLink} className="btn-glow group">
                    <span>{primaryCtaText}</span>
                    <span className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
                  </a>
                ) : (
                  <Link to={primaryCtaLink} className="btn-glow group">
                    <span>{primaryCtaText}</span>
                    <span className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
                  </Link>
                )
              )}

              {secondaryCtaText && secondaryCtaLink && (
                secondaryCtaLink.startsWith('http') ? (
                  <a
                    href={secondaryCtaLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost-dark"
                  >
                    <span>{secondaryCtaText}</span>
                  </a>
                ) : secondaryCtaLink.startsWith('#') ? (
                  <a href={secondaryCtaLink} className="btn-ghost-dark">
                    <span>{secondaryCtaText}</span>
                  </a>
                ) : (
                  <Link to={secondaryCtaLink} className="btn-ghost-dark">
                    <span>{secondaryCtaText}</span>
                  </Link>
                )
              )}
            </div>
          </div>

          {/* Right Column: Themed Visual */}
          <div className={`${pageId === 'architecture' ? 'lg:col-span-6' : 'lg:col-span-5'} relative flex items-center justify-center pt-4 lg:pt-0`}>
            {pageId ? <PageThemedVisual pageId={pageId} /> : children}
          </div>
        </div>
      </div>
    </section>
  );
}
