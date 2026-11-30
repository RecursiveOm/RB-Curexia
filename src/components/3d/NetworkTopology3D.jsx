import { useEffect, useRef, useState } from 'react';
import { CLINICIAN_NETWORK_NODES } from '../../data/ecosystemData.js';

export default function NetworkTopology3D() {
  const [selectedNode, setSelectedNode] = useState(CLINICIAN_NETWORK_NODES[0]);
  const [activeClanFilter, setActiveClanFilter] = useState('All');
  const canvasRef = useRef(null);

  const clans = [
    'All',
    'Clinical Operations',
    'Cardiology Clan',
    'Research Clan',
    'Hospital Network',
    'Surgical Clan',
    'Critical Care Clan'
  ];

  const nodePositions = [
    { left: '50%', top: '8%' },
    { left: '87%', top: '28%' },
    { left: '85%', top: '74%' },
    { left: '50%', top: '92%' },
    { left: '15%', top: '74%' },
    { left: '13%', top: '28%' }
  ];

  const filteredNodes =
    activeClanFilter === 'All'
      ? CLINICIAN_NETWORK_NODES
      : CLINICIAN_NETWORK_NODES.filter((n) => n.clan === activeClanFilter);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animId = null;
    let inView = true;
    const width = (canvas.width = 440);
    const height = (canvas.height = 440);
    let pulseOffset = 0;

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const centerX = width / 2;
      const centerY = height / 2;

      if (!reduced) pulseOffset += 0.015;

      nodePositions.forEach((_, idx) => {
        const angle = (idx / nodePositions.length) * Math.PI * 2 - Math.PI / 2;
        const targetX = centerX + Math.cos(angle) * 165;
        const targetY = centerY + Math.sin(angle) * 165;

        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(targetX, targetY);
        ctx.strokeStyle =
          selectedNode.id === idx
            ? 'rgba(217, 70, 239, 0.55)'
            : 'rgba(168, 85, 247, 0.22)';
        ctx.lineWidth = selectedNode.id === idx ? 2 : 1;
        ctx.stroke();

        if (!reduced) {
          const t = (pulseOffset + idx * 0.25) % 1;
          const px = centerX + (targetX - centerX) * t;
          const py = centerY + (targetY - centerY) * t;

          // Cheap radial halo instead of costly canvas shadowBlur per frame
          ctx.beginPath();
          ctx.arc(px, py, selectedNode.id === idx ? 7 : 5, 0, Math.PI * 2);
          ctx.fillStyle = selectedNode.id === idx ? 'rgba(253, 186, 116, 0.25)' : 'rgba(217, 70, 239, 0.22)';
          ctx.fill();

          ctx.beginPath();
          ctx.arc(px, py, selectedNode.id === idx ? 3.5 : 2.2, 0, Math.PI * 2);
          ctx.fillStyle = selectedNode.id === idx ? '#FDBA74' : '#D946EF';
          ctx.fill();
        }
      });

      if (!reduced && inView && !document.hidden) {
        animId = requestAnimationFrame(drawFrame);
      } else {
        animId = null;
      }
    };

    const startLoop = () => {
      if (animId === null && !reduced && inView && !document.hidden) {
        animId = requestAnimationFrame(drawFrame);
      }
    };

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              inView = entries[0]?.isIntersecting ?? true;
              if (inView) startLoop();
            },
            { rootMargin: '100px 0px', threshold: 0.01 }
          )
        : null;

    observer?.observe(canvas);
    const onVisibility = () => {
      if (!document.hidden && inView) startLoop();
    };
    document.addEventListener('visibilitychange', onVisibility);

    drawFrame();

    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      if (animId !== null) cancelAnimationFrame(animId);
    };
  }, [selectedNode]);

  return (
    <div className="w-full space-y-8 select-none">
      {/* Specialty Clan Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {clans.map((clan) => (
          <button
            key={clan}
            onClick={() => setActiveClanFilter(clan)}
            type="button"
            className={`px-3.5 py-1.5 rounded-full text-[11px] font-medium tracking-wider uppercase transition-all cursor-pointer ${activeClanFilter === clan
              ? 'bg-gradient-to-r from-purple-600 to-fuchsia-500 text-white shadow-md shadow-fuchsia-500/25'
              : 'bg-white/[0.04] border border-white/10 text-purple-200/75 hover:text-white hover:border-fuchsia-400/40'
              }`}
          >
            {clan}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Column: Responsive Orbital Topology (Selectable Cards on < 640px, Orbit Stage on sm+) */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center w-full">
          {/* Mobile (< 640px) Clean Selectable Grid so labels never clip */}
          <div className="w-full grid grid-cols-2 gap-2.5 sm:hidden">
            {filteredNodes.map((node) => {
              const isSelected = selectedNode.id === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedNode(node)}
                  className={`p-3.5 rounded-2xl border text-left flex items-center gap-2.5 transition-all cursor-pointer ${isSelected
                    ? 'bg-[#1D0A38] border-fuchsia-400 shadow-[0_0_20px_rgba(217,70,239,0.3)]'
                    : 'bg-[#140626] border-white/10 hover:border-purple-400/40'
                    }`}
                >
                  <span
                    className={`w-8 h-8 rounded-full font-display font-semibold text-[11px] flex items-center justify-center shrink-0 ${isSelected
                      ? 'bg-gradient-to-br from-purple-500 to-fuchsia-500 text-white'
                      : 'bg-purple-900/80 text-purple-100'
                      }`}
                  >
                    {node.initials}
                  </span>
                  <div className="min-w-0">
                    <span className="block text-xs font-semibold text-white truncate">
                      {node.name}
                    </span>
                    <span className="block text-[10px] font-mono text-fuchsia-300 truncate">
                      {node.role.split('·')[0]}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Desktop & Tablet (sm+) Dashed Violet/Magenta Orbiting Rings */}
          <div className="hidden sm:flex relative w-[420px] h-[420px] items-center justify-center">
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-10" />

            {/* Dashed Violet/Magenta Orbiting Rings */}
            <div className="orbit-ring absolute inset-3 rounded-full border border-dashed border-fuchsia-400/35 pointer-events-none" />
            <div className="orbit-ring-rev absolute inset-14 rounded-full border border-purple-400/25 pointer-events-none" />
            <div className="absolute inset-28 rounded-full border border-dashed border-amber-300/20 pointer-events-none" />

            {/* Central RB Core Hub */}
            <div className="relative z-20 w-24 h-24 rounded-full bg-gradient-to-br from-purple-600 to-fuchsia-600 shadow-[0_0_60px_rgba(217,70,239,0.65)] flex flex-col items-center justify-center p-3 text-center">
              <img
                src="/assets/rbcurexia-monogram-sm.webp"
                alt="RBCurexia Hub"
                width="40"
                height="40"
                loading="lazy"
                decoding="async"
                className="w-10 h-10 object-contain"
              />
              <span className="text-[9px] font-mono tracking-widest text-white uppercase mt-0.5">
                CORE HUB
              </span>
            </div>

            {/* 6 Clinician Nodes */}
            {CLINICIAN_NETWORK_NODES.map((node) => {
              const pos = nodePositions[node.id];
              const isSelected = selectedNode.id === node.id;
              const isFilteredIn = activeClanFilter === 'All' || node.clan === activeClanFilter;

              return (
                <button
                  key={node.id}
                  onClick={() => setSelectedNode(node)}
                  type="button"
                  style={{ left: pos.left, top: pos.top }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 z-30 px-3 py-2 rounded-2xl flex items-center gap-2.5 transition-all duration-300 cursor-pointer ${isSelected
                    ? 'bg-[#1D0A38] border-2 border-fuchsia-400 shadow-[0_0_24px_rgba(217,70,239,0.45)] scale-110 z-40'
                    : isFilteredIn
                      ? 'bg-[#140626]/95 border border-purple-400/35 hover:border-fuchsia-400/70 hover:scale-105'
                      : 'bg-[#140626]/40 border border-white/5 opacity-40'
                    }`}
                >
                  <span
                    className={`w-7 h-7 rounded-full font-display font-semibold text-[10px] flex items-center justify-center ${isSelected
                      ? 'bg-gradient-to-br from-purple-500 to-fuchsia-500 text-white'
                      : 'bg-purple-900/80 text-purple-100'
                      }`}
                  >
                    {node.initials}
                  </span>
                  <div className="text-left">
                    <span className="block text-[11px] font-semibold text-white leading-tight whitespace-nowrap">
                      {node.name}
                    </span>
                    <span className="block text-[10px] text-fuchsia-300/90 font-mono whitespace-nowrap">
                      {node.role.split('·')[0]}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Active Clinician Node Dossier */}
        <div className="lg:col-span-6 space-y-6">
          <div className="p-7 rounded-3xl bg-[#140626] border border-purple-400/25 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-[radial-gradient(circle,rgba(192,38,211,0.18)_0%,transparent_70%)] pointer-events-none" />

            <div className="space-y-4 relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/[0.08]">
                <span className="text-[10px] font-mono tracking-widest uppercase text-fuchsia-300">
                  {selectedNode.rank}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-[10px] font-mono text-emerald-300">
                  VERIFIED CLINICIAN
                </span>
              </div>

              <div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
                  {selectedNode.fullName}
                </h3>
                <p className="text-xs text-amber-200 font-mono mt-1">
                  Clan: {selectedNode.clan} · Location: {selectedNode.location}
                </p>
              </div>

              <p className="text-sm text-purple-100/80 leading-relaxed pt-1">
                {selectedNode.bio}
              </p>

              <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/[0.08]">
                  <span className="text-[10px] font-mono uppercase text-fuchsia-300 block">
                    TELEMETRY HIGHWAY
                  </span>
                  <span className="text-xs text-white font-medium">
                    Continuous EHR Case Synced
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/[0.08]">
                  <span className="text-[10px] font-mono uppercase text-cyan-300 block">
                    COLLABORATION STATUS
                  </span>
                  <span className="text-xs text-white font-medium">
                    Active Multi-Center Board
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
