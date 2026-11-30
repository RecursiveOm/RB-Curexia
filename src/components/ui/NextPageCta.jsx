import { Link } from 'react-router-dom';
import MaskedHeading from '../animations/MaskedHeading.jsx';

export default function NextPageCta({
  nextNum = '02',
  nextLabel = 'Mission',
  title = 'Explore Our Mission & Core Philosophy',
  description = 'Discover the human-centered clinical philosophy driving RBCurexia across Mumbai and Maharashtra.',
  link = '/mission'
}) {
  return (
    <section className="relative z-10 w-full py-16 sm:py-20 px-5 sm:px-10 lg:px-14 overflow-hidden">
      <div className="w-full max-w-[1360px] mx-auto rounded-[2rem] bg-gradient-to-br from-[#1C0A36] via-[#140626] to-[#0D041B] border border-fuchsia-400/25 p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 relative overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.55)] reveal-scale">
        <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(217,70,239,0.18)_0%,transparent_70%)] pointer-events-none" />

        <div className="max-w-2xl space-y-3 relative z-10">
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-mono tracking-widest uppercase text-fuchsia-300 font-semibold">
              NEXT UP · {nextNum} {nextLabel.toUpperCase()}
            </span>
            <span className="w-6 h-[1px] bg-white/20" />
            <span className="text-[10px] font-mono tracking-wider uppercase text-amber-200">
              CONTINUE JOURNEY
            </span>
          </div>
          <MaskedHeading
            as="h2"
            title={title}
            className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight"
          />
          <p className="text-sm sm:text-base text-purple-100/75 leading-relaxed">
            {description}
          </p>
        </div>

        <div className="flex items-center gap-4 relative z-10 shrink-0">
          <Link to={link} className="btn-white-glow">
            <span>Proceed to {nextLabel}</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
