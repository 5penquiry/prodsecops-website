import { Emblem } from './Logo';
import { useCycle, usePrefersReducedMotion } from '../lib/motion';
import { ONBOARDING, SCATTERED, DEVSECOPS_STEPS, DEVSECOPS_PHASES, PACKAGE } from '../data/content';

const ICONS = {
  identity: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0',
  devices: 'M3 5h14v10H3zM1 19h18M20 8h3v11h-3z',
  cloud: 'M7 18h10a4 4 0 0 0 .7-7.94A6 6 0 0 0 6.1 9.5 4.3 4.3 0 0 0 7 18Z',
  apps: 'M8 9l-4 3 4 3M16 9l4 3-4 3M14 5l-4 14',
  desk: 'M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H4zM17 14h3v5h-3zM20 19a3 3 0 0 1-3 3h-4',
  team: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 1a2.5 2.5 0 1 0 0-5M3 20a6 6 0 0 1 12 0M15 20a5 5 0 0 1 6-4.9',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
  waf: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8 11h8M8 14h8M12 8v9',
  check: 'M5 12l4 4 10-10',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  layers: 'M12 3l9 5-9 5-9-5 9-5Zm-9 9l9 5 9-5M3 16l9 5 9-5',
  doc: 'M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6',
  lock: 'M6 11h12v10H6zM8 11V8a4 4 0 0 1 8 0v3',
  mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
};
export function Icon({ name, className = 'h-6 w-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICONS[name] || ICONS.shield} />
    </svg>
  );
}

/* ======================= Consolidation (large stage) =======================
   Ten scattered tools (the problem) converge and fade; one zPilot core rises;
   the four parts of the package orbit into place around it (the answer). */
const SCATTER_POS = [[-34, -36, -8], [30, -38, 7], [-40, -6, 5], [38, -10, -6], [-32, 26, 9], [30, 28, -10], [-4, -44, 4], [4, 44, -5], [-18, 40, 6], [22, -24, -4]];
const ORBIT_POS = [[0, -37], [38, 0], [0, 37], [-38, 0]];
export function Consolidation() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[620px] [container-type:inline-size]" role="img" aria-label="Scattered tools and part-time IT converge into one zPilot Cloud package operated by V Pilot">
      <svg viewBox="0 0 600 600" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs><radialGradient id="cnsGlow" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#B08A4E" stopOpacity="0.18" /><stop offset="1" stopColor="#B08A4E" stopOpacity="0" /></radialGradient></defs>
        <circle cx="300" cy="300" r="290" fill="url(#cnsGlow)" />
        <circle cx="300" cy="300" r="270" fill="none" stroke="#102F51" strokeOpacity="0.08" strokeDasharray="3 10" />
        <g className="orbit-ring" style={{ transformOrigin: '300px 300px' }}>
          <circle cx="300" cy="300" r="218" fill="none" stroke="#B08A4E" strokeOpacity="0.35" strokeDasharray="2 8" />
          <circle cx="300" cy="82" r="5" fill="#B08A4E" />
          <circle cx="518" cy="300" r="4" fill="#5AA83C" />
        </g>
        <circle cx="300" cy="300" r="150" fill="none" stroke="#102F51" strokeOpacity="0.1" />
      </svg>
      {SCATTERED.map((t, i) => (
        <span key={t} className="scatter-chip whitespace-nowrap rounded-full border border-navy/15 bg-white px-4 py-2 text-sm font-semibold text-mist shadow-md"
          style={{ '--x': `${SCATTER_POS[i][0]}cqw`, '--y': `${SCATTER_POS[i][1]}cqw`, '--r': `${SCATTER_POS[i][2]}deg`, '--d': `${i * 60}ms` }}>{t}</span>
      ))}
      <div className="consolidated-core absolute inset-0 flex items-center justify-center">
        <div className="relative flex flex-col items-center">
          <span className="core-pulse absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-zgreen/40" aria-hidden="true" />
          <div className="relative rounded-[36px] bg-gradient-to-br from-navy to-navy-950 p-6 shadow-glow ring-1 ring-gold/30">
            <Emblem reversed float className="h-28 w-28 sm:h-44 sm:w-44" />
          </div>
          <p className="mt-5 text-center text-sm font-extrabold uppercase tracking-[0.22em] text-navy">zPilot Cloud</p>
          <p className="text-center text-xs font-semibold text-gold">One package · one V Pilot team</p>
        </div>
      </div>
      {PACKAGE.map((p, i) => (
        <div key={p.key} className="orbit-chip absolute hidden items-center gap-2 rounded-2xl border border-navy/10 bg-white px-3.5 py-2 shadow-lift sm:flex"
          style={{ left: `${50 + ORBIT_POS[i][0]}%`, top: `${50 + ORBIT_POS[i][1]}%`, '--i': i }}>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-navy text-gold"><Icon name={p.icon} className="h-4 w-4" /></span>
          <span className="whitespace-nowrap text-[13px] font-bold text-navy">{p.title}</span>
        </div>
      ))}
      <ul className="absolute inset-x-0 -bottom-28 grid grid-cols-2 gap-2 sm:hidden">
        {PACKAGE.map((p) => <li key={p.key} className="flex items-center gap-2 rounded-xl border border-navy/10 bg-white px-3 py-2 text-xs font-bold text-navy shadow-sm"><Icon name={p.icon} className="h-4 w-4 text-gold" />{p.title}</li>)}
      </ul>
    </div>
  );
}

/* ======================= Stage flow (onboarding) ======================= */
export function StageFlow({ steps = ONBOARDING }) {
  const [active, setActive, setPaused] = useCycle(steps.length, 2600);
  const pct = (active / (steps.length - 1)) * 100;
  return (
    <div onMouseLeave={() => setPaused(false)}>
      <div className="relative mx-auto max-w-4xl px-6">
        <div className="stage-track" style={{ '--p': `${pct}%` }}><span /></div>
        <ol className="absolute inset-x-0 -top-[18px] flex justify-between">
          {steps.map((s, i) => (
            <li key={s.n}><button type="button" aria-label={s.title} onMouseEnter={() => { setPaused(true); setActive(i); }} onClick={() => setActive(i)}
              className={`stage-dot flex h-10 w-10 items-center justify-center rounded-full border-2 text-xs font-bold ${i <= active ? 'border-gold bg-gold text-white' : 'border-white/25 bg-navy-950 text-slate-300'} ${i === active ? 'on' : ''}`}>{s.n}</button></li>
          ))}
        </ol>
      </div>
      <div className="mt-12 grid gap-4 md:grid-cols-4">
        {steps.map((s, i) => (
          <button key={s.n} type="button" onMouseEnter={() => { setPaused(true); setActive(i); }} onClick={() => setActive(i)}
            className={`rounded-2xl p-5 text-left transition duration-500 ${i === active ? 'bg-white text-navy shadow-glow' : 'bg-white/5 text-white ring-1 ring-white/10 hover:bg-white/10'}`}>
            <p className="text-xs font-bold text-gold">Stage {s.n}</p>
            <p className="mt-1 text-lg font-bold">{s.title}</p>
            <p className={`mt-2 text-sm leading-relaxed ${i === active ? 'text-mist' : 'text-slate-400'}`}>{s.body}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ======================= DevSecOps infinity =======================
   A smooth lemniscate of Bernoulli, stretched vertically for rounder lobes.
   Eight gradient segments: 01-04 around the BUILD lobe, 05-08 around the RUN lobe.
   Segment ends are cut perpendicular to the curve with narrow dividers; a light pulse
   travels the loop; the active segment glows gold; SEC breathes at the crossing. */
const VW = 760; const VH = 400; const CX = VW / 2; const CY = VH / 2; const AX = 338; const KY = 1.32;
const pt = (t) => { const d = 1 + Math.sin(t) ** 2; return [CX + (AX * Math.cos(t)) / d, CY + (KY * AX * Math.sin(t) * Math.cos(t)) / d]; };
const pathOf = (t0, t1, n = 40) => 'M' + Array.from({ length: n + 1 }, (_, i) => pt(t0 + ((t1 - t0) * i) / n)).map((p) => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join(' L');
const LOOP = pathOf(Math.PI / 2, Math.PI / 2 + 2 * Math.PI, 320);
const SEGS = [
  ...[0, 1, 2, 3].map((k) => [Math.PI / 2 + (k * Math.PI) / 4, Math.PI / 2 + ((k + 1) * Math.PI) / 4]),
  ...[0, 1, 2, 3].map((k) => [-Math.PI / 2 + (k * Math.PI) / 4, -Math.PI / 2 + ((k + 1) * Math.PI) / 4]),
];
const COLORS = [
  ['#1E3A8A', '#2563EB'], ['#1D4ED8', '#3B82F6'], ['#2563EB', '#0EA5E9'], ['#0284C7', '#06B6D4'],
  ['#0D9488', '#10B981'], ['#059669', '#22C55E'], ['#16A34A', '#4ADE80'], ['#15803D', '#16A34A'],
];
const BAND = 62; const GAP = 0.045; const HUB_GAP = 0.2;
const SEG_DATA = SEGS.map(([t0, t1], i) => {
  const a = t0 + (i === 0 || i === 4 ? HUB_GAP : GAP);
  const b = t1 - (i === 3 || i === 7 ? HUB_GAP : GAP);
  const mid = (a + b) / 2;
  const m = pt(mid); const m2 = pt(mid + 0.01);
  const leftward = m2[0] < m[0];
  return { a, b, d: pathOf(a, b), textD: leftward ? pathOf(b, a) : pathOf(a, b), p0: pt(a), p1: pt(b), colors: COLORS[i] };
});

export function DevSecOpsInfinity() {
  const [active, setActive, setPaused] = useCycle(8, 1900);
  const reduced = usePrefersReducedMotion();
  const step = DEVSECOPS_STEPS[active];
  const phase = Math.floor(active / 2);
  const pick = (i) => { setPaused(true); setActive(i); };
  return (
    <div onMouseLeave={() => setPaused(false)}>
      <div className="mx-auto mb-8 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4">
        {DEVSECOPS_PHASES.map((p, i) => (
          <div key={p.label} className={`phase-chip flex items-center justify-between rounded-xl border px-4 py-3 ${phase === i ? 'border-gold bg-gold/15 text-white shadow-[0_0_24px_-6px_rgba(217,190,140,0.6)]' : 'border-white/10 bg-white/[0.03] text-slate-400'}`}>
            <span className="text-xs font-bold uppercase tracking-[0.18em]">{p.label}</span>
            <span className="text-[11px] font-semibold">{p.n}</span>
          </div>
        ))}
      </div>

      <svg viewBox={`0 0 ${VW} ${VH}`} className="mx-auto w-full max-w-5xl" role="img" aria-label="DevSecOps loop: plan, code, build, test, release, deploy, operate and monitor around a security centre aligned with ISO/IEC 27034">
        <defs>
          {SEG_DATA.map((s, i) => (
            <linearGradient key={i} id={`segGrad${i}`} gradientUnits="userSpaceOnUse" x1={s.p0[0]} y1={s.p0[1]} x2={s.p1[0]} y2={s.p1[1]}>
              <stop offset="0" stopColor={s.colors[0]} /><stop offset="1" stopColor={s.colors[1]} />
            </linearGradient>
          ))}
          <linearGradient id="goldSeg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#E3C996" /><stop offset="1" stopColor="#B08A4E" /></linearGradient>
          <radialGradient id="hubGrad" cx="50%" cy="40%" r="60%"><stop offset="0" stopColor="#1C3B63" /><stop offset="1" stopColor="#071628" /></radialGradient>
          <filter id="segGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10" /></filter>
          <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#000" floodOpacity="0.45" /></filter>
        </defs>

        {/* track: outer rim, dark bed, inner rim */}
        <path d={LOOP} fill="none" stroke="#1E3A5F" strokeOpacity="0.55" strokeWidth={BAND + 18} strokeLinejoin="round" filter="url(#softShadow)" />
        <path d={LOOP} fill="none" stroke="#08162A" strokeWidth={BAND + 12} strokeLinejoin="round" />

        {/* lobe watermarks */}
        <text x={CX - 212} y={CY + 22} textAnchor="middle" fontSize="62" fontWeight="900" letterSpacing="4" fill="none" stroke="#3B82F6" strokeOpacity="0.35" strokeWidth="1.4">BUILD</text>
        <text x={CX + 212} y={CY + 22} textAnchor="middle" fontSize="62" fontWeight="900" letterSpacing="4" fill="none" stroke="#22C55E" strokeOpacity="0.35" strokeWidth="1.4">RUN</text>

        {/* segments */}
        {SEG_DATA.map((s, i) => {
          const on = active === i;
          return (
            <g key={i} onMouseEnter={() => pick(i)} onClick={() => setActive(i)} onFocus={() => setActive(i)} tabIndex={0} role="button" aria-label={`${DEVSECOPS_STEPS[i].n} ${DEVSECOPS_STEPS[i].t}`} style={{ outline: 'none' }}>
              <path d={s.d} fill="none" stroke="#D9BE8C" strokeWidth={BAND + 6} className={`inf-glow ${on ? 'on' : ''}`} filter="url(#segGlow)" />
              <path d={s.d} fill="none" stroke={on ? 'url(#goldSeg)' : `url(#segGrad${i})`} strokeWidth={BAND} className={`inf-seg ${on ? 'on' : ''}`} />
              <path d={s.d} fill="none" stroke="#FFFFFF" strokeOpacity={on ? 0.22 : 0.1} strokeWidth={BAND * 0.38} />
              <path id={`segt${i}`} d={s.textD} fill="none" stroke="none" />
              <text className="inf-label" fontSize="12.5" fontWeight="800" letterSpacing="1.6" dy="4.5" fill={on ? '#0B2340' : '#FFFFFF'}>
                <textPath href={`#segt${i}`} startOffset="50%" textAnchor="middle">{DEVSECOPS_STEPS[i].n}  ·  {DEVSECOPS_STEPS[i].t.toUpperCase()}</textPath>
              </text>
            </g>
          );
        })}

        {/* travelling light pulse */}
        <path id="loopPath" d={LOOP} fill="none" stroke="none" />
        {!reduced && (
          <g>
            <circle r="5" fill="#FFFFFF" opacity="0.9"><animateMotion dur="9s" repeatCount="indefinite"><mpath href="#loopPath" /></animateMotion></circle>
            <circle r="12" fill="#FFFFFF" opacity="0.18"><animateMotion dur="9s" repeatCount="indefinite"><mpath href="#loopPath" /></animateMotion></circle>
          </g>
        )}

        {/* SEC hub */}
        <circle cx={CX} cy={CY} r="58" fill="none" stroke="#D9BE8C" strokeOpacity="0.6" strokeWidth="1.5" className="sec-pulse" />
        <g className="sec-core">
          <circle cx={CX} cy={CY} r="50" fill="url(#hubGrad)" stroke="#D9BE8C" strokeWidth="3" />
          <circle cx={CX} cy={CY} r="43" fill="none" stroke="#D9BE8C" strokeOpacity="0.35" strokeWidth="1" />
          <path d={`M${CX} ${CY - 31} l9 4 v7 c0 6 -4 9 -9 10 c-5 -1 -9 -4 -9 -10 v-7 z`} fill="none" stroke="#D9BE8C" strokeWidth="1.6" />
          <text x={CX} y={CY + 12} textAnchor="middle" fontSize="19" fontWeight="900" fill="#FFFFFF" letterSpacing="3">SEC</text>
          <text x={CX} y={CY + 27} textAnchor="middle" fontSize="7" fontWeight="700" fill="#D9BE8C" letterSpacing="0.6">ISO/IEC 27034</text>
        </g>
      </svg>

      <div className="mx-auto mt-8 grid max-w-4xl items-center gap-4 rounded-2xl bg-white/[0.04] p-6 ring-1 ring-white/10 backdrop-blur md:grid-cols-[auto_1fr_auto]" aria-live="polite">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-gold-300 to-gold text-sm font-extrabold text-navy-950">{step.n}</span>
        <div><p className="text-lg font-bold text-white">{step.t}</p><p className="text-sm text-slate-300">{step.d}</p></div>
        <span className={`chip ${active < 4 ? 'bg-blue-500/20 text-blue-200' : 'bg-emerald-500/20 text-emerald-200'}`}>{active < 4 ? 'Build securely' : 'Run protected'}</span>
      </div>
    </div>
  );
}

/* ======================= Pipeline gates ======================= */
export function PipelineGates() {
  const gates = ['Plan', 'Code', 'Dependencies', 'Secrets', 'Container', 'IaC', 'Release'];
  return (
    <div className="relative">
      <svg className="absolute left-0 right-0 top-1/2 hidden h-2 w-full -translate-y-1/2 md:block" preserveAspectRatio="none" viewBox="0 0 100 2" aria-hidden="true"><line x1="0" y1="1" x2="100" y2="1" stroke="#B08A4E" strokeWidth="0.4" className="gate-flow" /></svg>
      <ol className="relative grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-8">
        {gates.map((g, i) => (
          <li key={g} className="gate flex flex-col items-center rounded-xl border border-navy/15 bg-white px-2 py-3 text-center shadow-sm" style={{ '--d': `${i * 120}ms` }}>
            <span className="text-[10px] font-semibold uppercase tracking-widest text-mist">Gate {i + 1}</span><span className="mt-1 text-sm font-semibold text-navy">{g}</span>
          </li>
        ))}
        <li className="gate flex flex-col items-center justify-center rounded-xl bg-zgreen px-2 py-3 text-center text-white shadow-sm" style={{ '--d': '840ms' }}><Icon name="check" className="h-5 w-5" /><span className="mt-1 text-sm font-semibold">Trusted release</span></li>
      </ol>
    </div>
  );
}
