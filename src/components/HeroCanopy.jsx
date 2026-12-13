/*
 * Hero canopy, rebuilt from the original prodsecops.com hero geometry.
 * Apex A and rim corners L, BL, BR, R. Four strings tie to the basket plate ends;
 * the lamp flame burns in the basket. Pillars 1-4 light canopy panels; pillar 5 lights the basket.
 */
import { useCycle, usePrefersReducedMotion } from '../lib/motion';
import { HERO_PILLARS } from '../data/content';

const A = [235, 22]; const L = [36, 158]; const R = [434, 160]; const BL = [142, 254]; const BR = [326, 254];
const PL = [197, 392]; const PR = [273, 392]; const C = [235, 392];
const P = (...pts) => pts.map((p) => p.join(',')).join(' ');
const FACES = [[A, L, BL], [A, BL, BR], [A, BR, R], [A, L, R]];
const ROPES = [{ from: L, to: PL, faces: [0, 3] }, { from: BL, to: PL, faces: [0, 1] }, { from: BR, to: PR, faces: [1, 2] }, { from: R, to: PR, faces: [2, 3] }];

export default function HeroCanopy() {
  const [active, setActive, setPaused] = useCycle(HERO_PILLARS.length, 2600);
  const reduced = usePrefersReducedMotion();
  const pick = (i) => { setPaused(true); setActive(i); };
  const coreOn = active === 4;
  return (
    <div className="relative grid items-center gap-6 sm:grid-cols-[1fr_200px]" onMouseLeave={() => setPaused(false)}>
      <div className="relative">
        <div className="halo left-1/4 top-1/3 h-56 w-56 bg-blue-500/25" aria-hidden="true" />
        <svg viewBox="0 0 470 470" className="relative w-full" role="img" aria-label="zPilot canopy carrying your workspace, operated by V Pilot">
          <defs>
            <linearGradient id="hcFace" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3B82F6" stopOpacity="0.95" /><stop offset="1" stopColor="#1D4ED8" stopOpacity="0.55" /></linearGradient>
            <radialGradient id="hcFlame" cx="50%" cy="78%" r="65%"><stop offset="0" stopColor="#FFFFFF" /><stop offset="0.45" stopColor="#9BE7F5" /><stop offset="1" stopColor="#0EA5E9" /></radialGradient>
            <radialGradient id="hcGlow" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#38BDF8" stopOpacity="0.6" /><stop offset="1" stopColor="#38BDF8" stopOpacity="0" /></radialGradient>
            <filter id="hcBlur"><feGaussianBlur stdDeviation="6" /></filter>
          </defs>
          <g className={reduced ? '' : 'canopy'}>
            {FACES.map((f, i) => (
              <polygon key={i} points={P(...f)} className="canopy-face" fill="url(#hcFace)" fillOpacity={active === i ? (i === 3 ? 0.35 : 0.85) : 0}
                stroke="#60A5FA" strokeOpacity={active === i ? 0.9 : 0} strokeWidth="1.5" onMouseEnter={() => pick(i)} style={{ cursor: 'pointer' }} />
            ))}
            {[[A, L], [A, BL], [A, BR], [A, R], [L, BL], [BL, BR], [BR, R], [L, R]].map(([a, b], i) => (
              <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} className="canopy-edge" stroke={i === 7 ? '#475569' : '#94A3B8'} strokeOpacity={i === 7 ? 0.45 : 0.75} strokeWidth="1.4" style={{ '--d': `${i * 110}ms` }} />
            ))}
            {ROPES.map((r, i) => { const on = r.faces.includes(active) || coreOn; return (
              <line key={i} x1={r.from[0]} y1={r.from[1]} x2={r.to[0]} y2={r.to[1]} className={`rope ${on ? 'on' : ''}`} stroke={on ? '#3B82F6' : '#64748B'} strokeOpacity={on ? 1 : 0.55} strokeWidth={on ? 2.6 : 1.4} strokeLinecap="round" />); })}
            <circle cx={C[0]} cy={C[1] - 22} r="70" fill="url(#hcGlow)" />
            <ellipse cx={C[0]} cy={C[1] - 6} rx="78" ry="20" fill="none" stroke="#38BDF8" strokeOpacity="0.25" strokeWidth="1.5" />
            <ellipse cx={C[0]} cy={C[1] - 6} rx="56" ry="14" fill="none" stroke="#38BDF8" strokeWidth="2.5" className="core-ring" />
            <ellipse cx={C[0]} cy={C[1] - 6} rx="56" ry="14" fill="none" stroke={coreOn ? '#D9BE8C' : '#38BDF8'} strokeWidth="2" className="core-ring r2" />
            <ellipse cx={C[0]} cy={C[1] - 6} rx="40" ry="9" fill="#0B2340" stroke="#38BDF8" strokeWidth="2" />
            <path d={`M${C[0]} ${C[1] - 64} C${C[0] - 17} ${C[1] - 40} ${C[0] - 17} ${C[1] - 18} ${C[0]} ${C[1] - 6} C${C[0] + 17} ${C[1] - 18} ${C[0] + 17} ${C[1] - 40} ${C[0]} ${C[1] - 64}Z`} fill="url(#hcFlame)" filter="url(#hcBlur)" opacity="0.6" />
            <path d={`M${C[0]} ${C[1] - 58} C${C[0] - 13} ${C[1] - 38} ${C[0] - 13} ${C[1] - 18} ${C[0]} ${C[1] - 8} C${C[0] + 13} ${C[1] - 18} ${C[0] + 13} ${C[1] - 38} ${C[0]} ${C[1] - 58}Z`} fill="url(#hcFlame)" className="flame" />
            <rect x={PL[0]} y={PL[1] - 2} width={PR[0] - PL[0]} height="10" rx="5" fill="#0B2340" stroke={coreOn ? '#D9BE8C' : '#60A5FA'} strokeWidth="2" />
            <path d={`M${PL[0] + 6} ${PL[1] + 8} L${PL[0] + 14} ${PL[1] + 58} L${PR[0] - 14} ${PR[1] + 58} L${PR[0] - 6} ${PR[1] + 8} Z`} fill="#0B2340" stroke={coreOn ? '#D9BE8C' : '#60A5FA'} strokeWidth="2" onMouseEnter={() => pick(4)} style={{ cursor: 'pointer' }} />
            <path d={`M${PL[0] + 9} ${PL[1] + 26} H${PR[0] - 9} M${PL[0] + 11} ${PL[1] + 42} H${PR[0] - 11} M${C[0] - 13} ${PL[1] + 8} L${C[0] - 10} ${PL[1] + 58} M${C[0] + 13} ${PL[1] + 8} L${C[0] + 10} ${PL[1] + 58}`} stroke="#60A5FA" strokeOpacity="0.45" strokeWidth="1" />
            {[PL, PR].map((p) => <circle key={p[0]} cx={p[0]} cy={p[1] + 3} r="3.5" fill="#60A5FA" />)}
          </g>
        </svg>
        <div className="mx-auto -mt-2 w-max rounded-xl border border-white/15 bg-navy-900/80 px-6 py-3 text-center backdrop-blur">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-white">Securely piloted by V Pilot</p>
          <p className="mt-0.5 text-xs font-semibold text-sky-300">Workspace · IT support · CyberOps · Compliance</p>
        </div>
      </div>
      <div className="flex flex-col gap-3" aria-live="polite">
        {HERO_PILLARS.map((p, i) => (
          <button key={p.key} type="button" onMouseEnter={() => pick(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}
            className={`pillar rounded-xl border px-4 py-3.5 text-left text-[11px] font-bold uppercase tracking-[0.14em] ${active === i ? 'on border-blue-400 bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-[0_10px_30px_-10px_rgba(59,130,246,0.8)]' : 'border-white/15 bg-navy-950/60 text-slate-300 hover:border-white/40'}`}>
            {p.label}
          </button>
        ))}
        <p className="mt-1 min-h-[52px] text-xs leading-relaxed text-slate-400">{HERO_PILLARS[active].body}</p>
      </div>
    </div>
  );
}
