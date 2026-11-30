export default function PageThemedVisual({ pageId = 'pulseport' }) {
  return (
    <div className="relative w-full max-w-[560px] h-[390px] sm:h-[450px] flex items-center justify-center select-none overflow-visible">
      {/* 
        Keyframe Animations for Rotations, Sweeps, ECG Waves & Glowing Pulses
        All coordinate translations use SVG <animateTransform> to guarantee 
        parent transform="translate(X,Y)" is NEVER overridden by CSS!
      */}
      <style>{`
        @keyframes spin-slow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes spin-reverse {
          0% { transform: rotate(360deg); }
          100% { transform: rotate(0deg); }
        }
        @keyframes pulse-ring {
          0% { transform: scale(0.85); opacity: 0.8; }
          50% { transform: scale(1.2); opacity: 0.15; }
          100% { transform: scale(0.85); opacity: 0.8; }
        }
        @keyframes laser-sweep {
          0% { transform: translateY(0px); opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { transform: translateY(120px); opacity: 0; }
        }
        @keyframes ecg-flow {
          0% { stroke-dashoffset: 600; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes drip-fall {
          0% { transform: translateY(0px); opacity: 1; }
          70% { transform: translateY(28px); opacity: 0.9; }
          100% { transform: translateY(40px); opacity: 0; }
        }
        @keyframes radar-sweep-beam {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes beacon-glow {
          0%, 100% { filter: drop-shadow(0 0 10px rgba(56, 189, 248, 0.4)) drop-shadow(0 0 20px rgba(168, 85, 247, 0.3)); }
          50% { filter: drop-shadow(0 0 22px rgba(56, 189, 248, 0.8)) drop-shadow(0 0 35px rgba(168, 85, 247, 0.6)); }
        }
        @keyframes conduit-pulse-v {
          0% { transform: translateY(-24px); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateY(24px); opacity: 0; }
        }
        @keyframes conduit-pulse-h {
          0% { transform: translateX(-30px); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateX(30px); opacity: 0; }
        }
      `}</style>

      {/* ========================================================================= */}
      {/* 1. MISSION: Vertical Double Helix DNA Constellation                       */}
      {/* Exact Match to Reference Screenshot (media_1795203774875_631adae9.jpg)    */}
      {/* Features: Vertical twisting DNA with rungs, central glowing Cross badge,  */}
      {/* 3D orbiting particle ellipses, and 5 Connected Node Badges:              */}
      {/* Clinicians, Hospitals, Diagnostics, Pharmacies, Patients                  */}
      {/* Uses SVG <animateTransform> so coordinates NEVER collapse to (0,0)!       */}
      {/* ========================================================================= */}
      {pageId === 'mission' && (
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="absolute w-[360px] h-[360px] bg-fuchsia-600/15 rounded-full blur-[95px] pointer-events-none" />
          <div className="absolute w-[280px] h-[280px] bg-cyan-500/10 rounded-full blur-[80px] pointer-events-none" />

          <svg
            id="mission-paperless-svg"
            viewBox="0 0 580 390"
            width="100%"
            height="100%"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
            style={{ maxWidth: '600px', overflow: 'visible' }}
          >
            <defs>
              {/* Subtle Ambient Glow Behind Scanner & Digital Side */}
              <radialGradient id="pls-aura" cx="62%" cy="48%" r="50%">
                <stop offset="0%" stopColor="#D946EF" stopOpacity="0.22" />
                <stop offset="48%" stopColor="#38BDF8" stopOpacity="0.11" />
                <stop offset="100%" stopColor="#090412" stopOpacity="0" />
              </radialGradient>

              {/* Vertical Optical Scanner Beam Gradient */}
              <linearGradient id="pls-laser-vert" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
                <stop offset="18%" stopColor="#38BDF8" stopOpacity="0.95" />
                <stop offset="50%" stopColor="#E879F9" stopOpacity="1" />
                <stop offset="82%" stopColor="#FDBA74" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#FDBA74" stopOpacity="0" />
              </linearGradient>

              {/* Soft Volumetric Scanner Curtain Glow */}
              <linearGradient id="pls-curtain-glow" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#E879F9" stopOpacity="0" />
                <stop offset="50%" stopColor="#E879F9" stopOpacity="0.26" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
              </linearGradient>

              {/* Physical Paper Sheet Surface */}
              <linearGradient id="pls-paper-bg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#221C30" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#141020" stopOpacity="0.98" />
              </linearGradient>

              {/* Digital Glass Screen Surface */}
              <linearGradient id="pls-digital-bg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#16102C" stopOpacity="0.96" />
                <stop offset="55%" stopColor="#0D162B" stopOpacity="0.98" />
                <stop offset="100%" stopColor="#0B0E1D" stopOpacity="0.98" />
              </linearGradient>

              {/* Glowing Digital Border Gradient */}
              <linearGradient id="pls-digital-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="52%" stopColor="#E879F9" />
                <stop offset="100%" stopColor="#34D399" />
              </linearGradient>

              {/* Split Clip Paths */}
              <clipPath id="pls-clip-paper">
                <rect x="160" y="100" width="84" height="185" />
              </clipPath>
              <clipPath id="pls-clip-digital">
                <rect x="244" y="100" width="95" height="185" />
              </clipPath>

              {/* Glow Filters */}
              <filter id="pls-glow-laser" x="-120%" y="-15%" width="340%" height="130%">
                <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#E879F9" floodOpacity="0.85" />
              </filter>

              <filter id="pls-glow-cyan" x="-40%" y="-40%" width="180%" height="180%">
                <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#38BDF8" floodOpacity="0.85" />
              </filter>

              <filter id="pls-shadow" x="-15%" y="-15%" width="130%" height="130%">
                <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#000000" floodOpacity="0.55" />
              </filter>

              {/* Horizontal Data Flow Paths */}
              <path id="pls-flow-top" d="M 244 148 C 282 148, 294 134, 336 134" fill="none" />
              <path id="pls-flow-mid" d="M 244 192 L 336 192" fill="none" />
              <path id="pls-flow-bot" d="M 244 236 C 282 236, 294 250, 336 250" fill="none" />

              {/* Self-Contained Keyframes & Typography */}
              <style>{`
                .pls-mono {
                  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
                  letter-spacing: 0.09em;
                }
                .pls-mono-tight {
                  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
                  letter-spacing: 0.045em;
                }
                .pls-sans {
                  font-family: 'Inter', 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
                }

                @keyframes plsScanHeadMove {
                  0%, 100% { transform: translateY(0px); }
                  50% { transform: translateY(156px); }
                }
                @keyframes plsDashRight {
                  to { stroke-dashoffset: -28; }
                }
                @keyframes plsPaperDrift {
                  0%, 100% { transform: translateX(0px); }
                  50% { transform: translateX(4px); }
                }
                @keyframes plsPixelEmit {
                  0% { transform: translateX(0px) scale(0.8); opacity: 0; }
                  20% { opacity: 1; }
                  85% { opacity: 0.85; }
                  100% { transform: translateX(48px) scale(0.35); opacity: 0; }
                }
                @keyframes plsEcgDraw {
                  0% { stroke-dashoffset: 160; }
                  100% { stroke-dashoffset: 0; }
                }
                @keyframes plsPulseLive {
                  0%, 100% { opacity: 1; transform: scale(1); }
                  50% { opacity: 0.42; transform: scale(0.75); }
                }

                .pls-scan-beam {
                  animation: plsScanHeadMove 3.2s ease-in-out infinite;
                }
                .pls-rise-stream {
                  stroke-dasharray: 4 5;
                  animation: plsDashRight 1.35s linear infinite;
                }
                .pls-paper-move {
                  animation: plsPaperDrift 4.4s ease-in-out infinite;
                }
                .pls-shard {
                  animation: plsPixelEmit 2.2s ease-out infinite;
                }
                .pls-ecg-line {
                  stroke-dasharray: 160;
                  animation: plsEcgDraw 2.4s linear infinite;
                }
                .pls-live-dot {
                  transform-box: fill-box;
                  transform-origin: center;
                  animation: plsPulseLive 1.8s ease-in-out infinite;
                }
                @media (prefers-reduced-motion: reduce) {
                  .pls-scan-beam, .pls-rise-stream, .pls-paper-move, .pls-shard, .pls-ecg-line, .pls-live-dot {
                    animation: none !important;
                  }
                }
              `}</style>
            </defs>

            {/* Background Ambient Glow */}
            <ellipse cx="330" cy="190" rx="235" ry="155" fill="url(#pls-aura)" />

            {/* TOP ZONE HEADERS */}
            <text x="26" y="42" fill="#94A3B8" fontSize="8" fontWeight="700" className="pls-mono">BEFORE · PAPER RECORDS</text>
            <text x="244" y="42" textAnchor="middle" fill="#F0ABFC" fontSize="8" fontWeight="700" className="pls-mono">DIGITIZING</text>
            <text x="554" y="42" textAnchor="end" fill="#6EE7B7" fontSize="8" fontWeight="700" className="pls-mono">AFTER · 100% PAPERLESS</text>

            <line x1="26" y1="54" x2="554" y2="54" stroke="#FFFFFF" strokeOpacity="0.07" strokeWidth="1" />

            {/* STAGE 1 (LEFT): PHYSICAL PAPER MEDICAL CHARTS */}
            <g className="pls-paper-move" filter="url(#pls-shadow)">
              <g transform="translate(26, 118) rotate(-7)">
                <rect x="0" y="10" width="90" height="118" rx="6" fill="url(#pls-paper-bg)" stroke="#475569" strokeWidth="1.1" />
                <rect x="27" y="4" width="36" height="12" rx="3" fill="#334155" stroke="#64748B" strokeWidth="1" />
                <circle cx="45" cy="9" r="2" fill="#94A3B8" />
                <text x="12" y="34" fill="#64748B" fontSize="7.2" fontWeight="600" className="pls-mono-tight">WARD CHART</text>
                <line x1="12" y1="44" x2="76" y2="44" stroke="#475569" strokeWidth="1.2" />
                <path d="M 12 58 Q 22 53, 32 58 T 54 58 T 74 58" fill="none" stroke="#64748B" strokeWidth="1.1" />
                <path d="M 12 72 Q 24 68, 36 72 T 64 72" fill="none" stroke="#475569" strokeWidth="1.1" />
                <line x1="12" y1="88" x2="68" y2="88" stroke="#475569" strokeWidth="1" strokeDasharray="4 3" />
                <line x1="12" y1="102" x2="56" y2="102" stroke="#475569" strokeWidth="1" />
              </g>

              <g transform="translate(76, 146) rotate(4)">
                <path d="M 0 0 L 72 0 L 88 16 L 88 112 L 0 112 Z" fill="url(#pls-paper-bg)" stroke="#64748B" strokeWidth="1.15" />
                <path d="M 72 0 L 72 16 L 88 16 Z" fill="#2E2640" stroke="#64748B" strokeWidth="1" />
                <path d="M 14 -5 V 12 A 4 4 0 0 0 22 12 V 0" fill="none" stroke="#94A3B8" strokeWidth="1.2" strokeLinecap="round" />
                <text x="12" y="30" fill="#94A3B8" fontSize="7.2" fontWeight="600" className="pls-mono-tight">LAB SLIP</text>
                <line x1="12" y1="42" x2="74" y2="42" stroke="#475569" strokeWidth="1" />
                <line x1="12" y1="56" x2="74" y2="56" stroke="#475569" strokeWidth="1" />
                <line x1="12" y1="70" x2="62" y2="70" stroke="#64748B" strokeWidth="1" strokeDasharray="5 3" />
                <rect x="44" y="84" width="32" height="14" rx="2" fill="none" stroke="#FB7185" strokeWidth="0.9" strokeOpacity="0.7" transform="rotate(-6 60 91)" />
                <text x="60" y="93.5" textAnchor="middle" fill="#FDA4AF" fontSize="5.6" fontWeight="700" className="pls-mono-tight" transform="rotate(-6 60 91)">PAPER</text>
              </g>
            </g>

            {/* Small Animated Arrows Pulling Paper Into Scanner */}
            <g stroke="#94A3B8" strokeWidth="1.2" fill="none" strokeOpacity="0.65">
              <line x1="146" y1="192" x2="174" y2="192" className="pls-rise-stream" />
              <polyline points="170,188 175,192 170,196" />
            </g>

            {/* STAGE 2 (CENTER): MORPHING DOCUMENT CROSSING LASER BEAM */}
            <rect x="218" y="82" width="52" height="220" fill="url(#pls-curtain-glow)" />

            <g clipPath="url(#pls-clip-paper)" filter="url(#pls-shadow)">
              <rect x="180" y="122" width="128" height="140" rx="8" fill="url(#pls-paper-bg)" stroke="#94A3B8" strokeWidth="1.25" />
              <text x="193" y="148" fill="#CBD5E1" fontSize="16" fontWeight="700" className="pls-sans">Rx</text>
              <text x="218" y="146" fill="#64748B" fontSize="6.8" className="pls-mono-tight">MANUAL</text>
              <path d="M 192 168 Q 204 162, 214 168 T 238 168 T 262 168" fill="none" stroke="#94A3B8" strokeWidth="1.4" strokeLinecap="round" />
              <path d="M 192 188 Q 206 182, 218 188 T 246 188" fill="none" stroke="#94A3B8" strokeWidth="1.4" strokeLinecap="round" />
              <path d="M 192 208 Q 202 203, 214 208 T 242 208" fill="none" stroke="#64748B" strokeWidth="1.3" strokeLinecap="round" />
              <path d="M 192 228 Q 205 224, 220 228 T 246 228" fill="none" stroke="#64748B" strokeWidth="1.3" strokeLinecap="round" />
              <line x1="192" y1="248" x2="238" y2="248" stroke="#475569" strokeWidth="1" strokeDasharray="3 3" />
            </g>

            <g clipPath="url(#pls-clip-digital)">
              <rect x="180" y="122" width="128" height="140" rx="8" fill="#101830" fillOpacity="0.92" stroke="#38BDF8" strokeWidth="1.35" strokeDasharray="6 3" />
              <text x="252" y="144" fill="#7DD3FC" fontSize="6.8" fontWeight="700" className="pls-mono-tight">DIGITAL</text>
              <rect x="252" y="156" width="44" height="5" rx="2.5" fill="#38BDF8" />
              <rect x="252" y="170" width="36" height="5" rx="2.5" fill="#E879F9" />
              <rect x="252" y="184" width="46" height="5" rx="2.5" fill="#34D399" />
              <rect x="252" y="198" width="32" height="5" rx="2.5" fill="#FDBA74" />
              <circle cx="264" cy="226" r="10" fill="#064E3B" fillOpacity="0.7" stroke="#34D399" strokeWidth="1.2" />
              <path d="M 259.5 226 L 262.8 229.2 L 269 222.8" fill="none" stroke="#6EE7B7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <text x="279" y="229" fill="#6EE7B7" fontSize="6.2" fontWeight="700" className="pls-mono-tight">SYNC</text>
            </g>

            {/* VERTICAL OPTICAL LASER SCANNER LINE */}
            <g filter="url(#pls-glow-laser)">
              <line x1="244" y1="86" x2="244" y2="298" stroke="url(#pls-laser-vert)" strokeWidth="2.6" strokeLinecap="round" />
              <g className="pls-scan-beam">
                <circle cx="244" cy="114" r="5" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="2" />
                <line x1="232" y1="114" x2="256" y2="114" stroke="#38BDF8" strokeWidth="1.4" />
              </g>
            </g>

            {/* Emitting Digital Pixels */}
            <g>
              <rect x="248" y="136" width="5" height="5" rx="1" fill="#38BDF8" className="pls-shard" style={{ animationDelay: '0s' }} />
              <rect x="248" y="168" width="6" height="6" rx="1.2" fill="#E879F9" className="pls-shard" style={{ animationDelay: '0.45s' }} />
              <rect x="248" y="194" width="4.5" height="4.5" rx="1" fill="#34D399" className="pls-shard" style={{ animationDelay: '0.9s' }} />
              <rect x="248" y="224" width="5.5" height="5.5" rx="1.2" fill="#FDBA74" className="pls-shard" style={{ animationDelay: '1.35s' }} />
              <rect x="248" y="246" width="4.5" height="4.5" rx="1" fill="#7DD3FC" className="pls-shard" style={{ animationDelay: '1.8s' }} />
            </g>

            {/* Flowing Data Streams */}
            <g fill="none" strokeWidth="1.35" strokeOpacity="0.72">
              <use href="#pls-flow-top" stroke="#38BDF8" className="pls-rise-stream" />
              <use href="#pls-flow-mid" stroke="#E879F9" className="pls-rise-stream" />
              <use href="#pls-flow-bot" stroke="#34D399" className="pls-rise-stream" />
            </g>
            <circle r="2.6" fill="#38BDF8" filter="url(#pls-glow-cyan)">
              <animateMotion dur="1.7s" repeatCount="indefinite">
                <mpath href="#pls-flow-top" />
              </animateMotion>
            </circle>
            <circle r="2.8" fill="#E879F9" filter="url(#pls-glow-cyan)">
              <animateMotion dur="1.5s" begin="0.35s" repeatCount="indefinite">
                <mpath href="#pls-flow-mid" />
              </animateMotion>
            </circle>
            <circle r="2.6" fill="#34D399" filter="url(#pls-glow-cyan)">
              <animateMotion dur="1.8s" begin="0.7s" repeatCount="indefinite">
                <mpath href="#pls-flow-bot" />
              </animateMotion>
            </circle>

            {/* STAGE 3 (RIGHT): PAPERLESS DIGITAL HEALTHCARE DISPLAY */}
            <g filter="url(#pls-shadow)">
              <rect x="336" y="92" width="166" height="202" rx="16" fill="url(#pls-digital-bg)" stroke="url(#pls-digital-stroke)" strokeWidth="1.5" />

              <g transform="translate(362, 114)">
                <path d="M -11 5 H 11 C 14.5 5, 17 2.5, 17 -0.5 C 17 -3.5, 14.8 -5.5, 12 -6 C 10.6 -10.2, 6.5 -13, 1.5 -13 C -4 -13, -8.5 -9.2, -9.2 -4.2 C -12.6 -3.8, -15 -1.2, -15 1.8 C -15 3.8, -13.2 5, -11 5 Z" fill="#1C1236" stroke="#E879F9" strokeWidth="1.2" />
                <rect x="-1.2" y="-7.5" width="2.4" height="7.5" rx="0.6" fill="#EAE1C8" />
                <rect x="-3.8" y="-4.9" width="7.6" height="2.4" rx="0.6" fill="#EAE1C8" />
              </g>
              <text x="386" y="112" fill="#F8FAFC" fontSize="9.2" fontWeight="700" className="pls-mono-tight">DIGITAL EHR</text>
              <text x="386" y="123" fill="#6EE7B7" fontSize="6.8" fontWeight="600" className="pls-mono-tight">100% PAPERLESS</text>
              <circle cx="488" cy="112" r="3" fill="#34D399" className="pls-live-dot" />

              <line x1="348" y1="134" x2="490" y2="134" stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="1" />

              <text x="350" y="148" fill="#7DD3FC" fontSize="6.6" fontWeight="600" className="pls-mono-tight">LIVE VITALS · CONTINUOUS</text>
              <path d="M 350 170 L 372 170 L 378 164 L 384 176 L 391 154 L 398 180 L 405 167 L 413 170 L 440 170 L 446 164 L 452 176 L 459 156 L 466 179 L 473 168 L 488 170" fill="none" stroke="#34D399" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" filter="url(#pls-glow-cyan)" className="pls-ecg-line" />

              <rect x="348" y="190" width="142" height="24" rx="6" fill="#0B1326" stroke="#38BDF8" strokeOpacity="0.3" strokeWidth="0.9" />
              <circle cx="360" cy="202" r="4" fill="#064E3B" stroke="#34D399" strokeWidth="0.9" />
              <path d="M 358.2 202 L 359.6 203.4 L 362 200.6" fill="none" stroke="#6EE7B7" strokeWidth="1.1" strokeLinecap="round" />
              <text x="370" y="204.5" fill="#E2E8F0" fontSize="7.8" fontWeight="500" className="pls-sans">Digital e-Rx</text>
              <text x="482" y="204.5" textAnchor="end" fill="#7DD3FC" fontSize="6.4" fontWeight="700" className="pls-mono-tight">SIGNED</text>

              <rect x="348" y="220" width="142" height="24" rx="6" fill="#0B1326" stroke="#A855F7" strokeOpacity="0.3" strokeWidth="0.9" />
              <circle cx="360" cy="232" r="4" fill="#064E3B" stroke="#34D399" strokeWidth="0.9" />
              <path d="M 358.2 232 L 359.6 233.4 L 362 230.6" fill="none" stroke="#6EE7B7" strokeWidth="1.1" strokeLinecap="round" />
              <text x="370" y="234.5" fill="#E2E8F0" fontSize="7.8" fontWeight="500" className="pls-sans">Lab Reports</text>
              <text x="482" y="234.5" textAnchor="end" fill="#D8B4FE" fontSize="6.4" fontWeight="700" className="pls-mono-tight">SYNCED</text>

              <rect x="348" y="250" width="142" height="24" rx="6" fill="#0B1326" stroke="#34D399" strokeOpacity="0.3" strokeWidth="0.9" />
              <circle cx="360" cy="262" r="4" fill="#064E3B" stroke="#34D399" strokeWidth="0.9" />
              <path d="M 358.2 262 L 359.6 263.4 L 362 260.6" fill="none" stroke="#6EE7B7" strokeWidth="1.1" strokeLinecap="round" />
              <text x="370" y="264.5" fill="#E2E8F0" fontSize="7.8" fontWeight="500" className="pls-sans">Patient History</text>
              <text x="482" y="264.5" textAnchor="end" fill="#6EE7B7" fontSize="6.4" fontWeight="700" className="pls-mono-tight">AES-256</text>
            </g>

            {/* FAR-RIGHT CONNECTED CARE ENDPOINTS */}
            <g strokeWidth="1" fill="none" strokeOpacity="0.55">
              <path d="M 502 146 C 516 146, 518 128, 532 128" stroke="#E879F9" className="pls-rise-stream" />
              <line x1="502" y1="192" x2="532" y2="192" stroke="#38BDF8" className="pls-rise-stream" />
              <path d="M 502 238 C 516 238, 518 256, 532 256" stroke="#34D399" className="pls-rise-stream" />
            </g>

            <g transform="translate(544, 128)">
              <circle cx="0" cy="0" r="12" fill="#180D2B" stroke="#E879F9" strokeWidth="1.2" />
              <circle cx="0" cy="-3" r="3" fill="none" stroke="#F0ABFC" strokeWidth="1.2" />
              <path d="M -5.5 5.5 C -4.5 2, 4.5 2, 5.5 5.5" fill="none" stroke="#F0ABFC" strokeWidth="1.2" strokeLinecap="round" />
              <text x="0" y="23" textAnchor="middle" fill="#CBD5E1" fontSize="6.4" fontWeight="600" className="pls-mono-tight">DOCTOR</text>
            </g>

            <g transform="translate(544, 192)">
              <circle cx="0" cy="0" r="12" fill="#0B192B" stroke="#38BDF8" strokeWidth="1.2" />
              <path d="M -4 -4 H 4 M -2.5 -4 V 1 L -5 5.5 H 5 L 2.5 1 V -4" fill="none" stroke="#7DD3FC" strokeWidth="1.2" strokeLinejoin="round" />
              <text x="0" y="23" textAnchor="middle" fill="#CBD5E1" fontSize="6.4" fontWeight="600" className="pls-mono-tight">LAB &amp; RX</text>
            </g>

            <g transform="translate(544, 256)">
              <circle cx="0" cy="0" r="12" fill="#071E19" stroke="#34D399" strokeWidth="1.2" />
              <path d="M 0 5.5 C 0 5.5 -5.5 2 -5.5 -1.6 A 2.8 2.8 0 0 1 0 -2.8 A 2.8 2.8 0 0 1 5.5 -1.6 C 5.5 2 0 5.5 0 5.5 Z" fill="none" stroke="#6EE7B7" strokeWidth="1.2" />
              <text x="0" y="23" textAnchor="middle" fill="#CBD5E1" fontSize="6.4" fontWeight="600" className="pls-mono-tight">PATIENT</text>
            </g>

            {/* BOTTOM 3-STEP CONVERSION AXIS */}
            <g>
              <line x1="26" y1="348" x2="554" y2="348" stroke="#94A3B8" strokeWidth="0.8" strokeOpacity="0.25" />
              <circle cx="26" cy="348" r="3" fill="#64748B" />
              <circle cx="244" cy="348" r="3.5" fill="#E879F9" className="pls-live-dot" />
              <circle cx="554" cy="348" r="3.5" fill="#34D399" />

              <text x="26" y="366" fill="#94A3B8" fontSize="7.4" fontWeight="600" className="pls-mono">01 · PAPER CHARTS &amp; RX</text>
              <text x="244" y="366" textAnchor="middle" fill="#F0ABFC" fontSize="7.4" fontWeight="700" className="pls-mono">02 · OPTICAL SCAN</text>
              <text x="554" y="366" textAnchor="end" fill="#6EE7B7" fontSize="7.4" fontWeight="700" className="pls-mono">03 · PAPERLESS HEALTHCARE</text>
            </g>
          </svg>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. PANACEA: 3D Holographic Clinical Cockpit & Stylus Tablet               */}
      {/* Exact Match to Reference Screenshot (media_1795210324416_b79a5421.jpg)    */}
      {/* Features: 3D Perspective Digital Tablet with Stylus Handwriting,          */}
      {/* 3 Floating Glass Cards (Longitudinal EHR Dossiers, Smart OPD Queues,      */}
      {/* Adverse Drug Interaction Warning), Callout Pills and Tip Beacon           */}
      {/* Pure SVG <animateTransform> prevents any coordinate collapse!             */}
      {/* ========================================================================= */}
            {pageId === 'panacea' && (
        <div className="relative w-full h-full flex items-center justify-center">
          <svg id="panacea-cockpit-svg" viewBox="0 0 540 380" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{ maxWidth: '560px', overflow: 'visible' }}>
            <defs>
              <pattern id="pan-dot-grid" width="18" height="18" patternUnits="userSpaceOnUse">
                <circle cx="1.5" cy="1.5" r="0.85" fill="#94A3B8" opacity="0.16" />
              </pattern>
              <radialGradient id="pan-aura" cx="46%" cy="50%" r="54%">
                <stop offset="0%" stopColor="#A855F7" stopOpacity="0.18" />
                <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#07060B" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="pan-panel-bg" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#131020" stopOpacity="0.96" />
                <stop offset="100%" stopColor="#0B0914" stopOpacity="0.98" />
              </linearGradient>
              <linearGradient id="pan-cyan-card-bg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0D1726" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#090D18" stopOpacity="0.98" />
              </linearGradient>
              <linearGradient id="pan-rose-card-bg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1C0E17" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#0E0810" stopOpacity="0.98" />
              </linearGradient>
              <linearGradient id="pan-main-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#A855F7" stopOpacity="0.85" />
                <stop offset="52%" stopColor="#38BDF8" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#EAE1C8" stopOpacity="0.5" />
              </linearGradient>
              <linearGradient id="pan-cyan-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#0284C7" stopOpacity="0.35" />
              </linearGradient>
              <linearGradient id="pan-rose-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FB7185" stopOpacity="0.9" />
                <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#9F1239" stopOpacity="0.35" />
              </linearGradient>
              <linearGradient id="pan-rx-ink" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#EAE1C8" />
                <stop offset="55%" stopColor="#C084FC" />
                <stop offset="100%" stopColor="#38BDF8" />
              </linearGradient>
              <linearGradient id="pan-stylus-body" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#334155" />
                <stop offset="50%" stopColor="#1E1B2E" />
                <stop offset="100%" stopColor="#0F172A" />
              </linearGradient>
              <filter id="pan-soft-glow" x="-15%" y="-15%" width="130%" height="130%">
                <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#000000" floodOpacity="0.55" />
              </filter>
              <filter id="pan-cyan-glow" x="-40%" y="-40%" width="180%" height="180%">
                <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#38BDF8" floodOpacity="0.85" />
              </filter>
              <filter id="pan-rose-glow" x="-40%" y="-40%" width="180%" height="180%">
                <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#FB7185" floodOpacity="0.85" />
              </filter>
              <path id="pan-wire-opd" d="M 332 114 C 346 114, 344 102, 358 102" fill="none" />
              <path id="pan-wire-drug" d="M 332 272 C 346 272, 344 278, 358 278" fill="none" />
              <style>{`
                .pan-mono { font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; letter-spacing: 0.08em; }
                .pan-sans { font-family: 'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif; }
                @keyframes panFloatTop { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-4px); } }
                @keyframes panFloatBot { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(4px); } }
                @keyframes panPulseDot { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.42; transform: scale(0.75); } }
                @keyframes panDashFlow { to { stroke-dashoffset: -24; } }
                @keyframes panDrawRx { 0% { stroke-dashoffset: 310; opacity: 0.35; } 10% { opacity: 1; } 68%, 88% { stroke-dashoffset: 0; opacity: 1; } 100% { stroke-dashoffset: 0; opacity: 0.2; } }
                @keyframes panNibHalo { 0%, 100% { opacity: 0.85; transform: scale(1); } 50% { opacity: 0.25; transform: scale(1.65); } }
                @keyframes panStylusHover { 0%, 100% { transform: translate(0px, 0px); } 50% { transform: translate(1.8px, -2px); } }
                .pan-float-a { animation: panFloatTop 5.4s ease-in-out infinite; }
                .pan-float-b { animation: panFloatBot 6.0s ease-in-out infinite; }
                .pan-pulse { transform-box: fill-box; transform-origin: center; animation: panPulseDot 1.8s ease-in-out infinite; }
                .pan-wire { stroke-dasharray: 4 4; animation: panDashFlow 1.5s linear infinite; }
                .pan-rx-stroke { stroke-dasharray: 310; stroke-dashoffset: 310; animation: panDrawRx 4.6s cubic-bezier(0.35, 0, 0.2, 1) infinite; }
                .pan-nib-ring { transform-box: fill-box; transform-origin: center; animation: panNibHalo 2.1s ease-in-out infinite; }
                .pan-stylus-g { animation: panStylusHover 3.4s ease-in-out infinite; }
              `}</style>
            </defs>
            <rect x="6" y="10" width="528" height="360" rx="20" fill="url(#pan-dot-grid)" />
            <ellipse cx="260" cy="190" rx="250" ry="170" fill="url(#pan-aura)" />
            <g fill="none" strokeWidth="1.4" strokeOpacity="0.72">
              <use href="#pan-wire-opd" stroke="#38BDF8" className="pan-wire" />
              <use href="#pan-wire-drug" stroke="#FB7185" className="pan-wire" />
            </g>
            <circle r="2.8" fill="#38BDF8" filter="url(#pan-cyan-glow)">
              <animateMotion dur="2.1s" repeatCount="indefinite">
                <mpath href="#pan-wire-opd" />
              </animateMotion>
            </circle>
            <circle r="2.8" fill="#FB7185" filter="url(#pan-rose-glow)">
              <animateMotion dur="2.4s" begin="0.5s" repeatCount="indefinite">
                <mpath href="#pan-wire-drug" />
              </animateMotion>
            </circle>
            <g filter="url(#pan-soft-glow)">
              <rect x="16" y="22" width="316" height="336" rx="16" fill="url(#pan-panel-bg)" stroke="url(#pan-main-stroke)" strokeWidth="1.35" />
              <circle cx="33" cy="40" r="2.8" fill="#FB7185" opacity="0.75" />
              <circle cx="43" cy="40" r="2.8" fill="#FBBF24" opacity="0.75" />
              <circle cx="53" cy="40" r="2.8" fill="#34D399" opacity="0.75" />
              <text x="67" y="43" fill="#CBD5E1" fontSize="8.5" fontWeight="600" className="pan-mono">PANACEA CLINICAL OS</text>
              <rect x="246" y="31" width="74" height="18" rx="9" fill="#064E3B" fillOpacity="0.45" stroke="#34D399" strokeWidth="0.85" strokeOpacity="0.75" />
              <circle cx="257" cy="40" r="2.6" fill="#34D399" className="pan-pulse" />
              <text x="265" y="42.8" fill="#6EE7B7" fontSize="7.2" fontWeight="700" className="pan-mono">EHR SYNC</text>
              <line x1="16" y1="57" x2="332" y2="57" stroke="#FFFFFF" strokeOpacity="0.07" strokeWidth="1" />
              <rect x="30" y="69" width="34" height="34" rx="10" fill="#18132B" stroke="#A855F7" strokeWidth="1" strokeOpacity="0.55" />
              <circle cx="47" cy="81" r="4.5" fill="none" stroke="#EAE1C8" strokeWidth="1.3" />
              <path d="M 39.5 94 C 40.5 89.2, 53.5 89.2, 54.5 94" fill="none" stroke="#C084FC" strokeWidth="1.3" strokeLinecap="round" />
              <text x="74" y="82" fill="#F8FAFC" fontSize="11.5" fontWeight="700" className="pan-mono">PATIENT #4729</text>
              <text x="74" y="97" fill="#94A3B8" fontSize="8.8" className="pan-sans">68 yrs · Female · Longitudinal Dossier</text>
              <g>
                <rect x="30" y="113" width="88" height="25" rx="7" fill="#0E1525" stroke="#1E293B" strokeWidth="1" />
                <circle cx="41" cy="125.5" r="2.4" fill="#34D399" />
                <text x="49" y="128.5" fill="#94A3B8" fontSize="7.5" className="pan-mono">HR</text>
                <text x="67" y="128.5" fill="#F8FAFC" fontSize="8.8" fontWeight="700" className="pan-mono">76</text>
                <rect x="125" y="113" width="98" height="25" rx="7" fill="#0E1525" stroke="#1E293B" strokeWidth="1" />
                <circle cx="136" cy="125.5" r="2.4" fill="#38BDF8" />
                <text x="144" y="128.5" fill="#94A3B8" fontSize="7.5" className="pan-mono">BP</text>
                <text x="160" y="128.5" fill="#F8FAFC" fontSize="8.8" fontWeight="700" className="pan-mono">124/80</text>
                <rect x="230" y="113" width="88" height="25" rx="7" fill="#0E1525" stroke="#1E293B" strokeWidth="1" />
                <circle cx="241" cy="125.5" r="2.4" fill="#A855F7" />
                <text x="249" y="128.5" fill="#94A3B8" fontSize="7.5" className="pan-mono">SpO2</text>
                <text x="280" y="128.5" fill="#F8FAFC" fontSize="8.8" fontWeight="700" className="pan-mono">99%</text>
              </g>
              <g>
                <text x="30" y="157" fill="#CBD5E1" fontSize="8.4" fontWeight="500" className="pan-sans">Longitudinal EHR</text>
                <rect x="132" y="151" width="124" height="5" rx="2.5" fill="#1A172B" />
                <rect x="132" y="151" width="106" height="5" rx="2.5" fill="#A855F7" />
                <text x="318" y="156.5" textAnchor="end" fill="#C4B5FD" fontSize="7.2" className="pan-mono">14 VISITS</text>
                <text x="30" y="176" fill="#CBD5E1" fontSize="8.4" fontWeight="500" className="pan-sans">Investigations</text>
                <rect x="132" y="170" width="124" height="5" rx="2.5" fill="#1A172B" />
                <rect x="132" y="170" width="88" height="5" rx="2.5" fill="#38BDF8" />
                <text x="318" y="175.5" textAnchor="end" fill="#7DD3FC" fontSize="7.2" className="pan-mono">LAB SYNC</text>
                <text x="30" y="195" fill="#CBD5E1" fontSize="8.4" fontWeight="500" className="pan-sans">Allergies</text>
                <rect x="132" y="189" width="124" height="5" rx="2.5" fill="#1A172B" />
                <rect x="132" y="189" width="44" height="5" rx="2.5" fill="#FB7185" />
                <text x="318" y="194.5" textAnchor="end" fill="#FDA4AF" fontSize="7.2" className="pan-mono">2 FLAGGED</text>
              </g>
              <rect x="30" y="211" width="288" height="132" rx="12" fill="#08070F" stroke="#25213B" strokeWidth="1.1" />
              <circle cx="43" cy="227" r="2.4" fill="#38BDF8" />
              <text x="51" y="229.8" fill="#7DD3FC" fontSize="7.6" fontWeight="700" className="pan-mono">STYLUS DIGITAL PAD</text>
              <text x="306" y="229.8" textAnchor="end" fill="#64748B" fontSize="7.2" className="pan-mono">NATURAL INK AI</text>
              <line x1="42" y1="248" x2="306" y2="248" stroke="#FFFFFF" strokeOpacity="0.05" strokeWidth="1" />
              <line x1="42" y1="274" x2="306" y2="274" stroke="#FFFFFF" strokeOpacity="0.05" strokeWidth="1" />
              <line x1="42" y1="300" x2="306" y2="300" stroke="#FFFFFF" strokeOpacity="0.05" strokeWidth="1" />
              <line x1="42" y1="324" x2="306" y2="324" stroke="#FFFFFF" strokeOpacity="0.05" strokeWidth="1" />
              <text x="45" y="270" fill="#EAE1C8" opacity="0.22" fontSize="18" fontWeight="700" className="pan-sans">Rx</text>
              <path d="M 68 294 C 82 260, 98 256, 108 286 C 116 308, 134 258, 148 278 C 160 296, 174 264, 190 278 C 202 288, 212 272, 224 276" fill="none" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" strokeOpacity="0.16" className="pan-rx-stroke" />
              <path d="M 68 294 C 82 260, 98 256, 108 286 C 116 308, 134 258, 148 278 C 160 296, 174 264, 190 278 C 202 288, 212 272, 224 276" fill="none" stroke="url(#pan-rx-ink)" strokeWidth="2.2" strokeLinecap="round" className="pan-rx-stroke" />
              <path d="M 74 312 C 118 308, 168 310, 214 306" fill="none" stroke="#A855F7" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.55" className="pan-rx-stroke" />
              <g className="pan-stylus-g">
                <circle cx="224" cy="276" r="6" fill="none" stroke="#38BDF8" strokeWidth="1.2" className="pan-nib-ring" />
                <circle cx="224" cy="276" r="2.6" fill="#38BDF8" filter="url(#pan-cyan-glow)" />
                <g transform="translate(224, 276) rotate(-42)">
                  <polygon points="0,0 13,-3.2 13,3.2" fill="#94A3B8" />
                  <polygon points="0,0 5,-1.2 5,1.2" fill="#38BDF8" />
                  <rect x="13" y="-3.6" width="58" height="7.2" rx="2" fill="url(#pan-stylus-body)" stroke="#64748B" strokeWidth="0.7" />
                  <rect x="21" y="-3.6" width="3.5" height="7.2" fill="#EAE1C8" />
                  <rect x="44" y="-1.2" width="14" height="2.4" rx="1.2" fill="#A855F7" opacity="0.85" />
                  <rect x="70" y="-3.2" width="8" height="6.4" rx="3" fill="#475569" />
                </g>
              </g>
            </g>
            <g className="pan-float-a" filter="url(#pan-soft-glow)">
              <rect x="358" y="34" width="168" height="146" rx="14" fill="url(#pan-cyan-card-bg)" stroke="url(#pan-cyan-stroke)" strokeWidth="1.3" />
              <text x="372" y="54" fill="#7DD3FC" fontSize="8" fontWeight="700" className="pan-mono">SMART OPD QUEUE</text>
              <circle cx="511" cy="51" r="3" fill="#38BDF8" className="pan-pulse" />
              <line x1="370" y1="64" x2="514" y2="64" stroke="#38BDF8" strokeOpacity="0.16" strokeWidth="1" />
              <rect x="368" y="73" width="148" height="28" rx="7" fill="#0F172A" fillOpacity="0.7" stroke="#1E293B" strokeWidth="0.8" />
              <text x="376" y="90" fill="#64748B" fontSize="7.8" className="pan-mono">01</text>
              <text x="392" y="90" fill="#F8FAFC" fontSize="8.6" fontWeight="500" className="pan-sans">Mr. Sharma</text>
              <rect x="462" y="79" width="48" height="16" rx="8" fill="#064E3B" fillOpacity="0.6" stroke="#34D399" strokeWidth="0.7" />
              <text x="486" y="89.5" textAnchor="middle" fill="#6EE7B7" fontSize="6.6" fontWeight="700" className="pan-mono">IN ROOM</text>
              <rect x="368" y="107" width="148" height="28" rx="7" fill="#0F172A" fillOpacity="0.55" stroke="#1E293B" strokeWidth="0.8" />
              <text x="376" y="124" fill="#64748B" fontSize="7.8" className="pan-mono">02</text>
              <text x="392" y="124" fill="#E2E8F0" fontSize="8.6" fontWeight="500" className="pan-sans">Ms. Kapoor</text>
              <rect x="470" y="113" width="40" height="16" rx="8" fill="#082F49" fillOpacity="0.7" stroke="#38BDF8" strokeWidth="0.7" />
              <text x="490" y="123.5" textAnchor="middle" fill="#7DD3FC" fontSize="6.6" fontWeight="700" className="pan-mono">NEXT</text>
              <rect x="368" y="141" width="148" height="28" rx="7" fill="#0F172A" fillOpacity="0.45" stroke="#1E293B" strokeWidth="0.8" />
              <text x="376" y="158" fill="#64748B" fontSize="7.8" className="pan-mono">03</text>
              <text x="392" y="158" fill="#CBD5E1" fontSize="8.6" fontWeight="500" className="pan-sans">Dr. Mehta</text>
              <rect x="462" y="147" width="48" height="16" rx="8" fill="#2E1065" fillOpacity="0.65" stroke="#A855F7" strokeWidth="0.7" />
              <text x="486" y="157.5" textAnchor="middle" fill="#D8B4FE" fontSize="6.6" fontWeight="700" className="pan-mono">WAIT 4m</text>
            </g>
            <g className="pan-float-b" filter="url(#pan-soft-glow)">
              <rect x="358" y="212" width="168" height="134" rx="14" fill="url(#pan-rose-card-bg)" stroke="url(#pan-rose-stroke)" strokeWidth="1.3" />
              <g transform="translate(370, 226)">
                <path d="M 8 1.5 L 15 13.5 L 1 13.5 Z" fill="#FB7185" fillOpacity="0.18" stroke="#FB7185" strokeWidth="1.25" strokeLinejoin="round" />
                <line x1="8" y1="5.8" x2="8" y2="9.4" stroke="#FECDD3" strokeWidth="1.3" strokeLinecap="round" />
                <circle cx="8" cy="11.5" r="0.8" fill="#FECDD3" />
              </g>
              <text x="392" y="237" fill="#FDA4AF" fontSize="7.8" fontWeight="700" className="pan-mono">INTERACTION GUARD</text>
              <line x1="370" y1="248" x2="514" y2="248" stroke="#FB7185" strokeOpacity="0.2" strokeWidth="1" />
              <text x="371" y="270" fill="#FFF1F2" fontSize="10.4" fontWeight="700" className="pan-sans">Amoxicillin + Warfarin</text>
              <text x="371" y="286" fill="#94A3B8" fontSize="8.2" className="pan-sans">Adverse Drug Screening · Auto</text>
              <rect x="369" y="300" width="146" height="30" rx="8" fill="#4C0519" fillOpacity="0.58" stroke="#FB7185" strokeWidth="0.85" strokeOpacity="0.7" />
              <circle cx="379" cy="315" r="2.5" fill="#FB7185" className="pan-pulse" />
              <text x="387" y="317.8" fill="#FECDD3" fontSize="6.3" fontWeight="700" className="pan-mono">INR ELEVATION RISK · ALT READY</text>
            </g>
          </svg>
        </div>
      )}

{pageId === 'architecture' && (
        <div className="relative w-full h-full flex items-center justify-center">
          <svg
            id="rbcurexia-architecture-svg"
            viewBox="0 0 620 440"
            width="100%"
            height="100%"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto lg:scale-[1.05] origin-center"
            style={{ maxWidth: '660px', overflow: 'visible' }}
          >
            <defs>
              <pattern id="arch-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#94A3B8" strokeWidth="0.4" strokeOpacity="0.1" />
                <circle cx="0" cy="0" r="0.65" fill="#C084FC" opacity="0.16" />
              </pattern>

              <radialGradient id="arch-aura" cx="52%" cy="50%" r="52%">
                <stop offset="0%" stopColor="#A855F7" stopOpacity="0.22" />
                <stop offset="45%" stopColor="#38BDF8" stopOpacity="0.1" />
                <stop offset="80%" stopColor="#FDBA74" stopOpacity="0.04" />
                <stop offset="100%" stopColor="#090412" stopOpacity="0" />
              </radialGradient>

              <linearGradient id="arch-node-bg" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#150E28" stopOpacity="0.96" />
                <stop offset="100%" stopColor="#0B0716" stopOpacity="0.98" />
              </linearGradient>

              <linearGradient id="arch-bus-bg" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#120B24" stopOpacity="0.95" />
                <stop offset="50%" stopColor="#1A1034" stopOpacity="0.98" />
                <stop offset="100%" stopColor="#0C1629" stopOpacity="0.95" />
              </linearGradient>

              <linearGradient id="arch-infra-bg" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#0D1222" stopOpacity="0.96" />
                <stop offset="100%" stopColor="#080A14" stopOpacity="0.98" />
              </linearGradient>

              <radialGradient id="arch-core-sphere" cx="38%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#3B1670" />
                <stop offset="55%" stopColor="#1E0B3D" />
                <stop offset="100%" stopColor="#0C0518" />
              </radialGradient>

              <linearGradient id="arch-violet-b" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#C084FC" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#7E22CE" stopOpacity="0.35" />
              </linearGradient>

              <linearGradient id="arch-magenta-b" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#E879F9" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#9333EA" stopOpacity="0.35" />
              </linearGradient>

              <linearGradient id="arch-cyan-b" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#0284C7" stopOpacity="0.35" />
              </linearGradient>

              <linearGradient id="arch-peach-b" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FDBA74" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#EAE1C8" stopOpacity="0.35" />
              </linearGradient>

              <linearGradient id="arch-bus-stroke" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#C084FC" stopOpacity="0.8" />
                <stop offset="35%" stopColor="#EAE1C8" stopOpacity="0.85" />
                <stop offset="70%" stopColor="#38BDF8" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#34D399" stopOpacity="0.75" />
              </linearGradient>

              <linearGradient id="arch-emerald-b" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.5" />
                <stop offset="50%" stopColor="#34D399" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#A855F7" stopOpacity="0.5" />
              </linearGradient>

              <filter id="arch-shadow" x="-15%" y="-15%" width="130%" height="130%">
                <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#000000" floodOpacity="0.58" />
              </filter>

              <filter id="arch-core-glow" x="-40%" y="-40%" width="180%" height="180%">
                <feDropShadow dx="0" dy="0" stdDeviation="10" floodColor="#A855F7" floodOpacity="0.55" />
              </filter>

              <filter id="arch-packet-glow" x="-80%" y="-80%" width="260%" height="260%">
                <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#EAE1C8" floodOpacity="0.95" />
              </filter>

              <path id="arch-bus-panacea" d="M 102 126 L 102 152 L 222 152 L 222 184" fill="none" />
              <path id="arch-bus-curenest" d="M 244 126 L 244 160 L 290 160 L 290 184" fill="none" />
              <path id="arch-bus-labonix" d="M 386 126 L 386 160 L 340 160 L 340 184" fill="none" />
              <path id="arch-bus-pharmixo" d="M 528 126 L 528 152 L 408 152 L 408 184" fill="none" />

              <path id="arch-bus-vault" d="M 184 274 L 184 300 L 146 300 L 146 322" fill="none" />
              <path id="arch-bus-graph" d="M 315 278 L 315 322" fill="none" />
              <path id="arch-bus-ha" d="M 446 274 L 446 300 L 484 300 L 484 322" fill="none" />

              <style>{`
                .arch-mono {
                  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
                  letter-spacing: 0.085em;
                }
                .arch-mono-tight {
                  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
                  letter-spacing: 0.04em;
                }
                .arch-sans {
                  font-family: 'Inter', 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
                }
                @keyframes archDash { to { stroke-dashoffset: -28; } }
                @keyframes archSpinCW { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
                @keyframes archPulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.4; transform: scale(0.76); } }
                .arch-bus-flow { stroke-dasharray: 4 5; animation: archDash 1.45s linear infinite; }
                .arch-core-ring { transform-box: fill-box; transform-origin: center; animation: archSpinCW 24s linear infinite; }
                .arch-live-dot { transform-box: fill-box; transform-origin: center; animation: archPulse 1.8s ease-in-out infinite; }
              `}</style>
            </defs>

            <rect x="26" y="14" width="582" height="390" rx="16" fill="url(#arch-grid)" />
            <ellipse cx="315" cy="215" rx="280" ry="185" fill="url(#arch-aura)" />

            <g stroke="#94A3B8" strokeWidth="0.9" strokeOpacity="0.32" fill="none">
              <path d="M 26 30 V 14 H 42" />
              <path d="M 592 14 H 608 V 30" />
              <path d="M 26 388 V 404 H 42" />
              <path d="M 592 404 H 608 V 388" />
            </g>

            <g className="arch-mono" fontSize="6.8" fontWeight="700">
              <line x1="16" y1="34" x2="16" y2="390" stroke="#94A3B8" strokeWidth="0.7" strokeOpacity="0.22" />
              <circle cx="16" cy="80" r="2.6" fill="#C084FC" />
              <text x="10" y="80" textAnchor="middle" fill="#D8B4FE" transform="rotate(-90 10 80)">L1 · APPS</text>
              <circle cx="16" cy="228" r="2.6" fill="#EAE1C8" />
              <text x="10" y="228" textAnchor="middle" fill="#EAE1C8" transform="rotate(-90 10 228)">L2 · CORE BUS</text>
              <circle cx="16" cy="356" r="2.6" fill="#34D399" />
              <text x="10" y="356" textAnchor="middle" fill="#6EE7B7" transform="rotate(-90 10 356)">L3 · INFRA</text>
            </g>

            <g fill="none" strokeWidth="2.6" strokeOpacity="0.16" strokeLinejoin="round">
              <use href="#arch-bus-panacea" stroke="#C084FC" />
              <use href="#arch-bus-curenest" stroke="#E879F9" />
              <use href="#arch-bus-labonix" stroke="#38BDF8" />
              <use href="#arch-bus-pharmixo" stroke="#FDBA74" />
              <use href="#arch-bus-vault" stroke="#38BDF8" />
              <use href="#arch-bus-graph" stroke="#34D399" />
              <use href="#arch-bus-ha" stroke="#A855F7" />
            </g>

            <g fill="none" strokeWidth="1.35" strokeOpacity="0.78" strokeLinejoin="round">
              <use href="#arch-bus-panacea" stroke="#C084FC" className="arch-bus-flow" />
              <use href="#arch-bus-curenest" stroke="#E879F9" className="arch-bus-flow" />
              <use href="#arch-bus-labonix" stroke="#38BDF8" className="arch-bus-flow" />
              <use href="#arch-bus-pharmixo" stroke="#FDBA74" className="arch-bus-flow" />
              <use href="#arch-bus-vault" stroke="#38BDF8" className="arch-bus-flow" />
              <use href="#arch-bus-graph" stroke="#34D399" className="arch-bus-flow" />
              <use href="#arch-bus-ha" stroke="#C084FC" className="arch-bus-flow" />
            </g>

            <g className="arch-mono-tight" fontSize="6" fontWeight="700">
              <rect x="134" y="144" width="40" height="14" rx="4" fill="#0E081C" stroke="#C084FC" strokeOpacity="0.45" strokeWidth="0.75" />
              <text x="154" y="153.2" textAnchor="middle" fill="#E9D5FF">FHIR R4</text>

              <rect x="247" y="153" width="36" height="14" rx="4" fill="#0E081C" stroke="#E879F9" strokeOpacity="0.45" strokeWidth="0.75" />
              <text x="265" y="162.2" textAnchor="middle" fill="#F0ABFC">HL7 v2</text>

              <rect x="348" y="153" width="34" height="14" rx="4" fill="#0A1424" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="0.75" />
              <text x="365" y="162.2" textAnchor="middle" fill="#BAE6FD">ASTM</text>

              <rect x="448" y="144" width="42" height="14" rx="4" fill="#1C120B" stroke="#FDBA74" strokeOpacity="0.45" strokeWidth="0.75" />
              <text x="469" y="153.2" textAnchor="middle" fill="#FDE68A">SHA-256</text>

              <rect x="292" y="293" width="46" height="14" rx="4" fill="#071C17" stroke="#34D399" strokeOpacity="0.5" strokeWidth="0.75" />
              <text x="315" y="302.2" textAnchor="middle" fill="#6EE7B7">TLS 1.3</text>
            </g>

            <circle r="2.7" fill="#C084FC" filter="url(#arch-packet-glow)">
              <animateMotion dur="2.3s" repeatCount="indefinite"><mpath href="#arch-bus-panacea" /></animateMotion>
            </circle>
            <circle r="2.7" fill="#E879F9" filter="url(#arch-packet-glow)">
              <animateMotion dur="2.0s" begin="0.35s" repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1"><mpath href="#arch-bus-curenest" /></animateMotion>
            </circle>
            <circle r="2.7" fill="#38BDF8" filter="url(#arch-packet-glow)">
              <animateMotion dur="2.1s" begin="0.7s" repeatCount="indefinite"><mpath href="#arch-bus-labonix" /></animateMotion>
            </circle>
            <circle r="2.7" fill="#FDBA74" filter="url(#arch-packet-glow)">
              <animateMotion dur="2.4s" begin="1.0s" repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1"><mpath href="#arch-bus-pharmixo" /></animateMotion>
            </circle>
            <circle r="2.6" fill="#38BDF8" filter="url(#arch-packet-glow)">
              <animateMotion dur="1.9s" begin="0.2s" repeatCount="indefinite"><mpath href="#arch-bus-vault" /></animateMotion>
            </circle>
            <circle r="2.8" fill="#34D399" filter="url(#arch-packet-glow)">
              <animateMotion dur="1.6s" begin="0.5s" repeatCount="indefinite"><mpath href="#arch-bus-graph" /></animateMotion>
            </circle>
            <circle r="2.6" fill="#C084FC" filter="url(#arch-packet-glow)">
              <animateMotion dur="1.95s" begin="0.85s" repeatCount="indefinite"><mpath href="#arch-bus-ha" /></animateMotion>
            </circle>

            <text x="38" y="30" fill="#94A3B8" fontSize="7.2" fontWeight="700" className="arch-mono">CLINICAL APPLICATION LAYER</text>
            <text x="594" y="30" textAnchor="end" fill="#64748B" fontSize="6.8" className="arch-mono">4 SYNCHRONIZED DOMAINS</text>

            <g filter="url(#arch-shadow)">
              <rect x="38" y="40" width="128" height="86" rx="12" fill="url(#arch-node-bg)" stroke="url(#arch-violet-b)" strokeWidth="1.25" />
              <g transform="translate(50, 52)">
                <rect x="0" y="0" width="24" height="24" rx="6" fill="#2E1065" fillOpacity="0.65" stroke="#C084FC" strokeWidth="0.8" />
                <path d="M 9 5 L 17 9.6 V 14.5 L 9 9.9 V 5 Z" fill="#EAE1C8" />
                <path d="M 7.5 11.2 L 13.8 14.8 V 19.6 L 7.5 16 V 11.2 Z" fill="#EAE1C8" opacity="0.88" />
              </g>
              <circle cx="152" cy="54" r="2.5" fill="#34D399" className="arch-live-dot" />
              <text x="81" y="61" fill="#F8FAFC" fontSize="10.2" fontWeight="700" className="arch-sans">Panacea</text>
              <text x="81" y="72.5" fill="#C4B5FD" fontSize="6.6" fontWeight="700" className="arch-mono-tight">OPD · CLINICS</text>
              <line x1="48" y1="86" x2="156" y2="86" stroke="#FFFFFF" strokeOpacity="0.07" strokeWidth="1" />
              <text x="50" y="100" fill="#94A3B8" fontSize="7.2" className="arch-sans">Chairside EHR &amp; Stylus</text>
              <text x="50" y="114" fill="#C084FC" fontSize="6.5" fontWeight="600" className="arch-mono-tight">e-Rx · OPD QUEUE</text>
            </g>

            <g filter="url(#arch-shadow)">
              <rect x="180" y="40" width="128" height="86" rx="12" fill="url(#arch-node-bg)" stroke="url(#arch-magenta-b)" strokeWidth="1.25" />
              <g transform="translate(192, 52)">
                <rect x="0" y="0" width="24" height="24" rx="6" fill="#3B0764" fillOpacity="0.65" stroke="#E879F9" strokeWidth="0.8" />
                <g fill="#EAE1C8" transform="translate(12,12)">
                  <ellipse cx="2" cy="-5" rx="1.4" ry="3" transform="rotate(15 2 -5)" />
                  <ellipse cx="-2" cy="-2" rx="1.3" ry="2.8" transform="rotate(-30 -2 -2)" />
                  <ellipse cx="-3" cy="2.5" rx="1.3" ry="2.8" transform="rotate(-75 -3 2.5)" />
                  <ellipse cx="1.5" cy="5" rx="1.3" ry="2.8" transform="rotate(-140 1.5 5)" />
                </g>
              </g>
              <circle cx="294" cy="54" r="2.5" fill="#34D399" className="arch-live-dot" />
              <text x="223" y="61" fill="#F8FAFC" fontSize="10.2" fontWeight="700" className="arch-sans">CureNEST</text>
              <text x="223" y="72.5" fill="#F0ABFC" fontSize="6.6" fontWeight="700" className="arch-mono-tight">IPD · HOSPITALS</text>
              <line x1="190" y1="86" x2="298" y2="86" stroke="#FFFFFF" strokeOpacity="0.07" strokeWidth="1" />
              <text x="192" y="100" fill="#94A3B8" fontSize="7.2" className="arch-sans">ICU Bed Telemetry</text>
              <text x="192" y="114" fill="#E879F9" fontSize="6.5" fontWeight="600" className="arch-mono-tight">VITALS · HANDOVER</text>
            </g>

            <g filter="url(#arch-shadow)">
              <rect x="322" y="40" width="128" height="86" rx="12" fill="url(#arch-node-bg)" stroke="url(#arch-cyan-b)" strokeWidth="1.25" />
              <g transform="translate(334, 52)">
                <rect x="0" y="0" width="24" height="24" rx="6" fill="#082F49" fillOpacity="0.7" stroke="#38BDF8" strokeWidth="0.8" />
                <path d="M 4 15 C 8 7, 16 7, 20 15" fill="none" stroke="#EAE1C8" strokeWidth="1.4" strokeLinecap="round" />
                <path d="M 4 9 C 8 17, 16 17, 20 9" fill="none" stroke="#38BDF8" strokeWidth="1.4" strokeLinecap="round" />
              </g>
              <circle cx="436" cy="54" r="2.5" fill="#34D399" className="arch-live-dot" />
              <text x="365" y="61" fill="#F8FAFC" fontSize="10.2" fontWeight="700" className="arch-sans">Labonix</text>
              <text x="365" y="72.5" fill="#7DD3FC" fontSize="6.6" fontWeight="700" className="arch-mono-tight">LABS · PATHOLOGY</text>
              <line x1="332" y1="86" x2="440" y2="86" stroke="#FFFFFF" strokeOpacity="0.07" strokeWidth="1" />
              <text x="334" y="100" fill="#94A3B8" fontSize="7.2" className="arch-sans">Analyzer Gateway</text>
              <text x="334" y="114" fill="#38BDF8" fontSize="6.5" fontWeight="600" className="arch-mono-tight">BARCODE · REPORTS</text>
            </g>

            <g filter="url(#arch-shadow)">
              <rect x="464" y="40" width="128" height="86" rx="12" fill="url(#arch-node-bg)" stroke="url(#arch-peach-b)" strokeWidth="1.25" />
              <g transform="translate(476, 52)">
                <rect x="0" y="0" width="24" height="24" rx="6" fill="#291D10" fillOpacity="0.75" stroke="#FDBA74" strokeWidth="0.8" />
                <path d="M 6 18 C 7 14, 9 12, 13 12 C 16 12, 17.5 10.5, 17.5 8.5 C 17.5 7, 16 6, 13.5 6 H 9" fill="none" stroke="#EAE1C8" strokeWidth="1.8" strokeLinecap="round" />
                <path d="M 13 14.5 L 18 19.5 M 18 14.5 L 13 19.5" stroke="#FDBA74" strokeWidth="1.4" strokeLinecap="round" />
              </g>
              <circle cx="578" cy="54" r="2.5" fill="#34D399" className="arch-live-dot" />
              <text x="507" y="61" fill="#F8FAFC" fontSize="10.2" fontWeight="700" className="arch-sans">PharmiXO</text>
              <text x="507" y="72.5" fill="#FDBA74" fontSize="6.6" fontWeight="700" className="arch-mono-tight">SUPPLY · PHARMACY</text>
              <line x1="474" y1="86" x2="582" y2="86" stroke="#FFFFFF" strokeOpacity="0.07" strokeWidth="1" />
              <text x="476" y="100" fill="#94A3B8" fontSize="7.2" className="arch-sans">FEFO &amp; Cold-Chain</text>
              <text x="476" y="114" fill="#FDBA74" fontSize="6.5" fontWeight="600" className="arch-mono-tight">GPS · INVENTORY AI</text>
            </g>

            <g filter="url(#arch-shadow)">
              <path d="M 54 184 L 576 184 L 592 200 L 592 258 L 576 274 L 54 274 L 38 258 L 38 200 Z" fill="url(#arch-bus-bg)" stroke="url(#arch-bus-stroke)" strokeWidth="1.4" />
              <line x1="56" y1="229" x2="262" y2="229" stroke="#C084FC" strokeOpacity="0.32" strokeWidth="1" strokeDasharray="3 4" />
              <line x1="368" y1="229" x2="574" y2="229" stroke="#38BDF8" strokeOpacity="0.32" strokeWidth="1" strokeDasharray="3 4" />

              <rect x="56" y="196" width="194" height="66" rx="9" fill="#0B0717" fillOpacity="0.82" stroke="#A855F7" strokeOpacity="0.28" strokeWidth="1" />
              <text x="68" y="213" fill="#D8B4FE" fontSize="7.2" fontWeight="700" className="arch-mono">CLINICAL INTEROP BUS</text>
              <rect x="68" y="222" width="78" height="15" rx="4" fill="#1C1036" stroke="#A855F7" strokeOpacity="0.4" strokeWidth="0.7" />
              <text x="107" y="232" textAnchor="middle" fill="#E9D5FF" fontSize="6.2" fontWeight="600" className="arch-mono-tight">FHIR R4 / HL7</text>
              <rect x="152" y="222" width="86" height="15" rx="4" fill="#1C1036" stroke="#E879F9" strokeOpacity="0.4" strokeWidth="0.7" />
              <text x="195" y="232" textAnchor="middle" fill="#F0ABFC" fontSize="6.2" fontWeight="600" className="arch-mono-tight">ZERO-TRUST IAM</text>
              <text x="68" y="252" fill="#94A3B8" fontSize="6.6" className="arch-mono-tight">SUB-14MS EVENT BROKER</text>

              <rect x="380" y="196" width="194" height="66" rx="9" fill="#081120" fillOpacity="0.82" stroke="#38BDF8" strokeOpacity="0.28" strokeWidth="1" />
              <text x="392" y="213" fill="#7DD3FC" fontSize="7.2" fontWeight="700" className="arch-mono">LOW-LATENCY MESH</text>
              <rect x="392" y="222" width="82" height="15" rx="4" fill="#082438" stroke="#38BDF8" strokeOpacity="0.4" strokeWidth="0.7" />
              <text x="433" y="232" textAnchor="middle" fill="#BAE6FD" fontSize="6.2" fontWeight="600" className="arch-mono-tight">STREAMING API</text>
              <rect x="480" y="222" width="82" height="15" rx="4" fill="#062B22" stroke="#34D399" strokeOpacity="0.4" strokeWidth="0.7" />
              <text x="521" y="232" textAnchor="middle" fill="#6EE7B7" fontSize="6.2" fontWeight="600" className="arch-mono-tight">PANIC ALERTS</text>
              <text x="392" y="252" fill="#94A3B8" fontSize="6.6" className="arch-mono-tight">BIDIRECTIONAL SYNC · LIVE</text>

              <g filter="url(#arch-core-glow)">
                <circle cx="315" cy="229" r="48" fill="none" stroke="#EAE1C8" strokeWidth="1.2" strokeOpacity="0.65" strokeDasharray="22 14 8 18" strokeLinecap="round" className="arch-core-ring" />
                <circle cx="315" cy="229" r="41" fill="url(#arch-core-sphere)" stroke="#EAE1C8" strokeWidth="1.55" />
                <circle cx="315" cy="229" r="35" fill="none" stroke="#C084FC" strokeOpacity="0.45" strokeWidth="0.85" />
                <text x="315" y="229" textAnchor="middle" fill="#EAE1C8" fontSize="22" fontWeight="800" className="arch-sans" letterSpacing="-0.03em">RB</text>
                <text x="315" y="241" textAnchor="middle" fill="#EAE1C8" fontSize="6.4" fontWeight="600" className="arch-mono" opacity="0.9">CUREXIA</text>
                <text x="315" y="251" textAnchor="middle" fill="#7DD3FC" fontSize="5.5" fontWeight="700" className="arch-mono-tight">CORE OS</text>
              </g>
            </g>

            <g filter="url(#arch-shadow)">
              <rect x="38" y="322" width="554" height="68" rx="13" fill="url(#arch-infra-bg)" stroke="url(#arch-emerald-b)" strokeWidth="1.2" />

              <g>
                <rect x="52" y="334" width="166" height="44" rx="8" fill="#0B1324" stroke="#38BDF8" strokeOpacity="0.28" strokeWidth="0.9" />
                <path d="M 68 345 L 75 348 V 354 C 75 358.5, 72 361, 68 362.5 C 64 361, 61 358.5, 61 354 V 348 Z" fill="none" stroke="#38BDF8" strokeWidth="1.25" />
                <text x="84" y="352.5" fill="#E0F2FE" fontSize="7.6" fontWeight="700" className="arch-mono-tight">AES-256 VAULT</text>
                <text x="84" y="365" fill="#94A3B8" fontSize="7.2" className="arch-sans">NABH · HIPAA · ISO 27001</text>
              </g>

              <g>
                <rect x="232" y="334" width="166" height="44" rx="8" fill="#071C17" stroke="#34D399" strokeOpacity="0.38" strokeWidth="0.95" />
                <circle cx="248" cy="356" r="6" fill="none" stroke="#34D399" strokeWidth="1.2" />
                <circle cx="248" cy="356" r="2.2" fill="#34D399" className="arch-live-dot" />
                <text x="262" y="352.5" fill="#A7F3D0" fontSize="7.6" fontWeight="700" className="arch-mono-tight">PATIENT GRAPH</text>
                <text x="262" y="365" fill="#94A3B8" fontSize="7.2" className="arch-sans">PulsePort &amp; Plugins Sync</text>
              </g>

              <g>
                <rect x="412" y="334" width="166" height="44" rx="8" fill="#150E26" stroke="#C084FC" strokeOpacity="0.3" strokeWidth="0.9" />
                <rect x="424" y="347" width="13" height="5" rx="1" fill="none" stroke="#C084FC" strokeWidth="1.1" />
                <rect x="424" y="355" width="13" height="5" rx="1" fill="none" stroke="#C084FC" strokeWidth="1.1" />
                <circle cx="434" cy="349.5" r="0.9" fill="#34D399" />
                <circle cx="434" cy="357.5" r="0.9" fill="#34D399" />
                <text x="445" y="352.5" fill="#E9D5FF" fontSize="7.6" fontWeight="700" className="arch-mono-tight">INDIA CLOUD HA</text>
                <text x="445" y="365" fill="#94A3B8" fontSize="7.2" className="arch-sans">99.99% Uptime · Audit Log</text>
              </g>
            </g>

            <g>
              <circle cx="44" cy="422" r="2.6" fill="#34D399" className="arch-live-dot" />
              <text x="54" y="425" fill="#CBD5E1" fontSize="7.2" fontWeight="600" className="arch-mono">RBCUREXIA ARCHITECTURE · ZERO DATA SILOS</text>
              <text x="592" y="425" textAnchor="end" fill="#94A3B8" fontSize="7" className="arch-mono">END-TO-END LATENCY &lt; 14MS</text>
            </g>
          </svg>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. NETWORK: Clinician Constellation & Specialist Radar (KEPT AS REQUESTED)*/}
      {/* User instructed: "only keep for network rest all change"                   */}
      {/* ========================================================================= */}
            {pageId === 'network' && (
        <div className="relative w-full h-full flex items-center justify-center">
          <svg
            viewBox="0 0 480 340"
            width="100%"
            height="100%"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto lg:scale-[1.12] origin-center"
            style={{ maxWidth: '640px', overflow: 'visible' }}
          >
            <defs>
              <radialGradient id="psDeepAura" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#A855F7" stopOpacity="0.2" />
                <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.07" />
                <stop offset="100%" stopColor="#09080E" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="psCoreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#C084FC" />
                <stop offset="55%" stopColor="#8B5CF6" />
                <stop offset="100%" stopColor="#38BDF8" />
              </linearGradient>
              <filter id="psHubGlow" x="-35%" y="-35%" width="170%" height="170%">
                <feDropShadow dx="0" dy="0" stdDeviation="10" floodColor="#A855F7" floodOpacity="0.45" />
              </filter>
              <filter id="psPacketGlow" x="-60%" y="-60%" width="220%" height="220%">
                <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#38BDF8" floodOpacity="0.9" />
              </filter>
              <path id="path-top-right" d="M 240 52 L 336 108 L 274 144" fill="none" />
              <path id="path-bot-right" d="M 336 232 L 240 288 L 240 206" fill="none" />
              <path id="path-left-loop" d="M 144 232 L 144 108 L 206 144" fill="none" />
              <style>{`
                .ps-m { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; letter-spacing: 0.09em; }
                .ps-s { font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
                @keyframes psOrbitCW { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
                @keyframes psOrbitCCW { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
                @keyframes psDashMove { to { stroke-dashoffset: -32; } }
                @keyframes psCoreBreath { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }
                .ring-cw { transform-box: fill-box; transform-origin: center; animation: psOrbitCW 36s linear infinite; }
                .ring-ccw { transform-box: fill-box; transform-origin: center; animation: psOrbitCCW 26s linear infinite; }
                .mesh-line { stroke-dasharray: 4 4; animation: psDashMove 1.6s linear infinite; }
                .core-pulse { transform-box: fill-box; transform-origin: center; animation: psCoreBreath 3.8s ease-in-out infinite; }
              `}</style>
            </defs>
            <circle cx="240" cy="170" r="154" fill="url(#psDeepAura)" />
            <circle cx="240" cy="170" r="118" fill="none" stroke="#A855F7" strokeWidth="1" strokeOpacity="0.25" />
            <circle cx="240" cy="170" r="118" fill="none" stroke="#38BDF8" strokeWidth="1.2" strokeOpacity="0.4" strokeDasharray="5 9" className="ring-cw" />
            <circle cx="240" cy="170" r="76" fill="none" stroke="#C084FC" strokeWidth="1" strokeOpacity="0.32" strokeDasharray="3 6" className="ring-ccw" />
            <g strokeOpacity="0.35" strokeWidth="1" fill="none">
              <polygon points="240,52 336,108 336,232 240,288 144,232 144,108" stroke="#A855F7" />
              <line x1="240" y1="52" x2="240" y2="288" stroke="#38BDF8" strokeDasharray="2 5" />
              <line x1="336" y1="108" x2="144" y2="232" stroke="#C084FC" strokeDasharray="2 5" />
              <line x1="336" y1="232" x2="144" y2="108" stroke="#34D399" strokeDasharray="2 5" />
            </g>
            <g className="mesh-line" fill="none" strokeWidth="1.35" strokeOpacity="0.7">
              <line x1="240" y1="52" x2="240" y2="134" stroke="#C084FC" />
              <line x1="336" y1="108" x2="274" y2="148" stroke="#38BDF8" />
              <line x1="336" y1="232" x2="274" y2="192" stroke="#34D399" />
              <line x1="240" y1="288" x2="240" y2="206" stroke="#38BDF8" />
              <line x1="144" y1="232" x2="206" y2="192" stroke="#C084FC" />
              <line x1="144" y1="108" x2="206" y2="148" stroke="#FBBF24" />
            </g>
            <g className="ps-m" fontSize="7" fontWeight="600">
              <rect x="204" y="88" width="72" height="15" rx="4" fill="#140F24" stroke="#A855F7" strokeWidth="0.8" />
              <text x="240" y="98" textAnchor="middle" fill="#E9D5FF">CASE THREADS</text>
              <rect x="275" y="198" width="76" height="15" rx="4" fill="#0B1E1A" stroke="#34D399" strokeWidth="0.8" />
              <text x="313" y="208" textAnchor="middle" fill="#A7F3D0">DEPT REFERRAL</text>
              <rect x="129" y="198" width="76" height="15" rx="4" fill="#0C1929" stroke="#38BDF8" strokeWidth="0.8" />
              <text x="167" y="208" textAnchor="middle" fill="#BAE6FD">CLINICAL NOTES</text>
            </g>
            <circle r="3.2" fill="#38BDF8" filter="url(#psPacketGlow)">
              <animateMotion dur="4.5s" repeatCount="indefinite">
                <mpath href="#path-top-right" />
              </animateMotion>
            </circle>
            <circle r="3.2" fill="#34D399" filter="url(#psPacketGlow)">
              <animateMotion dur="5.2s" repeatCount="indefinite">
                <mpath href="#path-bot-right" />
              </animateMotion>
            </circle>
            <circle r="3.2" fill="#C084FC" filter="url(#psPacketGlow)">
              <animateMotion dur="4.8s" repeatCount="indefinite">
                <mpath href="#path-left-loop" />
              </animateMotion>
            </circle>
            <g className="core-pulse" filter="url(#psHubGlow)">
              <circle cx="240" cy="170" r="39" fill="#0C0915" stroke="url(#psCoreGrad)" strokeWidth="2.2" />
              <circle cx="240" cy="170" r="33" fill="none" stroke="#A855F7" strokeWidth="0.7" strokeOpacity="0.45" />
              <text x="240" y="165" textAnchor="middle" fill="#F8FAFC" fontSize="8.5" fontWeight="700" className="ps-m">PLUGINS</text>
              <text x="240" y="177" textAnchor="middle" fill="#C084FC" fontSize="8.5" fontWeight="700" className="ps-m">SOCIAL</text>
              <text x="240" y="188" textAnchor="middle" fill="#94A3B8" fontSize="6.5" className="ps-m">MD MESH</text>
            </g>
            <g>
              <circle cx="240" cy="52" r="14" fill="#141022" stroke="#C084FC" strokeWidth="1.8" />
              <text x="240" y="55" textAnchor="middle" fill="#F8FAFC" fontSize="8" fontWeight="700" className="ps-m">MD</text>
              <text x="240" y="31" textAnchor="middle" fill="#E9D5FF" fontSize="8.5" fontWeight="600" className="ps-m">CARDIOLOGY</text>
              <text x="240" y="21" textAnchor="middle" fill="#94A3B8" fontSize="7" className="ps-s">Complex Case Consult</text>
            </g>
            <g>
              <circle cx="336" cy="108" r="14" fill="#0C1726" stroke="#38BDF8" strokeWidth="1.8" />
              <text x="336" y="111" textAnchor="middle" fill="#F8FAFC" fontSize="8" fontWeight="700" className="ps-m">MD</text>
              <text x="356" y="105" textAnchor="start" fill="#BAE6FD" fontSize="8.5" fontWeight="600" className="ps-m">NEUROLOGY</text>
              <text x="356" y="116" textAnchor="start" fill="#94A3B8" fontSize="7" className="ps-s">Peer Review &amp; Articles</text>
            </g>
            <g>
              <circle cx="336" cy="232" r="14" fill="#0B1E1A" stroke="#34D399" strokeWidth="1.8" />
              <text x="336" y="235" textAnchor="middle" fill="#F8FAFC" fontSize="8" fontWeight="700" className="ps-m">HP</text>
              <text x="356" y="229" textAnchor="start" fill="#A7F3D0" fontSize="8.5" fontWeight="600" className="ps-m">PARTNER HOSPITALS</text>
              <text x="356" y="240" textAnchor="start" fill="#94A3B8" fontSize="7" className="ps-s">Inter-Dept Referrals</text>
            </g>
            <g>
              <circle cx="240" cy="288" r="14" fill="#0C1726" stroke="#38BDF8" strokeWidth="1.8" />
              <text x="240" y="291" textAnchor="middle" fill="#F8FAFC" fontSize="8" fontWeight="700" className="ps-m">MS</text>
              <text x="240" y="314" textAnchor="middle" fill="#BAE6FD" fontSize="8.5" fontWeight="600" className="ps-m">SURGEONS</text>
              <text x="240" y="325" textAnchor="middle" fill="#94A3B8" fontSize="7" className="ps-s">Pre/Post-Op Alignment</text>
            </g>
            <g>
              <circle cx="144" cy="232" r="14" fill="#141022" stroke="#C084FC" strokeWidth="1.8" />
              <text x="144" y="235" textAnchor="middle" fill="#F8FAFC" fontSize="8" fontWeight="700" className="ps-m">MS</text>
              <text x="124" y="229" textAnchor="end" fill="#E9D5FF" fontSize="8.5" fontWeight="600" className="ps-m">ORTHOPEDICS</text>
              <text x="124" y="240" textAnchor="end" fill="#94A3B8" fontSize="7" className="ps-s">Shared Care Plans</text>
            </g>
            <g>
              <circle cx="144" cy="108" r="14" fill="#1E180B" stroke="#FBBF24" strokeWidth="1.8" />
              <text x="144" y="111" textAnchor="middle" fill="#F8FAFC" fontSize="8" fontWeight="700" className="ps-m">DM</text>
              <text x="124" y="105" textAnchor="end" fill="#FEF3C7" fontSize="8.5" fontWeight="600" className="ps-m">SPECIALISTS</text>
              <text x="124" y="116" textAnchor="end" fill="#94A3B8" fontSize="7" className="ps-s">Published Insights</text>
            </g>
          </svg>
        </div>
      )}

      {pageId === 'concierge' && (
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="absolute w-[440px] h-[440px] rounded-full bg-[radial-gradient(circle,rgba(147,51,234,0.18)_0%,transparent_70%)] pointer-events-none" />
          <div className="absolute w-[340px] h-[340px] rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.12)_0%,transparent_70%)] pointer-events-none" />

          <svg
            id="rbcurexia-contact-svg"
            viewBox="0 0 580 410"
            width="100%"
            height="100%"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
            style={{ maxWidth: '610px', overflow: 'visible' }}
          >
            <defs>
              {/* Subtle Geodesic Dot Grid for Map Zone */}
              <pattern id="cnt-geo-grid" width="16" height="16" patternUnits="userSpaceOnUse">
                <circle cx="1.2" cy="1.2" r="0.7" fill="#94A3B8" opacity="0.18" />
              </pattern>

              {/* Radial Atmospheric Backlight */}
              <radialGradient id="cnt-aura" cx="62%" cy="48%" r="52%">
                <stop offset="0%" stopColor="#A855F7" stopOpacity="0.22" />
                <stop offset="45%" stopColor="#38BDF8" stopOpacity="0.1" />
                <stop offset="80%" stopColor="#FDBA74" stopOpacity="0.05" />
                <stop offset="100%" stopColor="#090412" stopOpacity="0" />
              </radialGradient>

              {/* Central Routing Prism Core Fill */}
              <linearGradient id="cnt-prism-bg" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#191030" stopOpacity="0.96" />
                <stop offset="50%" stopColor="#0F0A1E" stopOpacity="0.98" />
                <stop offset="100%" stopColor="#0A1426" stopOpacity="0.98" />
              </linearGradient>

              {/* Prism Border Gradient */}
              <linearGradient id="cnt-prism-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#E879F9" />
                <stop offset="50%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#34D399" />
              </linearGradient>

              {/* Inter-City Fiber Link Gradient */}
              <linearGradient id="cnt-city-arc" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#EAE1C8" />
                <stop offset="50%" stopColor="#E879F9" />
                <stop offset="100%" stopColor="#38BDF8" />
              </linearGradient>

              {/* Subtle Map Contour Area Fill */}
              <linearGradient id="cnt-land-fill" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1D1238" stopOpacity="0.42" />
                <stop offset="100%" stopColor="#0D192E" stopOpacity="0.22" />
              </linearGradient>

              {/* Glow Filters */}
              <filter id="cnt-glow-cyan" x="-60%" y="-60%" width="220%" height="220%">
                <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#38BDF8" floodOpacity="0.9" />
              </filter>

              <filter id="cnt-glow-magenta" x="-50%" y="-50%" width="200%" height="200%">
                <feDropShadow dx="0" dy="0" stdDeviation="4.5" floodColor="#E879F9" floodOpacity="0.75" />
              </filter>

              <filter id="cnt-glow-emerald" x="-60%" y="-60%" width="220%" height="220%">
                <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#34D399" floodOpacity="0.9" />
              </filter>

              {/* Signal Paths */}
              <path id="cnt-in-phone" d="M 164 104 C 194 104, 200 156, 224 156" fill="none" />
              <path id="cnt-in-email" d="M 164 198 L 224 198" fill="none" />
              <path id="cnt-in-demo" d="M 164 292 C 194 292, 200 240, 224 240" fill="none" />

              <path id="cnt-out-mumbai" d="M 308 176 C 344 176, 356 142, 412 142" fill="none" />
              <path id="cnt-out-pune" d="M 308 220 C 348 220, 382 266, 464 266" fill="none" />
              <path id="cnt-intercity" d="M 412 142 Q 464 190, 464 266" fill="none" />

              {/* Self-Contained Keyframes & Typography */}
              <style>{`
                .cnt-mono {
                  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
                  letter-spacing: 0.09em;
                }
                .cnt-mono-tight {
                  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
                  letter-spacing: 0.045em;
                }
                .cnt-sans {
                  font-family: 'Inter', 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
                }

                @keyframes cntDashMove {
                  to { stroke-dashoffset: -28; }
                }
                @keyframes cntPulseLive {
                  0%, 100% { opacity: 1; transform: scale(1); }
                  50% { opacity: 0.42; transform: scale(0.76); }
                }
                @keyframes cntBeaconRipple {
                  0% { transform: scale(0.65); opacity: 0.9; }
                  100% { transform: scale(2.45); opacity: 0; }
                }
                @keyframes cntEqBounce {
                  0%, 100% { transform: scaleY(0.35); opacity: 0.55; }
                  50% { transform: scaleY(1.15); opacity: 1; }
                }
                @keyframes cntSpinSlow {
                  from { transform: rotate(0deg); }
                  to { transform: rotate(360deg); }
                }

                .cnt-wire-dash {
                  stroke-dasharray: 4 5;
                  animation: cntDashMove 1.45s linear infinite;
                }
                .cnt-live-dot {
                  transform-box: fill-box;
                  transform-origin: center;
                  animation: cntPulseLive 1.8s ease-in-out infinite;
                }
                .cnt-beacon-ring {
                  transform-box: fill-box;
                  transform-origin: center;
                  animation: cntBeaconRipple 2.4s cubic-bezier(0.2, 0.8, 0.2, 1) infinite;
                }
                .cnt-eq-bar {
                  transform-box: fill-box;
                  transform-origin: center bottom;
                  animation: cntEqBounce 1.35s ease-in-out infinite;
                }
                .cnt-ring-spin {
                  transform-box: fill-box;
                  transform-origin: center;
                  animation: cntSpinSlow 34s linear infinite;
                }
                @media (prefers-reduced-motion: reduce) {
                  .cnt-wire-dash, .cnt-live-dot, .cnt-beacon-ring, .cnt-eq-bar, .cnt-ring-spin {
                    animation: none !important;
                  }
                }
              `}</style>
            </defs>

            {/* Background Ambient Glow */}
            <ellipse cx="320" cy="198" rx="255" ry="175" fill="url(#cnt-aura)" />

            {/* TOP ARCHITECTURAL HEADER LINE */}
            <text x="18" y="34" fill="#94A3B8" fontSize="7.6" fontWeight="700" className="cnt-mono">01 · DIRECT CHANNELS</text>
            <text x="266" y="34" textAnchor="middle" fill="#F0ABFC" fontSize="7.6" fontWeight="700" className="cnt-mono">02 · LIVE ROUTING</text>
            <text x="562" y="34" textAnchor="end" fill="#7DD3FC" fontSize="7.6" fontWeight="700" className="cnt-mono">03 · INDIA HUBS (IST)</text>
            <line x1="18" y1="45" x2="562" y2="45" stroke="#FFFFFF" strokeOpacity="0.07" strokeWidth="1" />

            {/* STAGE 3 (RIGHT BACKDROP): WESTERN INDIA GEO CORRIDOR */}
            <g>
              <rect x="348" y="62" width="214" height="278" rx="14" fill="url(#cnt-geo-grid)" />
              <path d="M 348 80 V 62 H 366 M 544 62 H 562 V 80 M 348 322 V 340 H 366 M 544 340 H 562 V 322" fill="none" stroke="#94A3B8" strokeWidth="0.9" strokeOpacity="0.35" />

              <line x1="348" y1="142" x2="562" y2="142" stroke="#94A3B8" strokeWidth="0.6" strokeOpacity="0.14" strokeDasharray="2 5" />
              <line x1="348" y1="266" x2="562" y2="266" stroke="#94A3B8" strokeWidth="0.6" strokeOpacity="0.14" strokeDasharray="2 5" />
              <line x1="412" y1="62" x2="412" y2="340" stroke="#94A3B8" strokeWidth="0.6" strokeOpacity="0.14" strokeDasharray="2 5" />
              <line x1="464" y1="62" x2="464" y2="340" stroke="#94A3B8" strokeWidth="0.6" strokeOpacity="0.14" strokeDasharray="2 5" />

              <path d="M 396 68 C 392 98, 404 124, 402 152 C 399 184, 412 220, 418 258 C 424 292, 434 316, 442 336 L 556 336 L 556 68 Z" fill="url(#cnt-land-fill)" stroke="#A855F7" strokeWidth="0.9" strokeOpacity="0.28" />
              <path d="M 432 74 C 428 112, 444 152, 452 192 C 460 232, 478 272, 492 332" fill="none" stroke="#38BDF8" strokeWidth="0.7" strokeOpacity="0.18" strokeDasharray="4 6" />
              <text x="358" y="330" fill="#64748B" fontSize="6.4" className="cnt-mono-tight">ARABIAN SEA</text>
              <text x="552" y="330" textAnchor="end" fill="#64748B" fontSize="6.4" className="cnt-mono-tight">MAHARASHTRA</text>
            </g>

            {/* ANIMATED SIGNAL CONDUITS & TRAVELING DATA PACKETS */}
            <g fill="none" strokeWidth="2.4" strokeOpacity="0.15">
              <use href="#cnt-in-phone" stroke="#34D399" />
              <use href="#cnt-in-email" stroke="#E879F9" />
              <use href="#cnt-in-demo" stroke="#FDBA74" />
              <use href="#cnt-out-mumbai" stroke="#EAE1C8" />
              <use href="#cnt-out-pune" stroke="#38BDF8" />
            </g>

            <g fill="none" strokeWidth="1.35" strokeOpacity="0.78">
              <use href="#cnt-in-phone" stroke="#34D399" className="cnt-wire-dash" />
              <use href="#cnt-in-email" stroke="#E879F9" className="cnt-wire-dash" />
              <use href="#cnt-in-demo" stroke="#FDBA74" className="cnt-wire-dash" />
              <use href="#cnt-out-mumbai" stroke="#EAE1C8" className="cnt-wire-dash" />
              <use href="#cnt-out-pune" stroke="#38BDF8" className="cnt-wire-dash" />
            </g>

            <use href="#cnt-intercity" stroke="url(#cnt-city-arc)" strokeWidth="1.5" strokeOpacity="0.75" className="cnt-wire-dash" />

            <circle r="2.7" fill="#34D399" filter="url(#cnt-glow-emerald)">
              <animateMotion dur="2.0s" repeatCount="indefinite">
                <mpath href="#cnt-in-phone" />
              </animateMotion>
            </circle>
            <circle r="2.7" fill="#E879F9" filter="url(#cnt-glow-magenta)">
              <animateMotion dur="1.8s" begin="0.4s" repeatCount="indefinite">
                <mpath href="#cnt-in-email" />
              </animateMotion>
            </circle>
            <circle r="2.7" fill="#FDBA74" filter="url(#cnt-glow-cyan)">
              <animateMotion dur="2.1s" begin="0.8s" repeatCount="indefinite">
                <mpath href="#cnt-in-demo" />
              </animateMotion>
            </circle>
            <circle r="2.9" fill="#EAE1C8" filter="url(#cnt-glow-cyan)">
              <animateMotion dur="2.2s" begin="0.2s" repeatCount="indefinite">
                <mpath href="#cnt-out-mumbai" />
              </animateMotion>
            </circle>
            <circle r="2.9" fill="#38BDF8" filter="url(#cnt-glow-cyan)">
              <animateMotion dur="2.4s" begin="0.7s" repeatCount="indefinite">
                <mpath href="#cnt-out-pune" />
              </animateMotion>
            </circle>
            <circle r="2.3" fill="#E879F9" filter="url(#cnt-glow-magenta)">
              <animateMotion dur="2.6s" begin="0.3s" repeatCount="indefinite">
                <mpath href="#cnt-intercity" />
              </animateMotion>
            </circle>

            {/* STAGE 1 (LEFT): 3 OPEN TELEMETRY CHANNEL NODES */}
            <g>
              <circle cx="148" cy="104" r="16" fill="#071F19" stroke="#34D399" strokeWidth="1.35" />
              <path d="M 143 99.5 C 143 99.5, 144.8 98.5, 145.8 99.8 L 147 101.6 C 147.4 102.2, 147.1 103, 146.5 103.5 C 146.5 103.5, 147.4 105.2, 149.2 106.2 C 149.7 105.6, 150.5 105.3, 151.1 105.7 L 152.9 106.9 C 154.2 107.9, 153.2 109.7, 153.2 109.7 C 151.6 111.1, 148.2 110.2, 145.6 107.6 C 143 105, 141.9 101.4, 143 99.5 Z" fill="none" stroke="#6EE7B7" strokeWidth="1.25" strokeLinejoin="round" />
              <text x="122" y="96" textAnchor="end" fill="#6EE7B7" fontSize="7.6" fontWeight="700" className="cnt-mono">PHONE · WHATSAPP</text>
              <text x="122" y="109.5" textAnchor="end" fill="#F8FAFC" fontSize="10.2" fontWeight="600" className="cnt-mono-tight">+91 9987976863</text>
              <text x="122" y="121" textAnchor="end" fill="#94A3B8" fontSize="7.8" className="cnt-sans">Instant Clinical Line</text>
            </g>

            <g>
              <circle cx="148" cy="198" r="16" fill="#1C0E2E" stroke="#E879F9" strokeWidth="1.35" />
              <rect x="140.5" y="193" width="15" height="10" rx="1.8" fill="none" stroke="#F0ABFC" strokeWidth="1.25" />
              <path d="M 141 194 L 148 199 L 155 194" fill="none" stroke="#F0ABFC" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
              <text x="122" y="190" textAnchor="end" fill="#F0ABFC" fontSize="7.6" fontWeight="700" className="cnt-mono">INSTITUTIONAL MAIL</text>
              <text x="122" y="203.5" textAnchor="end" fill="#F8FAFC" fontSize="9.4" fontWeight="600" className="cnt-mono-tight">support@rbcurexia</text>
              <text x="122" y="215" textAnchor="end" fill="#94A3B8" fontSize="7.8" className="cnt-sans">Encrypted Dispatch</text>
            </g>

            <g>
              <circle cx="148" cy="292" r="16" fill="#23170D" stroke="#FDBA74" strokeWidth="1.35" />
              <rect x="141" y="286.5" width="14" height="12" rx="2" fill="none" stroke="#FDBA74" strokeWidth="1.25" />
              <line x1="141" y1="290.5" x2="155" y2="290.5" stroke="#FDBA74" strokeWidth="1.1" />
              <line x1="145" y1="284.5" x2="145" y2="287.5" stroke="#FDBA74" strokeWidth="1.2" strokeLinecap="round" />
              <line x1="151" y1="284.5" x2="151" y2="287.5" stroke="#FDBA74" strokeWidth="1.2" strokeLinecap="round" />
              <circle cx="148" cy="294.5" r="1.4" fill="#EAE1C8" />
              <text x="122" y="284" textAnchor="end" fill="#FDBA74" fontSize="7.6" fontWeight="700" className="cnt-mono">DEMO · DEPLOYMENT</text>
              <text x="122" y="297.5" textAnchor="end" fill="#F8FAFC" fontSize="10.2" fontWeight="600" className="cnt-sans">Hospital Walkthrough</text>
              <text x="122" y="309" textAnchor="end" fill="#94A3B8" fontSize="7.8" className="cnt-sans">Panacea · Labonix · ICU</text>
            </g>

            {/* STAGE 2 (CENTER): LIVE CONCIERGE ROUTING SWITCHBOARD CORE */}
            <g filter="url(#cnt-glow-magenta)">
              <circle cx="266" cy="198" r="56" fill="none" stroke="#A855F7" strokeWidth="0.8" strokeOpacity="0.28" strokeDasharray="3 8" className="cnt-ring-spin" />

              <polygon points="234,126 298,126 308,136 308,260 298,270 234,270 224,260 224,136" fill="url(#cnt-prism-bg)" stroke="url(#cnt-prism-stroke)" strokeWidth="1.5" />

              <circle cx="239" cy="143" r="3" fill="#34D399" className="cnt-live-dot" />
              <text x="247" y="145.8" fill="#6EE7B7" fontSize="7" fontWeight="700" className="cnt-mono">LIVE DESK</text>
              <line x1="234" y1="154" x2="298" y2="154" stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="1" />

              <g transform="translate(266, 198)">
                <rect x="-24" y="-14" width="4" height="28" rx="2" fill="#34D399" className="cnt-eq-bar" style={{ animationDelay: '0s' }} />
                <rect x="-16" y="-20" width="4" height="34" rx="2" fill="#38BDF8" className="cnt-eq-bar" style={{ animationDelay: '0.18s' }} />
                <rect x="-8" y="-26" width="4" height="40" rx="2" fill="#E879F9" className="cnt-eq-bar" style={{ animationDelay: '0.35s' }} />
                <rect x="0" y="-18" width="4" height="32" rx="2" fill="#EAE1C8" className="cnt-eq-bar" style={{ animationDelay: '0.52s' }} />
                <rect x="8" y="-24" width="4" height="38" rx="2" fill="#E879F9" className="cnt-eq-bar" style={{ animationDelay: '0.25s' }} />
                <rect x="16" y="-16" width="4" height="30" rx="2" fill="#38BDF8" className="cnt-eq-bar" style={{ animationDelay: '0.44s' }} />
                <rect x="24" y="-11" width="4" height="25" rx="2" fill="#FDBA74" className="cnt-eq-bar" style={{ animationDelay: '0.62s' }} />
              </g>

              <line x1="234" y1="224" x2="298" y2="224" stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="1" />
              <text x="266" y="241" textAnchor="middle" fill="#EAE1C8" fontSize="9.5" fontWeight="700" className="cnt-mono">&lt; 15 MIN</text>
              <text x="266" y="253" textAnchor="middle" fill="#94A3B8" fontSize="6.4" fontWeight="600" className="cnt-mono">RESPONSE SLA</text>
            </g>

            {/* STAGE 3 (RIGHT): DUAL LIVE OFFICE BEACONS */}
            <g>
              <circle cx="412" cy="142" r="14" fill="none" stroke="#EAE1C8" strokeWidth="1.2" className="cnt-beacon-ring" />
              <circle cx="412" cy="142" r="14" fill="none" stroke="#E879F9" strokeWidth="1" className="cnt-beacon-ring" style={{ animationDelay: '1.2s' }} />
              <circle cx="412" cy="142" r="6.5" fill="#180D2B" stroke="#EAE1C8" strokeWidth="1.8" />
              <circle cx="412" cy="142" r="2.6" fill="#E879F9" />

              <polyline points="421,134 434,116 446,116" fill="none" stroke="#EAE1C8" strokeWidth="0.9" strokeOpacity="0.7" />
              <text x="451" y="109" fill="#EAE1C8" fontSize="8.6" fontWeight="700" className="cnt-mono">MUMBAI HQ</text>
              <text x="451" y="121.5" fill="#E2E8F0" fontSize="8.2" className="cnt-sans">Campus I &amp; II · Dahisar</text>
              <text x="451" y="133" fill="#94A3B8" fontSize="6.8" className="cnt-mono-tight">19.25°N, 72.86°E</text>
            </g>

            <g>
              <circle cx="464" cy="266" r="12" fill="none" stroke="#38BDF8" strokeWidth="1.2" className="cnt-beacon-ring" style={{ animationDelay: '0.6s' }} />
              <circle cx="464" cy="266" r="5.5" fill="#0B192C" stroke="#38BDF8" strokeWidth="1.7" />
              <circle cx="464" cy="266" r="2.3" fill="#34D399" />

              <polyline points="472,258 482,240 492,240" fill="none" stroke="#38BDF8" strokeWidth="0.9" strokeOpacity="0.7" />
              <text x="496" y="233" fill="#7DD3FC" fontSize="8.4" fontWeight="700" className="cnt-mono">PUNE DESK</text>
              <text x="496" y="245.5" fill="#E2E8F0" fontSize="8" className="cnt-sans">Onyx Bizmark 52</text>
              <text x="496" y="257" fill="#94A3B8" fontSize="6.8" className="cnt-mono-tight">18.47°N, 73.89°E</text>
            </g>

            {/* BOTTOM ARCHITECTURAL SLA & SECURITY RULER */}
            <g>
              <line x1="18" y1="368" x2="562" y2="368" stroke="#94A3B8" strokeWidth="0.75" strokeOpacity="0.25" />
              <circle cx="24" cy="384" r="2.6" fill="#34D399" className="cnt-live-dot" />
              <text x="34" y="387" fill="#CBD5E1" fontSize="7.4" fontWeight="600" className="cnt-mono">RBCUREXIA CLINICAL CONCIERGE · 24/7 IST COVERAGE</text>
              <text x="562" y="387" textAnchor="end" fill="#94A3B8" fontSize="7.2" className="cnt-mono">AES-256 · ZERO BOT QUEUES</text>
            </g>
          </svg>
        </div>
      )}

      {pageId === 'labonix' && (
        <div className="relative w-full h-full flex items-center justify-center">
          <svg id="labonix-summary-svg" viewBox="0 0 500 350" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{ maxWidth: '520px', overflow: 'visible' }}>
            <defs>
              <radialGradient id="lbxAura" cx="50%" cy="50%" r="52%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.14" />
                <stop offset="48%" stopColor="#A855F7" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#07060B" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="lbxConsoleBg" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#131020" stopOpacity="0.96" />
                <stop offset="100%" stopColor="#0B0912" stopOpacity="0.98" />
              </linearGradient>
              <linearGradient id="lbxPillBg" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#141122" stopOpacity="0.94" />
                <stop offset="100%" stopColor="#0B0913" stopOpacity="0.98" />
              </linearGradient>
              <linearGradient id="lbxCoreStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.95" />
                <stop offset="52%" stopColor="#A855F7" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#34D399" stopOpacity="0.85" />
              </linearGradient>
              <linearGradient id="lbxVioletStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#C084FC" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#7E22CE" stopOpacity="0.4" />
              </linearGradient>
              <linearGradient id="lbxCyanStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#0284C7" stopOpacity="0.4" />
              </linearGradient>
              <linearGradient id="lbxChampagneStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#EAE1C8" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#B49F73" stopOpacity="0.38" />
              </linearGradient>
              <linearGradient id="lbxEmeraldStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#34D399" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#059669" stopOpacity="0.4" />
              </linearGradient>
              <linearGradient id="lbxStageGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#C084FC" />
                <stop offset="50%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#34D399" />
              </linearGradient>
              <linearGradient id="lbxLaserGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
                <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
              </linearGradient>
              <filter id="lbxConsoleGlow" x="-15%" y="-15%" width="130%" height="130%">
                <feDropShadow dx="0" dy="0" stdDeviation="10" floodColor="#38BDF8" floodOpacity="0.24" />
              </filter>
              <filter id="lbxDotGlow" x="-80%" y="-80%" width="260%" height="260%">
                <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#38BDF8" floodOpacity="0.9" />
              </filter>
              <path id="lbx-in-left" d="M 90 60 C 90 85, 175 78, 175 104" fill="none" />
              <path id="lbx-in-mid" d="M 250 60 L 250 104" fill="none" />
              <path id="lbx-in-right" d="M 410 60 C 410 85, 325 78, 325 104" fill="none" />
              <path id="lbx-out-left" d="M 185 246 C 185 268, 138 266, 138 290" fill="none" />
              <path id="lbx-out-right" d="M 315 246 C 315 268, 362 266, 362 290" fill="none" />
              <style>{`
                .lbx-mono { font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; letter-spacing: 0.1em; }
                .lbx-sans { font-family: 'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif; }
                @keyframes lbxFlowDown { to { stroke-dashoffset: -27; } }
                @keyframes lbxPulseLive { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.45; transform: scale(0.75); } }
                @keyframes lbxHaloPing { 0% { opacity: 0.75; transform: scale(1); } 100% { opacity: 0; transform: scale(2.15); } }
                @keyframes lbxLaserSweep { 0%, 100% { transform: translateX(0px); } 50% { transform: translateX(62px); } }
                @keyframes lbxStageFill { 0% { stroke-dashoffset: 284; } 45%, 78% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: 284; } }
                @keyframes lbxFloatSubtle { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-2.5px); } }
                .lbx-wire { stroke-dasharray: 4 5; animation: lbxFlowDown 1.45s linear infinite; }
                .lbx-live-dot { transform-box: fill-box; transform-origin: center; animation: lbxPulseLive 1.8s ease-in-out infinite; }
                .lbx-cyan-halo { transform-box: fill-box; transform-origin: center; animation: lbxHaloPing 2s cubic-bezier(0.2, 0.8, 0.2, 1) infinite; }
                .lbx-laser { animation: lbxLaserSweep 2.6s ease-in-out infinite; }
                .lbx-progress-bar { stroke-dasharray: 284; stroke-dashoffset: 284; animation: lbxStageFill 4.8s ease-in-out infinite; }
                .lbx-pill-float { animation: lbxFloatSubtle 5.5s ease-in-out infinite; }
              `}</style>
            </defs>
            <ellipse cx="250" cy="175" rx="220" ry="155" fill="url(#lbxAura)" />
            <g fill="none" strokeWidth="1.4" strokeOpacity="0.65">
              <use href="#lbx-in-left" stroke="#C084FC" className="lbx-wire" />
              <use href="#lbx-in-mid" stroke="#38BDF8" className="lbx-wire" />
              <use href="#lbx-in-right" stroke="#EAE1C8" className="lbx-wire" />
            </g>
            <circle r="3" fill="#C084FC" filter="url(#lbxDotGlow)">
              <animateMotion dur="2.4s" repeatCount="indefinite">
                <mpath href="#lbx-in-left" />
              </animateMotion>
            </circle>
            <circle r="3" fill="#38BDF8" filter="url(#lbxDotGlow)">
              <animateMotion dur="2.0s" begin="0.4s" repeatCount="indefinite">
                <mpath href="#lbx-in-mid" />
              </animateMotion>
            </circle>
            <circle r="3" fill="#EAE1C8" filter="url(#lbxDotGlow)">
              <animateMotion dur="2.5s" begin="0.8s" repeatCount="indefinite">
                <mpath href="#lbx-in-right" />
              </animateMotion>
            </circle>
            <g className="lbx-pill-float">
              <rect x="22" y="14" width="136" height="46" rx="11" fill="url(#lbxPillBg)" stroke="url(#lbxVioletStroke)" strokeWidth="1.35" />
              <text x="90" y="33" textAnchor="middle" fill="#E9D5FF" fontSize="9" fontWeight="700" className="lbx-mono">PANACEA MD</text>
              <text x="90" y="48" textAnchor="middle" fill="#94A3B8" fontSize="8.5" className="lbx-sans">Doctor Referral</text>
            </g>
            <g className="lbx-pill-float" style={{ animationDelay: '0.6s' }}>
              <rect x="182" y="14" width="136" height="46" rx="11" fill="url(#lbxPillBg)" stroke="url(#lbxCyanStroke)" strokeWidth="1.35" />
              <text x="250" y="33" textAnchor="middle" fill="#BAE6FD" fontSize="9" fontWeight="700" className="lbx-mono">PULSEPORT APP</text>
              <text x="250" y="48" textAnchor="middle" fill="#94A3B8" fontSize="8.5" className="lbx-sans">Home Booking</text>
            </g>
            <g className="lbx-pill-float" style={{ animationDelay: '1.2s' }}>
              <rect x="342" y="14" width="136" height="46" rx="11" fill="url(#lbxPillBg)" stroke="url(#lbxChampagneStroke)" strokeWidth="1.35" />
              <text x="410" y="33" textAnchor="middle" fill="#F5EFE0" fontSize="9" fontWeight="700" className="lbx-mono">WALK-IN / LAB</text>
              <text x="410" y="48" textAnchor="middle" fill="#94A3B8" fontSize="8.5" className="lbx-sans">Partner Labs</text>
            </g>
            <g fill="none" strokeWidth="1.4" strokeOpacity="0.68">
              <use href="#lbx-out-left" stroke="#34D399" className="lbx-wire" />
              <use href="#lbx-out-right" stroke="#38BDF8" className="lbx-wire" />
            </g>
            <circle r="3" fill="#34D399" filter="url(#lbxDotGlow)">
              <animateMotion dur="2.1s" begin="0.3s" repeatCount="indefinite">
                <mpath href="#lbx-out-left" />
              </animateMotion>
            </circle>
            <circle r="3" fill="#38BDF8" filter="url(#lbxDotGlow)">
              <animateMotion dur="2.1s" begin="1.0s" repeatCount="indefinite">
                <mpath href="#lbx-out-right" />
              </animateMotion>
            </circle>
            <g filter="url(#lbxConsoleGlow)">
              <rect x="56" y="104" width="388" height="142" rx="16" fill="url(#lbxConsoleBg)" stroke="url(#lbxCoreStroke)" strokeWidth="1.6" />
              <rect x="72" y="116" width="6" height="6" rx="1.5" fill="#38BDF8" />
              <text x="84" y="122.5" fill="#38BDF8" fontSize="9.5" fontWeight="700" className="lbx-mono">LABONIX LAB OS</text>
              <circle cx="342" cy="119" r="3.2" fill="#34D399" className="lbx-live-dot" />
              <text x="351" y="122.5" fill="#6EE7B7" fontSize="8.2" fontWeight="600" className="lbx-mono">LIVE PIPELINE</text>
              <line x1="72" y1="132" x2="428" y2="132" stroke="#1E1B2E" strokeWidth="1" />
              <rect x="72" y="140" width="356" height="44" rx="10" fill="#090810" stroke="#1E2538" strokeWidth="1" />
              <text x="86" y="158.5" fill="#F8FAFC" fontSize="12.5" fontWeight="700" className="lbx-mono">LB-482-917</text>
              <text x="86" y="174.5" fill="#94A3B8" fontSize="8.2" fontWeight="500" className="lbx-mono">CBC · THYROID · HbA1c</text>
              <g>
                <rect x="328" y="147" width="86" height="30" rx="6" fill="#0E121E" stroke="#1E293B" strokeWidth="1" />
                <g fill="#CBD5E1" opacity="0.82">
                  <rect x="338" y="152" width="2" height="20" rx="0.5" /><rect x="342" y="152" width="1" height="20" rx="0.5" />
                  <rect x="345" y="152" width="3" height="20" rx="0.5" /><rect x="351" y="152" width="1.5" height="20" rx="0.5" />
                  <rect x="355" y="152" width="2.5" height="20" rx="0.5" /><rect x="360" y="152" width="1" height="20" rx="0.5" />
                  <rect x="363" y="152" width="3.5" height="20" rx="0.5" /><rect x="369" y="152" width="1.5" height="20" rx="0.5" />
                  <rect x="373" y="152" width="2" height="20" rx="0.5" /><rect x="377" y="152" width="1" height="20" rx="0.5" />
                  <rect x="380" y="152" width="3" height="20" rx="0.5" /><rect x="386" y="152" width="1.5" height="20" rx="0.5" />
                  <rect x="390" y="152" width="2.5" height="20" rx="0.5" /><rect x="395" y="152" width="1" height="20" rx="0.5" />
                  <rect x="398" y="152" width="2.5" height="20" rx="0.5" /><rect x="403" y="152" width="1.5" height="20" rx="0.5" />
                </g>
                <g className="lbx-laser">
                  <rect x="334" y="149" width="10" height="26" fill="url(#lbxLaserGrad)" opacity="0.55" />
                  <line x1="339" y1="149" x2="339" y2="175" stroke="#38BDF8" strokeWidth="1.6" />
                </g>
              </g>
              <rect x="197" y="191" width="106" height="14" rx="7" fill="#082F49" fillOpacity="0.85" stroke="#38BDF8" strokeWidth="0.75" strokeOpacity="0.65" />
              <text x="250" y="200.5" textAnchor="middle" fill="#7DD3FC" fontSize="7.2" fontWeight="600" className="lbx-sans">Phlebotomist · Live</text>
              <line x1="108" y1="215" x2="392" y2="215" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="108" y1="215" x2="392" y2="215" stroke="url(#lbxStageGrad)" strokeWidth="2.5" strokeLinecap="round" className="lbx-progress-bar" />
              <circle cx="108" cy="215" r="7" fill="#131020" stroke="#C084FC" strokeWidth="1.4" />
              <circle cx="108" cy="215" r="3.5" fill="#C084FC" />
              <text x="108" y="235" textAnchor="middle" fill="#D8B4FE" fontSize="8" fontWeight="600" className="lbx-mono">ORDERED</text>
              <circle cx="250" cy="215" r="6.5" fill="none" stroke="#38BDF8" strokeWidth="1.4" className="lbx-cyan-halo" />
              <circle cx="250" cy="215" r="7.5" fill="#0B1929" stroke="#38BDF8" strokeWidth="1.6" />
              <circle cx="250" cy="215" r="3.8" fill="#38BDF8" className="lbx-live-dot" />
              <text x="250" y="235" textAnchor="middle" fill="#7DD3FC" fontSize="8" fontWeight="700" className="lbx-mono">COLLECTED</text>
              <circle cx="392" cy="215" r="7" fill="#0A1F1B" stroke="#34D399" strokeWidth="1.4" />
              <circle cx="392" cy="215" r="3.5" fill="#34D399" />
              <text x="392" y="235" textAnchor="middle" fill="#6EE7B7" fontSize="8" fontWeight="600" className="lbx-mono">REPORTED</text>
            </g>
            <g className="lbx-pill-float" style={{ animationDelay: '0.4s' }}>
              <rect x="50" y="290" width="176" height="48" rx="12" fill="url(#lbxPillBg)" stroke="url(#lbxEmeraldStroke)" strokeWidth="1.4" />
              <text x="138" y="310" textAnchor="middle" fill="#6EE7B7" fontSize="9.2" fontWeight="700" className="lbx-mono">DESIGN STUDIO</text>
              <text x="138" y="325.5" textAnchor="middle" fill="#94A3B8" fontSize="8.5" className="lbx-sans">Auto Report · Bill · Rx</text>
            </g>
            <g className="lbx-pill-float" style={{ animationDelay: '1s' }}>
              <rect x="274" y="290" width="176" height="48" rx="12" fill="url(#lbxPillBg)" stroke="url(#lbxCyanStroke)" strokeWidth="1.4" />
              <text x="362" y="310" textAnchor="middle" fill="#7DD3FC" fontSize="9.2" fontWeight="700" className="lbx-mono">LEDGER &amp; SYNC</text>
              <text x="362" y="325.5" textAnchor="middle" fill="#94A3B8" fontSize="8.5" className="lbx-sans">Doctor + Patient Alert</text>
            </g>
          </svg>
        </div>
      )}

      {pageId === 'pulseport' && (
        <div className="relative w-full h-full flex items-center justify-center">
          <svg viewBox="0 0 460 320" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{ maxWidth: '470px', overflow: 'visible' }}>
            <defs>
              <linearGradient id="cyanGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#0284C7" stopOpacity="0.35" />
              </linearGradient>
              <linearGradient id="violetGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#C084FC" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#7E22CE" stopOpacity="0.35" />
              </linearGradient>
              <linearGradient id="emeraldGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#34D399" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#059669" stopOpacity="0.3" />
              </linearGradient>
              <linearGradient id="cardSurface" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#13111C" stopOpacity="0.94" />
                <stop offset="100%" stopColor="#09080E" stopOpacity="0.98" />
              </linearGradient>
              <filter id="neonBlue" x="-25%" y="-25%" width="150%" height="150%">
                <feDropShadow dx="0" dy="0" stdDeviation="9" floodColor="#38BDF8" floodOpacity="0.32" />
              </filter>
              <filter id="neonPurple" x="-25%" y="-25%" width="150%" height="150%">
                <feDropShadow dx="0" dy="0" stdDeviation="9" floodColor="#A855F7" floodOpacity="0.32" />
              </filter>
              <style>{`
                .mono-label { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; letter-spacing: 0.12em; }
                .sans-title { font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
                @keyframes floatSlow { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-5px); } }
                @keyframes floatDelayed { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(5px); } }
                @keyframes pulseDot { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.4; transform: scale(0.75); } }
                @keyframes flowDash { to { stroke-dashoffset: -24; } }
                @keyframes progressFill { 0%, 15% { width: 42px; } 50%, 85% { width: 96px; } 100% { width: 42px; } }
                .card-left { animation: floatSlow 5s ease-in-out infinite; }
                .card-right-top { animation: floatDelayed 5.5s ease-in-out infinite; }
                .card-right-bot { animation: floatSlow 6s ease-in-out infinite; }
                .live-dot { transform-box: fill-box; transform-origin: center; animation: pulseDot 1.8s ease-in-out infinite; }
                .data-wire { stroke-dasharray: 4 4; animation: flowDash 1.4s linear infinite; }
                .queue-bar { animation: progressFill 6s ease-in-out infinite; }
              `}</style>
            </defs>
            <circle cx="145" cy="160" r="95" fill="#38BDF8" opacity="0.06" />
            <circle cx="330" cy="160" r="95" fill="#A855F7" opacity="0.07" />
            <path d="M 218 122 C 245 122, 248 92, 272 92" fill="none" stroke="#38BDF8" strokeWidth="1.5" strokeOpacity="0.6" className="data-wire" />
            <path d="M 218 205 C 245 205, 248 225, 272 225" fill="none" stroke="#A855F7" strokeWidth="1.5" strokeOpacity="0.6" className="data-wire" />
            <g className="card-left" filter="url(#neonBlue)">
              <rect x="34" y="36" width="184" height="248" rx="22" fill="url(#cardSurface)" stroke="url(#cyanGlow)" strokeWidth="1.75" />
              <text x="52" y="64" fill="#7DD3FC" fontSize="8.5" fontWeight="600" className="mono-label">PULSEPORT APP</text>
              <circle cx="194" cy="61" r="3.5" fill="#10B981" className="live-dot" />
              <text x="52" y="88" fill="#F8FAFC" fontSize="13" fontWeight="600" className="sans-title">Dr. A. Mehta</text>
              <text x="52" y="103" fill="#94A3B8" fontSize="9.5" className="sans-title">Live Queue · Panacea Sync</text>
              <rect x="50" y="116" width="152" height="66" rx="12" fill="#0F172A" stroke="#1E293B" strokeWidth="1" />
              <text x="64" y="135" fill="#64748B" fontSize="8" className="mono-label">TOKEN</text>
              <text x="64" y="157" fill="#38BDF8" fontSize="20" fontWeight="700" className="sans-title">#14</text>
              <line x1="118" y1="126" x2="118" y2="170" stroke="#1E293B" strokeWidth="1" />
              <text x="130" y="135" fill="#64748B" fontSize="8" className="mono-label">AHEAD</text>
              <text x="130" y="157" fill="#F8FAFC" fontSize="20" fontWeight="700" className="sans-title">02</text>
              <rect x="64" y="168" width="124" height="4" rx="2" fill="#1E293B" />
              <rect x="64" y="168" width="68" height="4" rx="2" fill="#38BDF8" className="queue-bar" />
              <rect x="50" y="194" width="152" height="32" rx="9" fill="#064E3B" fillOpacity="0.35" stroke="url(#emeraldGlow)" strokeWidth="1" />
              <circle cx="64" cy="210" r="3" fill="#34D399" />
              <text x="74" y="213" fill="#6EE7B7" fontSize="8.5" fontWeight="600" className="mono-label">FAMILY: MUM · READY</text>
              <text x="52" y="252" fill="#64748B" fontSize="8" className="mono-label">EN · हिं · म · ગુ · اُردُو</text>
              <text x="52" y="266" fill="#94A3B8" fontSize="8" className="mono-label">ZERO WAITING ROOM</text>
            </g>
            <g className="card-right-top" filter="url(#neonPurple)">
              <rect x="272" y="42" width="156" height="106" rx="18" fill="url(#cardSurface)" stroke="url(#violetGlow)" strokeWidth="1.75" />
              <text x="288" y="66" fill="#D8B4FE" fontSize="8.5" fontWeight="600" className="mono-label">LABONIX HOME LAB</text>
              <text x="288" y="96" fill="#F8FAFC" fontSize="22" fontWeight="700" className="sans-title">12 <tspan fontSize="11" fill="#A855F7" fontWeight="500">MIN AWAY</tspan></text>
              <circle cx="293" cy="116" r="3" fill="#A855F7" />
              <line x1="296" y1="116" x2="322" y2="116" stroke="#A855F7" strokeWidth="1.5" />
              <circle cx="325" cy="116" r="3.5" fill="#38BDF8" className="live-dot" />
              <line x1="329" y1="116" x2="355" y2="116" stroke="#334155" strokeWidth="1.5" />
              <circle cx="358" cy="116" r="3" fill="#334155" />
              <text x="288" y="133" fill="#94A3B8" fontSize="8" className="mono-label">SAMPLE ON THE WAY</text>
            </g>
            <g className="card-right-bot">
              <rect x="272" y="168" width="156" height="106" rx="18" fill="url(#cardSurface)" stroke="url(#cyanGlow)" strokeWidth="1.5" />
              <text x="288" y="192" fill="#7DD3FC" fontSize="8.5" fontWeight="600" className="mono-label">PHARMIXO · RX</text>
              <text x="288" y="218" fill="#F8FAFC" fontSize="14" fontWeight="600" className="sans-title">Digital Rx Sync</text>
              <text x="288" y="234" fill="#94A3B8" fontSize="9.5" className="sans-title">1-Tap Chemist Order</text>
              <rect x="288" y="245" width="114" height="18" rx="6" fill="#1E1B4B" stroke="#6366F1" strokeWidth="0.8" />
              <text x="297" y="257" fill="#A5B4FC" fontSize="7.5" fontWeight="600" className="mono-label">ECOSYSTEM LINKED</text>
            </g>
          </svg>
        </div>
      )}

      {pageId === 'curenest' && (
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="absolute w-[440px] h-[440px] rounded-full bg-[radial-gradient(circle,rgba(8,145,178,0.18)_0%,transparent_70%)] pointer-events-none" />
          <div className="absolute w-[340px] h-[340px] rounded-full bg-[radial-gradient(circle,rgba(147,51,234,0.16)_0%,transparent_70%)] pointer-events-none" />

          <svg
            id="curenest-ward-svg"
            viewBox="0 0 580 410"
            width="100%"
            height="100%"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
            style={{ maxWidth: '610px', overflow: 'visible' }}
          >
            <defs>
              {/* Subtle Architectural Blueprint Dot Grid */}
              <pattern id="cn-dot-grid" width="18" height="18" patternUnits="userSpaceOnUse">
                <circle cx="1.2" cy="1.2" r="0.75" fill="#94A3B8" opacity="0.15" />
              </pattern>

              {/* Radial Ambient Backlight */}
              <radialGradient id="cn-aura" cx="54%" cy="48%" r="52%">
                <stop offset="0%" stopColor="#A855F7" stopOpacity="0.22" />
                <stop offset="45%" stopColor="#38BDF8" stopOpacity="0.1" />
                <stop offset="78%" stopColor="#F472B6" stopOpacity="0.05" />
                <stop offset="100%" stopColor="#090412" stopOpacity="0" />
              </radialGradient>

              {/* Glass Panel Surfaces */}
              <linearGradient id="cn-glass-dark" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#140D26" stopOpacity="0.96" />
                <stop offset="100%" stopColor="#0A0614" stopOpacity="0.98" />
              </linearGradient>

              <linearGradient id="cn-monitor-bg" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#0B1324" stopOpacity="0.97" />
                <stop offset="100%" stopColor="#070A14" stopOpacity="0.99" />
              </linearGradient>

              {/* Border Gradients */}
              <linearGradient id="cn-cyan-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.95" />
                <stop offset="55%" stopColor="#818CF8" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#34D399" stopOpacity="0.7" />
              </linearGradient>

              <linearGradient id="cn-violet-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#E879F9" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#A855F7" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#FDBA74" stopOpacity="0.55" />
              </linearGradient>

              <linearGradient id="cn-emerald-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#34D399" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#059669" stopOpacity="0.35" />
              </linearGradient>

              <linearGradient id="cn-saline-fluid" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#0284C7" stopOpacity="0.35" />
              </linearGradient>

              <linearGradient id="cn-mattress-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#22173A" />
                <stop offset="50%" stopColor="#171029" />
                <stop offset="100%" stopColor="#1E1433" />
              </linearGradient>

              {/* Filters */}
              <filter id="cn-card-shadow" x="-15%" y="-15%" width="130%" height="130%">
                <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#000000" floodOpacity="0.6" />
              </filter>

              <filter id="cn-cyan-glow" x="-40%" y="-40%" width="180%" height="180%">
                <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#38BDF8" floodOpacity="0.85" />
              </filter>

              <filter id="cn-emerald-glow" x="-40%" y="-40%" width="180%" height="180%">
                <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#34D399" floodOpacity="0.9" />
              </filter>

              {/* Telemetry Conduit Paths */}
              <path id="cn-wire-handover" d="M 228 66 C 254 66, 252 84, 276 84" fill="none" />
              <path id="cn-wire-iv" d="M 218 228 C 246 228, 246 168, 276 168" fill="none" />
              <path id="cn-wire-bed" d="M 196 294 C 244 294, 242 222, 276 222" fill="none" />
              <path id="cn-wire-ward" d="M 418 256 L 418 286" fill="none" />

              {/* Self-Contained Keyframes & Typography */}
              <style>{`
                .cn-mono {
                  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
                  letter-spacing: 0.08em;
                }
                .cn-mono-tight {
                  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
                  letter-spacing: 0.045em;
                }
                .cn-sans {
                  font-family: 'Inter', 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
                }

                @keyframes cnDashFlow {
                  to { stroke-dashoffset: -28; }
                }
                @keyframes cnEcgSweep {
                  0% { stroke-dashoffset: 320; }
                  100% { stroke-dashoffset: 0; }
                }
                @keyframes cnPlethSweep {
                  0% { stroke-dashoffset: 280; }
                  100% { stroke-dashoffset: 0; }
                }
                @keyframes cnPulseLive {
                  0%, 100% { opacity: 1; transform: scale(1); }
                  50% { opacity: 0.42; transform: scale(0.75); }
                }
                @keyframes cnDripFall {
                  0% { transform: translateY(0px); opacity: 0; }
                  15% { opacity: 1; }
                  85% { opacity: 1; }
                  100% { transform: translateY(20px); opacity: 0; }
                }
                @keyframes cnFluidBreath {
                  0%, 100% { transform: translateY(0px); }
                  50% { transform: translateY(2px); }
                }
                @keyframes cnFloatSlow {
                  0%, 100% { transform: translateY(0px); }
                  50% { transform: translateY(-3px); }
                }

                .cn-wire-dash {
                  stroke-dasharray: 4 5;
                  animation: cnDashFlow 1.5s linear infinite;
                }
                .cn-ecg-trace {
                  stroke-dasharray: 320;
                  animation: cnEcgSweep 3.1s linear infinite;
                }
                .cn-pleth-trace {
                  stroke-dasharray: 280;
                  animation: cnPlethSweep 3.6s linear infinite;
                }
                .cn-live-dot {
                  transform-box: fill-box;
                  transform-origin: center;
                  animation: cnPulseLive 1.7s ease-in-out infinite;
                }
                .cn-drip-drop {
                  animation: cnDripFall 1.9s ease-in infinite;
                }
                .cn-fluid-wave {
                  animation: cnFluidBreath 3.4s ease-in-out infinite;
                }
                .cn-float-card {
                  animation: cnFloatSlow 5.6s ease-in-out infinite;
                }
                @media (prefers-reduced-motion: reduce) {
                  .cn-wire-dash, .cn-ecg-trace, .cn-pleth-trace, .cn-live-dot, .cn-drip-drop, .cn-fluid-wave, .cn-float-card {
                    animation: none !important;
                  }
                }
              `}</style>
            </defs>

            {/* Background Blueprint Grid + Radial Aura */}
            <rect x="8" y="10" width="564" height="356" rx="18" fill="url(#cn-dot-grid)" />
            <ellipse cx="305" cy="195" rx="265" ry="178" fill="url(#cn-aura)" />

            {/* Subtle Architectural Corner Crosshairs */}
            <g stroke="#94A3B8" strokeWidth="0.75" strokeOpacity="0.3">
              <path d="M 22 18 V 26 M 18 22 H 26" />
              <path d="M 558 18 V 26 M 554 22 H 562" />
              <path d="M 22 346 V 354 M 18 350 H 26" />
              <path d="M 558 346 V 354 M 554 350 H 562" />
            </g>

            {/* Animated Telemetry Conduits & Traveling Signal Packets */}
            <g fill="none" strokeWidth="2.4" strokeOpacity="0.14">
              <use href="#cn-wire-handover" stroke="#E879F9" />
              <use href="#cn-wire-iv" stroke="#38BDF8" />
              <use href="#cn-wire-bed" stroke="#FDBA74" />
              <use href="#cn-wire-ward" stroke="#34D399" />
            </g>

            <g fill="none" strokeWidth="1.35" strokeOpacity="0.72">
              <use href="#cn-wire-handover" stroke="#E879F9" className="cn-wire-dash" />
              <use href="#cn-wire-iv" stroke="#38BDF8" className="cn-wire-dash" />
              <use href="#cn-wire-bed" stroke="#FDBA74" className="cn-wire-dash" />
              <use href="#cn-wire-ward" stroke="#34D399" className="cn-wire-dash" />
            </g>

            {/* Traveling Telemetry Data Packets */}
            <circle r="2.8" fill="#E879F9" filter="url(#cn-cyan-glow)">
              <animateMotion dur="2.2s" repeatCount="indefinite">
                <mpath href="#cn-wire-handover" />
              </animateMotion>
            </circle>
            <circle r="2.8" fill="#38BDF8" filter="url(#cn-cyan-glow)">
              <animateMotion dur="2.4s" begin="0.4s" repeatCount="indefinite">
                <mpath href="#cn-wire-iv" />
              </animateMotion>
            </circle>
            <circle r="2.8" fill="#FDBA74" filter="url(#cn-cyan-glow)">
              <animateMotion dur="2.6s" begin="0.8s" repeatCount="indefinite">
                <mpath href="#cn-wire-bed" />
              </animateMotion>
            </circle>
            <circle r="2.6" fill="#34D399" filter="url(#cn-emerald-glow)">
              <animateMotion dur="1.7s" begin="0.2s" repeatCount="indefinite">
                <mpath href="#cn-wire-ward" />
              </animateMotion>
            </circle>

            {/* MODULE 1 (TOP-LEFT): AUTOMATED NURSE SHIFT HANDOVER LOG */}
            <g className="cn-float-card" filter="url(#cn-card-shadow)">
              <rect x="18" y="22" width="210" height="106" rx="14" fill="url(#cn-glass-dark)" stroke="url(#cn-violet-stroke)" strokeWidth="1.25" />

              <circle cx="33" cy="39" r="3" fill="#E879F9" className="cn-live-dot" />
              <text x="42" y="42" fill="#F0ABFC" fontSize="7.8" fontWeight="700" className="cn-mono">SHIFT HANDOVER LOG</text>
              <rect x="174" y="31" width="44" height="15" rx="7.5" fill="#3B0764" fillOpacity="0.7" stroke="#C084FC" strokeWidth="0.75" />
              <text x="196" y="41" textAnchor="middle" fill="#E9D5FF" fontSize="6.6" fontWeight="700" className="cn-mono">B → C</text>

              <line x1="28" y1="53" x2="218" y2="53" stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="1" />

              <circle cx="34" cy="69" r="4.5" fill="#064E3B" stroke="#34D399" strokeWidth="0.9" />
              <path d="M 32 69 L 33.4 70.5 L 36.2 67.4" fill="none" stroke="#6EE7B7" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
              <text x="44" y="71.5" fill="#E2E8F0" fontSize="8.2" className="cn-sans">Vitals &amp; Meds Signed · 21:00</text>

              <circle cx="34" cy="89" r="4.5" fill="#064E3B" stroke="#34D399" strokeWidth="0.9" />
              <path d="M 32 89 L 33.4 90.5 L 36.2 87.4" fill="none" stroke="#6EE7B7" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
              <text x="44" y="91.5" fill="#E2E8F0" fontSize="8.2" className="cn-sans">0.9% NaCl Rate Auto-Logged</text>

              <circle cx="34" cy="109" r="3" fill="#FDBA74" />
              <text x="44" y="111.5" fill="#CBD5E1" fontSize="8" className="cn-sans">Next Round: 22:00 · Dr. Nair</text>
            </g>

            {/* MODULE 2 (LOWER-LEFT): SMART ICU BED + SALINE INFUSION UNIT */}
            <g filter="url(#cn-card-shadow)">
              <rect x="18" y="144" width="210" height="214" rx="14" fill="url(#cn-glass-dark)" stroke="#A855F7" strokeOpacity="0.28" strokeWidth="1.1" />

              <text x="31" y="164" fill="#94A3B8" fontSize="7.4" fontWeight="600" className="cn-mono">SMART BED 04 · INFUSION</text>
              <text x="215" y="164" textAnchor="end" fill="#FDBA74" fontSize="7.2" fontWeight="600" className="cn-mono">HEAD 30°</text>
              <line x1="28" y1="172" x2="218" y2="172" stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="1" />

              {/* SMART IV POLE & 0.9% NaCl SALINE BAG */}
              <g>
                <line x1="176" y1="184" x2="176" y2="334" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
                <path d="M 164 188 H 188 M 164 188 V 192 M 188 188 V 192" fill="none" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="164" y1="334" x2="188" y2="334" stroke="#64748B" strokeWidth="2.2" strokeLinecap="round" />

                <rect x="150" y="193" width="30" height="44" rx="7" fill="#081C2E" stroke="#38BDF8" strokeWidth="1.25" />
                <g className="cn-fluid-wave">
                  <rect x="152" y="207" width="26" height="28" rx="5" fill="url(#cn-saline-fluid)" />
                  <line x1="153" y1="207" x2="177" y2="207" stroke="#BAE6FD" strokeWidth="1.1" strokeOpacity="0.85" />
                </g>
                <text x="165" y="203" textAnchor="middle" fill="#BAE6FD" fontSize="5.6" fontWeight="700" className="cn-mono-tight">0.9% NaCl</text>
                <text x="165" y="224" textAnchor="middle" fill="#E0F2FE" fontSize="6.4" fontWeight="700" className="cn-mono-tight">640mL</text>

                <rect x="162" y="238" width="6" height="19" rx="3" fill="#0B192C" stroke="#38BDF8" strokeWidth="0.9" strokeOpacity="0.75" />
                <circle cx="165" cy="240" r="1.7" fill="#7DD3FC" className="cn-drip-drop" />

                <rect x="182" y="214" width="38" height="32" rx="6" fill="#0B1324" stroke="#38BDF8" strokeWidth="1.1" />
                <text x="201" y="226" textAnchor="middle" fill="#38BDF8" fontSize="8.2" fontWeight="700" className="cn-mono-tight">85</text>
                <text x="201" y="235" textAnchor="middle" fill="#94A3B8" fontSize="5.5" className="cn-mono-tight">mL/hr</text>
                <circle cx="188" cy="241" r="1.7" fill="#34D399" className="cn-live-dot" />
                <text x="193" y="243" fill="#6EE7B7" fontSize="5.4" fontWeight="700" className="cn-mono-tight">FLOW</text>

                <path d="M 165 257 C 165 276, 148 278, 128 282" fill="none" stroke="#38BDF8" strokeWidth="1.1" strokeOpacity="0.7" />
              </g>

              {/* ARCHITECTURAL SMART ICU BED */}
              <g>
                <ellipse cx="96" cy="336" rx="66" ry="7" fill="#A855F7" opacity="0.16" />

                <rect x="64" y="316" width="64" height="16" rx="4" fill="#161028" stroke="#64748B" strokeWidth="1" />
                <rect x="44" y="330" width="104" height="4.5" rx="2" fill="#334155" />
                <circle cx="52" cy="336" r="4" fill="#0F172A" stroke="#94A3B8" strokeWidth="1.2" />
                <circle cx="140" cy="336" r="4" fill="#0F172A" stroke="#94A3B8" strokeWidth="1.2" />

                <rect x="31" y="246" width="9" height="68" rx="4" fill="#1E1438" stroke="#C084FC" strokeWidth="1.35" />
                <rect x="148" y="264" width="8" height="50" rx="3.5" fill="#1E1438" stroke="#A855F7" strokeWidth="1.2" />

                <path d="M 41 268 L 78 284 L 147 284 L 147 301 L 41 301 Z" fill="url(#cn-mattress-grad)" stroke="#EAE1C8" strokeOpacity="0.65" strokeWidth="1.15" strokeLinejoin="round" />
                <ellipse cx="55" cy="269" rx="13" ry="5.5" transform="rotate(22 55 269)" fill="#EAE1C8" fillOpacity="0.92" />

                <rect x="74" y="274" width="44" height="18" rx="4" fill="none" stroke="#38BDF8" strokeWidth="1.2" strokeOpacity="0.78" />
                <line x1="88" y1="274" x2="88" y2="292" stroke="#38BDF8" strokeWidth="0.9" strokeOpacity="0.55" />
                <line x1="104" y1="274" x2="104" y2="292" stroke="#38BDF8" strokeWidth="0.9" strokeOpacity="0.55" />

                <rect x="38" y="301" width="114" height="10" rx="3" fill="#130E24" stroke="#A855F7" strokeWidth="1.1" />
                <line x1="48" y1="306" x2="142" y2="306" stroke="#34D399" strokeWidth="1.6" strokeDasharray="10 6" strokeOpacity="0.75" />

                <rect x="31" y="343" width="118" height="10" rx="5" fill="#1A1130" />
                <circle cx="38" cy="348" r="2" fill="#34D399" />
                <text x="44" y="350.5" fill="#CBD5E1" fontSize="6.1" fontWeight="600" className="cn-mono-tight">WEIGHT · RAIL LOCKED</text>
              </g>
            </g>

            {/* MODULE 3 (TOP-RIGHT): MULTI-PARAMETER ICU BED MONITOR */}
            <g filter="url(#cn-card-shadow)">
              <rect x="276" y="22" width="286" height="234" rx="16" fill="url(#cn-monitor-bg)" stroke="url(#cn-cyan-stroke)" strokeWidth="1.45" />

              <rect x="290" y="35" width="7" height="7" rx="2" fill="#38BDF8" />
              <text x="303" y="41.5" fill="#E0F2FE" fontSize="9.5" fontWeight="700" className="cn-mono">BED 04 · ICU WARD A</text>

              <rect x="484" y="30" width="66" height="18" rx="9" fill="#064E3B" fillOpacity="0.5" stroke="#34D399" strokeWidth="0.85" />
              <circle cx="495" cy="39" r="2.6" fill="#34D399" className="cn-live-dot" />
              <text x="503" y="41.8" fill="#6EE7B7" fontSize="7" fontWeight="700" className="cn-mono">SYNCED</text>

              <line x1="276" y1="55" x2="562" y2="55" stroke="#38BDF8" strokeOpacity="0.16" strokeWidth="1" />

              {/* WAVEFORM ROW 1: ECG LEAD II (Emerald) */}
              <g>
                <text x="290" y="72" fill="#34D399" fontSize="7.4" fontWeight="700" className="cn-mono">ECG · LEAD II</text>
                <line x1="290" y1="92" x2="468" y2="92" stroke="#34D399" strokeOpacity="0.12" strokeWidth="0.8" />
                <path d="M 290 92 L 312 92 L 318 86 L 324 92 L 332 92 L 336 98 L 342 68 L 348 104 L 354 92 L 366 92 L 374 84 L 382 92 L 406 92 L 412 86 L 418 92 L 426 92 L 430 98 L 436 68 L 442 104 L 448 92 L 468 92" fill="none" stroke="#34D399" strokeWidth="1.2" strokeOpacity="0.22" />
                <path d="M 290 92 L 312 92 L 318 86 L 324 92 L 332 92 L 336 98 L 342 68 L 348 104 L 354 92 L 366 92 L 374 84 L 382 92 L 406 92 L 412 86 L 418 92 L 426 92 L 430 98 L 436 68 L 442 104 L 448 92 L 468 92" fill="none" stroke="#34D399" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" filter="url(#cn-emerald-glow)" className="cn-ecg-trace" />
                <text x="548" y="72" textAnchor="end" fill="#6EE7B7" fontSize="7" fontWeight="600" className="cn-mono">HR (BPM)</text>
                <text x="548" y="99" textAnchor="end" fill="#34D399" fontSize="25" fontWeight="700" className="cn-mono">72</text>
              </g>

              <line x1="290" y1="112" x2="548" y2="112" stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="1" />

              {/* WAVEFORM ROW 2: SpO2 PLETHYSMOGRAPH (Cyan) */}
              <g>
                <text x="290" y="128" fill="#38BDF8" fontSize="7.4" fontWeight="700" className="cn-mono">SpO2 · PLETH</text>
                <path d="M 290 151 C 300 151, 306 132, 316 132 C 324 132, 326 144, 333 142 C 340 140, 344 151, 354 151 C 364 151, 370 132, 380 132 C 388 132, 390 144, 397 142 C 404 140, 408 151, 418 151 C 428 151, 434 132, 444 132 C 452 132, 456 145, 468 150" fill="none" stroke="#38BDF8" strokeWidth="1.1" strokeOpacity="0.22" />
                <path d="M 290 151 C 300 151, 306 132, 316 132 C 324 132, 326 144, 333 142 C 340 140, 344 151, 354 151 C 364 151, 370 132, 380 132 C 388 132, 390 144, 397 142 C 404 140, 408 151, 418 151 C 428 151, 434 132, 444 132 C 452 132, 456 145, 468 150" fill="none" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" filter="url(#cn-cyan-glow)" className="cn-pleth-trace" />
                <text x="548" y="128" textAnchor="end" fill="#7DD3FC" fontSize="7" fontWeight="600" className="cn-mono">SpO2 (%)</text>
                <text x="548" y="155" textAnchor="end" fill="#38BDF8" fontSize="24" fontWeight="700" className="cn-mono">99</text>
              </g>

              <line x1="290" y1="168" x2="548" y2="168" stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="1" />

              {/* BOTTOM VITALS METRIC TILES ROW (NIBP, RESP, TEMP) */}
              <g>
                <rect x="290" y="180" width="94" height="60" rx="10" fill="#10182C" stroke="#38BDF8" strokeOpacity="0.28" strokeWidth="1" />
                <text x="300" y="196" fill="#94A3B8" fontSize="6.8" fontWeight="600" className="cn-mono">NIBP mmHg</text>
                <text x="300" y="218" fill="#F8FAFC" fontSize="14.5" fontWeight="700" className="cn-mono-tight">118/76</text>
                <text x="300" y="232" fill="#7DD3FC" fontSize="6.8" className="cn-mono-tight">MAP 90 · OK</text>

                <rect x="392" y="180" width="74" height="60" rx="10" fill="#17102B" stroke="#C084FC" strokeOpacity="0.32" strokeWidth="1" />
                <text x="401" y="196" fill="#94A3B8" fontSize="6.8" fontWeight="600" className="cn-mono">RESP</text>
                <text x="401" y="218" fill="#E9D5FF" fontSize="15.5" fontWeight="700" className="cn-mono">16</text>
                <text x="401" y="232" fill="#C084FC" fontSize="6.6" className="cn-mono-tight">rpm · STABLE</text>

                <rect x="474" y="180" width="74" height="60" rx="10" fill="#1F1616" stroke="#FDBA74" strokeOpacity="0.32" strokeWidth="1" />
                <text x="483" y="196" fill="#94A3B8" fontSize="6.8" fontWeight="600" className="cn-mono">TEMP</text>
                <text x="483" y="218" fill="#FDBA74" fontSize="14.5" fontWeight="700" className="cn-mono-tight">98.4</text>
                <text x="483" y="232" fill="#FDE68A" fontSize="6.6" className="cn-mono-tight">°F · NORMAL</text>
              </g>
            </g>

            {/* MODULE 4 (BOTTOM-RIGHT): WARD-WIDE BED MATRIX */}
            <g filter="url(#cn-card-shadow)">
              <rect x="276" y="286" width="286" height="72" rx="14" fill="url(#cn-glass-dark)" stroke="url(#cn-emerald-stroke)" strokeWidth="1.2" />

              <text x="290" y="305" fill="#6EE7B7" fontSize="7.6" fontWeight="700" className="cn-mono">ICU WARD A · SYNCHRONIZED MATRIX</text>
              <text x="548" y="305" textAnchor="end" fill="#94A3B8" fontSize="7" className="cn-mono">6 / 6 LIVE</text>

              <g fontSize="7.2" fontWeight="700" className="cn-mono-tight">
                <rect x="290" y="315" width="39" height="31" rx="7" fill="#0D1624" stroke="#1E293B" strokeWidth="0.9" />
                <circle cx="309.5" cy="324" r="2.2" fill="#34D399" />
                <text x="309.5" y="339" textAnchor="middle" fill="#94A3B8">B-01</text>

                <rect x="334" y="315" width="39" height="31" rx="7" fill="#0D1624" stroke="#1E293B" strokeWidth="0.9" />
                <circle cx="353.5" cy="324" r="2.2" fill="#34D399" />
                <text x="353.5" y="339" textAnchor="middle" fill="#94A3B8">B-02</text>

                <rect x="378" y="315" width="39" height="31" rx="7" fill="#0D1624" stroke="#1E293B" strokeWidth="0.9" />
                <circle cx="397.5" cy="324" r="2.2" fill="#38BDF8" />
                <text x="397.5" y="339" textAnchor="middle" fill="#94A3B8">B-03</text>

                <rect x="422" y="315" width="39" height="31" rx="7" fill="#1C1036" stroke="#38BDF8" strokeWidth="1.35" />
                <circle cx="441.5" cy="324" r="2.5" fill="#34D399" className="cn-live-dot" />
                <text x="441.5" y="339" textAnchor="middle" fill="#F8FAFC">B-04</text>

                <rect x="466" y="315" width="39" height="31" rx="7" fill="#0D1624" stroke="#1E293B" strokeWidth="0.9" />
                <circle cx="485.5" cy="324" r="2.2" fill="#FDBA74" />
                <text x="485.5" y="339" textAnchor="middle" fill="#94A3B8">B-05</text>

                <rect x="510" y="315" width="39" height="31" rx="7" fill="#0D1624" stroke="#1E293B" strokeWidth="0.9" />
                <circle cx="529.5" cy="324" r="2.2" fill="#34D399" />
                <text x="529.5" y="339" textAnchor="middle" fill="#94A3B8">B-06</text>
              </g>
            </g>

            {/* BOTTOM ARCHITECTURAL TELEMETRY RULER */}
            <g>
              <line x1="18" y1="380" x2="562" y2="380" stroke="#94A3B8" strokeWidth="0.7" strokeOpacity="0.25" />
              <circle cx="24" cy="394" r="2.5" fill="#34D399" className="cn-live-dot" />
              <text x="33" y="397" fill="#CBD5E1" fontSize="7.4" fontWeight="600" className="cn-mono">CURENEST WARD OS · MULTI-PARAMETER SYNC</text>
              <text x="562" y="397" textAnchor="end" fill="#94A3B8" fontSize="7.2" className="cn-mono">HL7 / FHIR · ZERO HANDOVER GAPS</text>
            </g>
          </svg>
        </div>
      )}

      {pageId === 'pharmixo' && (
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="absolute w-[440px] h-[440px] rounded-full bg-[radial-gradient(circle,rgba(192,38,211,0.18)_0%,transparent_70%)] pointer-events-none" />
          <div className="absolute w-[340px] h-[340px] rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.12)_0%,transparent_70%)] pointer-events-none" />

          <svg
            id="pharmixo-network-svg"
            viewBox="0 0 580 420"
            width="100%"
            height="100%"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
            style={{ maxWidth: '610px', overflow: 'visible' }}
          >
            <defs>
              {/* Radial Ambient Backlight */}
              <radialGradient id="phx-aura" cx="50%" cy="47%" r="50%">
                <stop offset="0%" stopColor="#D946EF" stopOpacity="0.22" />
                <stop offset="42%" stopColor="#38BDF8" stopOpacity="0.1" />
                <stop offset="76%" stopColor="#FDBA74" stopOpacity="0.05" />
                <stop offset="100%" stopColor="#090412" stopOpacity="0" />
              </radialGradient>

              {/* Rotating Radar Sweep Cone Gradient */}
              <linearGradient id="phx-sweep-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.34" />
                <stop offset="55%" stopColor="#E879F9" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#E879F9" stopOpacity="0" />
              </linearGradient>

              {/* Central Obsidian Core Fill */}
              <radialGradient id="phx-core-bg" cx="38%" cy="32%" r="70%">
                <stop offset="0%" stopColor="#1E1338" stopOpacity="0.98" />
                <stop offset="100%" stopColor="#090512" stopOpacity="0.99" />
              </radialGradient>

              {/* Capsule Dual-Tone Metallic Gradients */}
              <linearGradient id="phx-cap-top" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F0ABFC" />
                <stop offset="55%" stopColor="#C084FC" />
                <stop offset="100%" stopColor="#7E22CE" />
              </linearGradient>

              <linearGradient id="phx-cap-bot" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#EAE1C8" />
                <stop offset="100%" stopColor="#94A3B8" />
              </linearGradient>

              {/* Cold-Chain Thermal Gauge Arc Gradient */}
              <linearGradient id="phx-thermal-arc" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="55%" stopColor="#34D399" />
                <stop offset="100%" stopColor="#FDBA74" />
              </linearGradient>

              {/* Hex Core Border Gradient */}
              <linearGradient id="phx-hex-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#E879F9" />
                <stop offset="50%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#FDBA74" />
              </linearGradient>

              {/* Glow Filters */}
              <filter id="phx-cyan-glow" x="-60%" y="-60%" width="220%" height="220%">
                <feDropShadow dx="0" dy="0" stdDeviation="3.8" floodColor="#38BDF8" floodOpacity="0.92" />
              </filter>

              <filter id="phx-magenta-glow" x="-50%" y="-50%" width="200%" height="200%">
                <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor="#E879F9" floodOpacity="0.7" />
              </filter>

              <filter id="phx-emerald-glow" x="-60%" y="-60%" width="220%" height="220%">
                <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#34D399" floodOpacity="0.9" />
              </filter>

              {/* Live Curved GPS Delivery Trajectory Along Lower-Right Radar Orbit */}
              <path id="phx-gps-arc" d="M 358 292 A 118 118 0 0 0 408 196" fill="none" />

              {/* Inbound e-Rx Signal Path from Top-Left Emblem to Hex Core */}
              <path id="phx-erx-path" d="M 148 92 L 194 92 L 244 150" fill="none" />

              {/* Outbound Bio-Equivalence Check Path from Core to Bottom-Left */}
              <path id="phx-bio-path" d="M 244 242 L 194 302 L 154 302" fill="none" />

              {/* Self-Contained Keyframes & Typography */}
              <style>{`
                .phx-mono {
                  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
                  letter-spacing: 0.09em;
                }
                .phx-mono-tight {
                  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
                  letter-spacing: 0.05em;
                }
                .phx-sans {
                  font-family: 'Inter', 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
                }

                @keyframes phxSpinCW {
                  from { transform: rotate(0deg); }
                  to { transform: rotate(360deg); }
                }
                @keyframes phxSpinCCW {
                  from { transform: rotate(360deg); }
                  to { transform: rotate(0deg); }
                }
                @keyframes phxDashFlow {
                  to { stroke-dashoffset: -28; }
                }
                @keyframes phxPulseLive {
                  0%, 100% { opacity: 1; transform: scale(1); }
                  50% { opacity: 0.42; transform: scale(0.76); }
                }
                @keyframes phxRadarPing {
                  0% { transform: scale(0.75); opacity: 0.85; }
                  100% { transform: scale(2.25); opacity: 0; }
                }
                @keyframes phxCapsuleFloat {
                  0%, 100% { transform: translateY(0px); }
                  50% { transform: translateY(-3px); }
                }

                .phx-radar-sweep {
                  transform-box: view-box;
                  transform-origin: 290px 196px;
                  animation: phxSpinCW 9.5s linear infinite;
                }
                .phx-ring-cw {
                  transform-box: fill-box;
                  transform-origin: center;
                  animation: phxSpinCW 42s linear infinite;
                }
                .phx-ring-ccw {
                  transform-box: fill-box;
                  transform-origin: center;
                  animation: phxSpinCCW 26s linear infinite;
                }
                .phx-wire-dash {
                  stroke-dasharray: 4 5;
                  animation: phxDashFlow 1.45s linear infinite;
                }
                .phx-live-dot {
                  transform-box: fill-box;
                  transform-origin: center;
                  animation: phxPulseLive 1.75s ease-in-out infinite;
                }
                .phx-radar-ring {
                  transform-box: fill-box;
                  transform-origin: center;
                  animation: phxRadarPing 2.2s cubic-bezier(0.2, 0.8, 0.2, 1) infinite;
                }
                .phx-capsule {
                  animation: phxCapsuleFloat 4.2s ease-in-out infinite;
                }
                @media (prefers-reduced-motion: reduce) {
                  .phx-radar-sweep, .phx-ring-cw, .phx-ring-ccw, .phx-wire-dash, .phx-live-dot, .phx-radar-ring, .phx-capsule {
                    animation: none !important;
                  }
                }
              `}</style>
            </defs>

            {/* 1. GEOSPATIAL RADAR FIELD & CONCENTRIC AZIMUTH RINGS */}
            <ellipse cx="290" cy="196" rx="255" ry="182" fill="url(#phx-aura)" />

            <g stroke="#94A3B8" strokeWidth="0.6" strokeOpacity="0.14">
              <line x1="118" y1="196" x2="462" y2="196" strokeDasharray="3 6" />
              <line x1="290" y1="24" x2="290" y2="368" strokeDasharray="3 6" />
            </g>

            <circle cx="290" cy="196" r="158" fill="none" stroke="#94A3B8" strokeWidth="0.7" strokeOpacity="0.16" />
            <circle cx="290" cy="196" r="158" fill="none" stroke="#E879F9" strokeWidth="1.1" strokeOpacity="0.32" strokeDasharray="2 14" className="phx-ring-cw" />
            <circle cx="290" cy="196" r="118" fill="none" stroke="#38BDF8" strokeWidth="0.85" strokeOpacity="0.24" strokeDasharray="4 7" />
            <circle cx="290" cy="196" r="82" fill="none" stroke="#A855F7" strokeWidth="0.7" strokeOpacity="0.22" />

            <g stroke="#EAE1C8" strokeWidth="0.9" strokeOpacity="0.38">
              <line x1="290" y1="32" x2="290" y2="42" />
              <line x1="290" y1="350" x2="290" y2="360" />
              <line x1="126" y1="196" x2="136" y2="196" />
              <line x1="444" y1="196" x2="454" y2="196" />
            </g>
            <text x="290" y="25" textAnchor="middle" fill="#64748B" fontSize="6.8" className="phx-mono">000° N · GPS</text>

            {/* Rotating Translucent Radar Sweep Cone */}
            <g className="phx-radar-sweep">
              <path d="M 290 196 L 290 38 A 158 158 0 0 1 402 84 Z" fill="url(#phx-sweep-grad)" />
              <line x1="290" y1="196" x2="290" y2="38" stroke="#38BDF8" strokeWidth="1.15" strokeOpacity="0.65" />
            </g>

            {/* 2. COLD-CHAIN THERMAL ARC GAUGE */}
            <path d="M 216 232 A 82 82 0 1 0 364 232" fill="none" stroke="#1E1B2E" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M 216 232 A 82 82 0 0 0 352 248" fill="none" stroke="url(#phx-thermal-arc)" strokeWidth="3.6" strokeLinecap="round" filter="url(#phx-cyan-glow)" />
            <circle cx="290" cy="278" r="4.2" fill="#090512" stroke="#38BDF8" strokeWidth="1.8" filter="url(#phx-cyan-glow)" />
            <circle cx="290" cy="278" r="1.6" fill="#EAE1C8" />

            <text x="290" y="299" textAnchor="middle" fill="#F8FAFC" fontSize="11.5" fontWeight="700" className="phx-mono">4.2°C</text>
            <text x="290" y="311" textAnchor="middle" fill="#7DD3FC" fontSize="6.8" fontWeight="600" className="phx-mono">COLD-CHAIN 2–8°C LOCKED</text>

            {/* 3. SECTOR 02: RADIAL FEFO INVENTORY AI ARCS */}
            <path d="M 308 66 A 131 131 0 0 1 414 154" fill="none" stroke="#1E1B2E" strokeWidth="4" strokeLinecap="round" />
            <path d="M 308 66 A 131 131 0 0 1 411 146" fill="none" stroke="#34D399" strokeWidth="3.2" strokeLinecap="round" />

            <path d="M 310 56 A 141 141 0 0 1 424 151" fill="none" stroke="#1E1B2E" strokeWidth="4" strokeLinecap="round" />
            <path d="M 310 56 A 141 141 0 0 1 398 106" fill="none" stroke="#38BDF8" strokeWidth="3.2" strokeLinecap="round" />

            <path d="M 312 46 A 151 151 0 0 1 434 148" fill="none" stroke="#1E1B2E" strokeWidth="4" strokeLinecap="round" />
            <path d="M 312 46 A 151 151 0 0 1 358 62" fill="none" stroke="#FB7185" strokeWidth="3.2" strokeLinecap="round" />

            <polyline points="384,90 412,62 430,62" fill="none" stroke="#FDBA74" strokeWidth="0.95" strokeOpacity="0.75" />
            <circle cx="384" cy="90" r="2.6" fill="#FDBA74" />

            <text x="436" y="57" fill="#FDBA74" fontSize="8" fontWeight="700" className="phx-mono">02 · INVENTORY AI</text>
            <text x="436" y="70" fill="#F8FAFC" fontSize="10.2" fontWeight="600" className="phx-sans">FEFO Batch Expiry</text>
            <text x="436" y="83" fill="#94A3B8" fontSize="7.6" className="phx-mono-tight">#B-409 92% · #B-084 REORDER</text>

            {/* 4. SECTOR 01: CRYPTOGRAPHIC e-Rx HEX-LOCK CALLOUT */}
            <use href="#phx-erx-path" stroke="#E879F9" strokeWidth="2.2" strokeOpacity="0.16" />
            <use href="#phx-erx-path" stroke="#E879F9" strokeWidth="1.15" strokeOpacity="0.8" className="phx-wire-dash" />
            <circle r="2.7" fill="#E879F9" filter="url(#phx-magenta-glow)">
              <animateMotion dur="2.2s" repeatCount="indefinite">
                <mpath href="#phx-erx-path" />
              </animateMotion>
            </circle>

            <g transform="translate(132, 92)">
              <polygon points="0,-14 12,-7 12,7 0,14 -12,7 -12,-7" fill="#180D2B" stroke="#E879F9" strokeWidth="1.25" />
              <text x="0" y="3.5" textAnchor="middle" fill="#EAE1C8" fontSize="8.5" fontWeight="700" className="phx-sans">Rx</text>
            </g>

            <text x="112" y="74" textAnchor="end" fill="#F0ABFC" fontSize="8" fontWeight="700" className="phx-mono">01 · CRYPTO e-Rx</text>
            <text x="112" y="87" textAnchor="end" fill="#F8FAFC" fontSize="10.2" fontWeight="600" className="phx-sans">SHA-256 Verified</text>
            <text x="112" y="100" textAnchor="end" fill="#94A3B8" fontSize="7.6" className="phx-mono-tight">PANACEA MD · ZERO RE-TYPE</text>

            {/* 5. SECTOR 03: BIO-EQUIVALENCE INTERLOCK RINGS */}
            <use href="#phx-bio-path" stroke="#34D399" strokeWidth="2.2" strokeOpacity="0.16" />
            <use href="#phx-bio-path" stroke="#34D399" strokeWidth="1.15" strokeOpacity="0.78" className="phx-wire-dash" />
            <circle r="2.6" fill="#34D399" filter="url(#phx-emerald-glow)">
              <animateMotion dur="2.4s" begin="0.6s" repeatCount="indefinite">
                <mpath href="#phx-bio-path" />
              </animateMotion>
            </circle>

            <g transform="translate(134, 302)">
              <circle cx="-8" cy="0" r="11" fill="#0A1B1A" fillOpacity="0.85" stroke="#38BDF8" strokeWidth="1.2" />
              <circle cx="8" cy="0" r="11" fill="#08241C" fillOpacity="0.75" stroke="#34D399" strokeWidth="1.2" />
              <path d="M -3 0 L -0.5 2.5 L 4 -2.5" fill="none" stroke="#6EE7B7" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </g>

            <text x="112" y="294" textAnchor="end" fill="#6EE7B7" fontSize="8" fontWeight="700" className="phx-mono">03 · BIO-EQUIVALENCE</text>
            <text x="112" y="307" textAnchor="end" fill="#F8FAFC" fontSize="10.2" fontWeight="600" className="phx-sans">Generic Salt Check</text>
            <text x="112" y="320" textAnchor="end" fill="#94A3B8" fontSize="7.6" className="phx-mono-tight">99.8% MOLECULAR MATCH</text>

            {/* 6. SECTOR 04: LIVE GPS DISPENSATION ARC */}
            <use href="#phx-gps-arc" stroke="#34D399" strokeWidth="4.5" strokeOpacity="0.16" />
            <use href="#phx-gps-arc" stroke="#34D399" strokeWidth="1.8" strokeLinecap="round" className="phx-wire-dash" />

            <circle cx="358" cy="292" r="4.5" fill="#140D26" stroke="#E879F9" strokeWidth="1.6" />
            <circle cx="358" cy="292" r="1.8" fill="#E879F9" />

            <circle cx="408" cy="196" r="10" fill="none" stroke="#34D399" strokeWidth="1.1" className="phx-radar-ring" />
            <circle cx="408" cy="196" r="4.8" fill="#064E3B" stroke="#34D399" strokeWidth="1.6" />
            <circle cx="408" cy="196" r="1.9" fill="#EAE1C8" />

            <circle r="3.6" fill="#38BDF8" filter="url(#phx-cyan-glow)">
              <animateMotion dur="3.6s" repeatCount="indefinite">
                <mpath href="#phx-gps-arc" />
              </animateMotion>
            </circle>

            <polyline points="392,262 418,292 432,292" fill="none" stroke="#34D399" strokeWidth="0.95" strokeOpacity="0.75" />
            <circle cx="392" cy="262" r="2.4" fill="#34D399" />

            <text x="438" y="288" fill="#6EE7B7" fontSize="8" fontWeight="700" className="phx-mono">04 · GPS DISPENSATION</text>
            <text x="438" y="301" fill="#F8FAFC" fontSize="10.2" fontWeight="600" className="phx-sans">Geofence Drop · 14m</text>
            <text x="438" y="314" fill="#94A3B8" fontSize="7.6" className="phx-mono-tight">OTP LOCKED · 19.25°N 72.86°E</text>

            {/* 7. CENTRAL CRYPTOGRAPHIC CAPSULE & HEXAGONAL RX CORE */}
            <g filter="url(#phx-magenta-glow)">
              <circle cx="290" cy="196" r="64" fill="none" stroke="#E879F9" strokeWidth="1" strokeOpacity="0.55" strokeDasharray="16 12 6 12" className="phx-ring-ccw" />

              <polygon points="290,142 337,169 337,223 290,250 243,223 243,169" fill="url(#phx-core-bg)" stroke="url(#phx-hex-stroke)" strokeWidth="1.65" />
              <polygon points="290,151 329,174 329,218 290,241 251,218 251,174" fill="none" stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="0.9" />

              <g className="phx-capsule">
                <g transform="translate(290, 189) rotate(-36)">
                  <path d="M -22 -10 L 0 -10 L 0 10 L -22 10 A 10 10 0 0 1 -22 -10 Z" fill="url(#phx-cap-top)" />
                  <path d="M 0 -10 L 22 -10 A 10 10 0 0 1 22 10 L 0 10 Z" fill="url(#phx-cap-bot)" />
                  <line x1="-18" y1="-5" x2="18" y2="-5" stroke="#FFFFFF" strokeWidth="1.6" strokeOpacity="0.45" strokeLinecap="round" />
                  <line x1="0" y1="-10" x2="0" y2="10" stroke="#090512" strokeWidth="1.4" />
                </g>
              </g>

              <text x="290" y="226" textAnchor="middle" fill="#EAE1C8" fontSize="7.6" fontWeight="700" className="phx-mono">PHARMIXO</text>
              <text x="290" y="236" textAnchor="middle" fill="#7DD3FC" fontSize="6.1" fontWeight="600" className="phx-mono">RX ENGINE</text>
            </g>

            {/* 8. BOTTOM ARCHITECTURAL PHASE AXIS RULER */}
            <g>
              <line x1="18" y1="384" x2="562" y2="384" stroke="#94A3B8" strokeWidth="0.7" strokeOpacity="0.24" />
              <line x1="18" y1="379" x2="18" y2="389" stroke="#E879F9" strokeWidth="1" />
              <line x1="198" y1="379" x2="198" y2="389" stroke="#34D399" strokeWidth="1" />
              <line x1="382" y1="379" x2="382" y2="389" stroke="#FDBA74" strokeWidth="1" />
              <line x1="562" y1="379" x2="562" y2="389" stroke="#38BDF8" strokeWidth="1" />

              <text x="22" y="401" fill="#F0ABFC" fontSize="7.1" fontWeight="600" className="phx-mono">e-Rx SHA-256</text>
              <text x="202" y="401" fill="#6EE7B7" fontSize="7.1" fontWeight="600" className="phx-mono">BIO-EQUIVALENCE</text>
              <text x="386" y="401" fill="#FDBA74" fontSize="7.1" fontWeight="600" className="phx-mono">FEFO INVENTORY AI</text>
              <text x="562" y="401" textAnchor="end" fill="#7DD3FC" fontSize="7.1" fontWeight="600" className="phx-mono">4.2°C GPS DROP</text>
            </g>
          </svg>
        </div>
      )}
    </div>
  );
}
