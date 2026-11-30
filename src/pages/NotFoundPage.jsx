import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="w-full min-h-[70vh] flex flex-col items-center justify-center text-center px-6 py-32 relative z-10">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(217,70,239,0.22)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-xl mx-auto space-y-6 relative z-10">
        <span className="px-3.5 py-1.5 rounded-full bg-rose-500/15 border border-rose-400/35 text-rose-300 font-mono text-xs uppercase tracking-widest inline-block">
          TELEMETRY ERROR · 404
        </span>

        <h1 className="font-display font-bold text-4xl sm:text-6xl text-white">
          Requested Node{' '}
          <span className="grad-serif">Offline.</span>
        </h1>

        <p className="text-sm sm:text-base text-purple-100/75 leading-relaxed">
          The architectural pathway or dossier you requested is not indexed within the active RBCurexia clinical network directory.
        </p>

        <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
          <Link to="/overview" className="btn-glow">
            Return to Overview →
          </Link>
          <Link to="/concierge" className="btn-ghost-dark">
            Contact Desk
          </Link>
        </div>
      </div>
    </div>
  );
}
