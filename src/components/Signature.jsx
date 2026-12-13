/* zPilot Cloud signature motion components (v6.0).
   Each visual explains one layer of the narrative:
   HeroCanopy · ProblemStage · OperatingOrbit · SixSteps · LeadershipView · GovernancePath · PilotJourney */
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from './Reveal';
import { Emblem } from './Logo';
import Icon from './Icon';
import { useCycle, usePrefersReducedMotion, useInView } from '../lib/motion';
import { HERO_PILLARS, SCATTERED, OPERATING, STEPS, DASH_TILES, MODELS, PILOT_STAGES } from '../data/content';

/* ======================= Hero canopy (original prodsecops.com geometry) ======================= */
const A = [235, 22]; const L = [36, 158]; const R = [434, 160]; const BL = [142, 254]; const BR = [326, 254];
const PL = [197, 392]; const PR = [273, 392]; const C = [235, 392];
const P = (...pts) => pts.map((p) => p.join(',')).join(' ');
const FACES = [[A, L, BL], [A, BL, BR], [A, BR, R], [A, L, R]];
const ROPES = [{ from: L, to: PL, faces: [0, 3] }, { from: BL, to: PL, faces: [0, 1] }, { from: BR, to: PR, faces: [1, 2] }, { from: R, to: PR, faces: [2, 3] }];

export function HeroCanopy() {
  const [active, setActive, setPaused] = useCycle(HERO_PILLARS.length, 2600);
  const reduced = usePrefersReducedMotion();
  const pick = (i) => { setPaused(true); setActive(i); };
  const coreOn = active === 4;
  return (
    <div className="relative grid items-center gap-6 sm:grid-cols-[1fr_210px]" onMouseLeave={() => setPaused(false)}>
      <div className="relative">
        <div className="halo left-1/4 top-1/3 h-56 w-56 bg-blue-500/25" aria-hidden="true" />
        <svg viewBox="0 0 470 470" className="relative w-full" role="img" aria-label="Five V Pilot operating responsibilities supporting the managed secure workspace">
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
          <p className="mt-0.5 text-xs font-semibold text-sky-300">Your workspace · one operating partner</p>
        </div>
      </div>
      <div className="flex flex-col gap-3" aria-live="polite">
        {HERO_PILLARS.map((p, i) => (
          <button key={p.key} type="button" onMouseEnter={() => pick(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}
            className={`pillar rounded-xl border px-4 py-3.5 text-left text-[11px] font-bold uppercase tracking-[0.12em] ${active === i ? (i === 4 ? 'on border-gold bg-gradient-to-r from-gold-600 to-gold text-white shadow-glow' : 'on border-blue-400 bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-[0_10px_30px_-10px_rgba(59,130,246,0.8)]') : 'border-white/15 bg-navy-950/60 text-slate-300 hover:border-white/40'}`}>
            {p.label}
          </button>
        ))}
        <p className="mt-1 min-h-[56px] text-xs leading-relaxed text-slate-400">{HERO_PILLARS[active].body}</p>
      </div>
    </div>
  );
}

/* ======================= Problem stage: scattered tools converge into one workspace ======================= */
const SCATTER_POS = [[-34, -36, -8], [30, -38, 7], [-40, -6, 5], [38, -10, -6], [-32, 26, 9], [30, 28, -10], [-4, -44, 4], [4, 44, -5], [-18, 40, 6], [22, -24, -4]];
export function ProblemStage() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[560px] [container-type:inline-size]" role="img" aria-label="Scattered tools and improvised support converge into one managed secure workspace operated by V Pilot">
      <svg viewBox="0 0 600 600" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs><radialGradient id="psGlow" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#B08A4E" stopOpacity="0.18" /><stop offset="1" stopColor="#B08A4E" stopOpacity="0" /></radialGradient></defs>
        <circle cx="300" cy="300" r="290" fill="url(#psGlow)" />
        <circle cx="300" cy="300" r="270" fill="none" stroke="#102F51" strokeOpacity="0.08" strokeDasharray="3 10" />
        <circle cx="300" cy="300" r="190" fill="none" stroke="#B08A4E" strokeOpacity="0.25" strokeDasharray="2 8" />
      </svg>
      {SCATTERED.map((t, i) => (
        <span key={t} className="scatter-chip whitespace-nowrap rounded-full border border-navy/15 bg-white px-4 py-2 text-sm font-semibold text-mist shadow-md"
          style={{ '--x': `${SCATTER_POS[i][0]}cqw`, '--y': `${SCATTER_POS[i][1]}cqw`, '--r': `${SCATTER_POS[i][2]}deg`, '--d': `${i * 60}ms` }}>{t}</span>
      ))}
      <div className="consolidated-core absolute inset-0 flex items-center justify-center">
        <div className="relative flex flex-col items-center">
          <span className="core-pulse absolute left-1/2 top-1/2 h-32 w-32 sm:h-48 sm:w-48 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-zgreen/40" aria-hidden="true" />
          <div className="relative rounded-[36px] bg-gradient-to-br from-navy to-navy-950 p-6 shadow-glow ring-1 ring-gold/30">
            <Emblem reversed float className="h-28 w-28 sm:h-40 sm:w-40" />
          </div>
          <p className="mt-5 text-center text-sm font-extrabold uppercase tracking-[0.22em] text-navy">One managed secure workspace</p>
          <p className="text-center text-xs font-semibold text-gold-600">Operated by one V Pilot team</p>
        </div>
      </div>
    </div>
  );
}

/* ======================= Operating orbit: four responsibilities, one accountable team ======================= */
// Five evenly distributed points around the V Pilot-operated core.
const ORBIT_POS = Array.from({ length: 5 }, (_, i) => {
  const a = (-90 + i * 72) * Math.PI / 180;
  return [50 + 41 * Math.cos(a), 50 + 41 * Math.sin(a)];
});
export function OperatingOrbit() {
  const [active, setActive, setPaused] = useCycle(OPERATING.length, 3000);
  const reduced = usePrefersReducedMotion();
  const o = OPERATING[active];
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]" onMouseLeave={() => setPaused(false)}>
      <div className="relative mx-auto aspect-square w-full max-w-[520px]">
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <g className={reduced ? '' : 'orbit-ring'} style={{ transformOrigin: '50px 50px' }}>
            <circle cx="50" cy="50" r="41" fill="none" stroke="#B08A4E" strokeOpacity="0.35" strokeWidth="0.3" strokeDasharray="0.6 1.6" />
            <circle cx="50" cy="9" r="0.9" fill="#B08A4E" /><circle cx="91" cy="50" r="0.7" fill="#5AA83C" />
          </g>
          <circle cx="50" cy="50" r="27" fill="none" stroke="#102F51" strokeOpacity="0.1" strokeWidth="0.3" />
          {ORBIT_POS.map(([x, y], i) => (
            <line key={i} x1="50" y1="50" x2={x} y2={y} className={`orbit-spoke ${active === i ? 'on' : ''}`} stroke="#102F51" strokeOpacity={active === i ? 1 : 0.18} strokeWidth="0.35" vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
          <div className="rounded-[28px] bg-gradient-to-br from-navy to-navy-950 p-5 shadow-glow ring-1 ring-gold/30"><Emblem reversed className="h-20 w-20 sm:h-24 sm:w-24" /></div>
          <p className="mt-3 text-[11px] font-extrabold uppercase tracking-[0.2em] text-navy">One accountable team</p>
        </div>
        {OPERATING.map((it, i) => (
          <button key={it.key} type="button" onMouseEnter={() => { setPaused(true); setActive(i); }} onFocus={() => setActive(i)} onClick={() => setActive(i)}
            className={`orbit-node absolute flex items-center gap-2 rounded-2xl border bg-white p-2 sm:px-3.5 sm:py-2.5 shadow-soft ${active === i ? 'on' : 'border-navy/10'}`}
            style={{ left: `${ORBIT_POS[i][0]}%`, top: `${ORBIT_POS[i][1]}%`, transform: 'translate(-50%, -50%)' }}>
            <span className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${active === i ? 'bg-gold text-white' : 'bg-navy text-gold-300'}`}><Icon name={it.icon} className="h-4 w-4" /></span>
            <span className="hidden whitespace-nowrap text-sm font-bold text-navy sm:inline">{it.title}</span>
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <div key={o.key} className="card journey-panel !p-8">
          <span className="icon-tile"><Icon name={o.icon} className="h-5 w-5" /></span>
          <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-gold-600">Responsibility {active + 1} of {OPERATING.length}</p>
          <h3 className="mt-1 text-2xl font-bold text-navy">{o.title}</h3>
          <p className="mt-3 text-lg leading-relaxed text-mist">{o.body}</p>
        </div>
        <div className="mt-4 grid grid-cols-5 gap-2">
          {OPERATING.map((it, i) => <button key={it.key} type="button" onClick={() => { setPaused(true); setActive(i); }} aria-label={it.title} className={`h-1.5 rounded-full transition ${active === i ? 'bg-gold' : 'bg-navy/10 hover:bg-navy/25'}`} />)}
        </div>
      </div>
    </div>
  );
}

/* ======================= Six steps: rings close around a native device ======================= */
const RADII = [72, 96, 120, 144, 168, 192];
const RING_COLORS = ['#1C4A7A', '#2A5F96', '#00798B', '#0D9488', '#44862C', '#B08A4E'];
export function SixSteps({ dark = true }) {
  const [active, setActive, setPaused] = useCycle(STEPS.length, 2400);
  const pick = (i) => { setPaused(true); setActive(i); };
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr]" onMouseLeave={() => setPaused(false)}>
      <Reveal variant="reveal-scale" className="relative mx-auto w-full max-w-[460px]">
        <svg viewBox="0 0 440 440" className="w-full" role="img" aria-label="Six operating steps closing around a managed native device">
          <defs>
            <radialGradient id="ssGlow" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#38BDF8" stopOpacity="0.35" /><stop offset="1" stopColor="#38BDF8" stopOpacity="0" /></radialGradient>
            <linearGradient id="ssScreen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1C4A7A" /><stop offset="1" stopColor="#071628" /></linearGradient>
          </defs>
          <circle cx="220" cy="220" r="64" fill="url(#ssGlow)" className="device-glow" />
          {RADII.map((r, i) => {
            const c = 2 * Math.PI * r; const on = active === i;
            const a = ((30 + i * 11) * Math.PI) / 180 - Math.PI / 2;
            const tx = 220 + r * Math.cos(a); const ty = 220 + r * Math.sin(a);
            return (
              <g key={r} onMouseEnter={() => pick(i)} style={{ cursor: 'pointer' }}>
                <circle cx="220" cy="220" r={r} fill="none" stroke={dark ? 'rgba(255,255,255,0.06)' : 'rgba(16,47,81,0.06)'} strokeWidth="4" />
                <circle cx="220" cy="220" r={r} className={`step-ring ${on ? 'on' : ''}`} stroke={on ? '#D9BE8C' : RING_COLORS[i]} strokeWidth="4" transform="rotate(-90 220 220)" style={{ '--c': c, '--i': i }} />
                <g className="step-badge" style={{ '--i': i }}>
                  <circle cx={tx} cy={ty} r="12" fill={on ? '#B08A4E' : '#5AA83C'} stroke={dark ? '#071628' : '#FFFFFF'} strokeWidth="3" />
                  <text x={tx} y={ty + 4} textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">{i + 1}</text>
                </g>
              </g>
            );
          })}
          <rect x="182" y="194" width="76" height="48" rx="6" fill="url(#ssScreen)" stroke="#60A5FA" strokeWidth="2" />
          <path d="M172 246 H268 L260 254 H180 Z" fill="#1C4A7A" stroke="#60A5FA" strokeWidth="1.5" />
          <path d="M220 204 l11 4.5 v8 c0 7 -4.5 11 -11 13 c-6.5 -2 -11 -6 -11 -13 v-8 z" fill="none" stroke="#D9BE8C" strokeWidth="2" />
          <polyline points="214.5,217 219,221.5 226.5,212.5" fill="none" stroke="#5AA83C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <p className={`mt-2 text-center text-xs font-bold uppercase tracking-[0.2em] ${dark ? 'text-slate-400' : 'text-mist'}`}>Managed native device · serverless core</p>
      </Reveal>
      <ol className="space-y-2.5">
        {STEPS.map((s, i) => { const on = active === i; return (
          <li key={s.key}>
            <button type="button" onMouseEnter={() => pick(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}
              className={`step-item ${on ? 'on' : ''} w-full rounded-2xl border px-5 py-4 text-left ${dark ? (on ? 'border-gold/60 bg-white/[0.08]' : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.06]') : (on ? 'border-gold/60 bg-white shadow-lift' : 'border-navy/10 bg-white hover:border-navy/25')}`}>
              <span className="flex items-start gap-4">
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${on ? 'bg-gold text-navy-950' : dark ? 'bg-white/10 text-white' : 'bg-navy text-white'}`}>{s.n}</span>
                <span>
                  <span className={`block text-base font-bold ${dark ? 'text-white' : 'text-navy'}`}>{s.title}</span>
                  <span className={`mt-1 block overflow-hidden text-sm leading-relaxed transition-all duration-500 ${on ? 'max-h-24 opacity-100' : 'max-h-0 opacity-0'} ${dark ? 'text-slate-300' : 'text-mist'}`}>{s.body}</span>
                </span>
              </span>
            </button>
          </li>); })}
      </ol>
    </div>
  );
}

/* ======================= Leadership view: an illustrative operations dashboard ======================= */
const DASH_BARS = [
  { label: 'Devices on agreed baseline', w: '86%' },
  { label: 'Patches applied this cycle', w: '92%' },
  { label: 'Requests resolved', w: '78%' },
];
export function LeadershipView() {
  const [ref, seen] = useInView(0.25);
  const [active, setActive, setPaused] = useCycle(DASH_TILES.length, 2200);
  const [month, setMonth] = useState('This month');
  useEffect(() => { setMonth(new Date().toLocaleString('en-GB', { month: 'long', year: 'numeric' })); }, []);
  return (
    <div ref={ref} className={`dash ${seen ? 'is-live' : ''}`} onMouseLeave={() => setPaused(false)} role="img" aria-label="Illustrative leadership view of the managed secure workspace">
      <div className="dash-scan" aria-hidden="true" />
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-6 py-4">
        <div className="flex items-center gap-3">
          <Emblem reversed className="h-8 w-8" />
          <div><p className="text-sm font-bold text-white">Leadership view</p><p className="text-[11px] text-slate-400">{month} · illustrative</p></div>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-[11px] font-semibold text-slate-300 ring-1 ring-white/10"><span className="live-dot" />Operated by V Pilot</span>
      </div>
      <div className="grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-3">
        {DASH_TILES.map((t, i) => (
          <button key={t.key} type="button" onMouseEnter={() => { setPaused(true); setActive(i); }} onClick={() => setActive(i)}
            className={`dash-tile rounded-xl border border-white/10 bg-white/[0.03] p-4 text-left ${active === i ? 'on' : ''}`} style={{ '--d': `${200 + i * 110}ms` }}>
            <span className="flex items-center justify-between">
              <span className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${t.key === 'decisions' ? 'bg-gold/20 text-gold-300' : t.key === 'exceptions' ? 'bg-amber-500/15 text-amber-300' : 'bg-white/5 text-sky-300'}`}><Icon name={t.icon} className="h-4 w-4" /></span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">{t.metric}</span>
            </span>
            <span className="mt-3 block text-sm font-bold text-white">{t.title}</span>
            <span className="mt-1 block text-xs leading-relaxed text-slate-400">{t.body}</span>
          </button>
        ))}
      </div>
      <div className="grid gap-4 border-t border-white/10 px-6 py-5 sm:grid-cols-3">
        {DASH_BARS.map((b, i) => (
          <div key={b.label}>
            <p className="text-[11px] font-semibold text-slate-400">{b.label}</p>
            <div className="dash-bar mt-2"><span style={{ '--w': b.w, '--d': `${700 + i * 200}ms` }} /></div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ======================= Governance path: Managed → Governed → Assured ======================= */
export function GovernancePath() {
  return (
    <div className="relative">
      <svg viewBox="0 0 100 2" preserveAspectRatio="none" className="absolute left-[16%] right-[16%] top-[52px] hidden h-1 md:block" aria-hidden="true"><line x1="0" y1="1" x2="100" y2="1" stroke="#B08A4E" strokeWidth="0.5" className="path-line" /></svg>
      <ol className="relative grid gap-6 md:grid-cols-3">
        {MODELS.map((m, i) => (
          <Reveal as="li" key={m.key} id={m.key} delay={i * 140} className="text-center">
            <span className={`path-node relative z-10 mx-auto flex h-[104px] w-[104px] flex-col items-center justify-center rounded-full border-4 border-paper shadow-lift ${m.featured ? 'bg-gradient-to-br from-gold-300 to-gold text-navy-950' : 'bg-gradient-to-br from-navy to-navy-950 text-white'}`}>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-80">Step {i + 1}</span>
              <span className="text-lg font-extrabold">{m.short}</span>
            </span>
            <div className="card card-hover mt-5 text-left">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-600">{m.name}</p>
              <h3 className="mt-2 text-lg font-bold text-navy">{m.line}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">{m.for}</p>
              <ul className="mt-4 flex flex-wrap gap-2">{m.highlights.slice(0, 4).map((h) => <li key={h} className="chip bg-navy/5 text-navy">{h}</li>)}</ul>
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}

/* ======================= Pilot journey: six stages, six deliverables ======================= */
export function PilotJourney({ dark = false, compact = false }) {
  const [active, setActive, setPaused] = useCycle(PILOT_STAGES.length, 3200);
  const s = PILOT_STAGES[active];
  const pct = (active / (PILOT_STAGES.length - 1)) * 100;
  const pick = (i) => { setPaused(true); setActive(i); };
  return (
    <div onMouseLeave={() => setPaused(false)}>
      <div className="relative mx-auto max-w-5xl px-5">
        <div className={`journey-rail ${dark ? 'dark' : ''}`} style={{ '--p': `${pct}%` }}><span /></div>
        <ol className="absolute inset-x-0 -top-[18px] flex justify-between">
          {PILOT_STAGES.map((st, i) => (
            <li key={st.key} className="flex flex-col items-center">
              <button type="button" aria-label={`${st.n} ${st.title}`} onMouseEnter={() => pick(i)} onClick={() => pick(i)}
                className={`journey-dot flex h-10 w-10 items-center justify-center rounded-full border-2 text-xs font-bold ${i <= active ? 'border-gold bg-gold text-white' : dark ? 'border-white/25 bg-navy-950 text-slate-300' : 'border-navy/20 bg-white text-navy'} ${i === active ? 'on' : ''}`}>{st.n}</button>
              <span className={`mt-2 hidden text-xs font-bold uppercase tracking-wider sm:block ${i === active ? 'text-gold-600' : dark ? 'text-slate-400' : 'text-mist'}`}>{st.title}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className={`mt-20 grid gap-6 ${compact ? '' : 'lg:grid-cols-[1.15fr_0.85fr]'}`}>
        <div key={s.key} className={`${dark ? 'glass' : 'card'} journey-panel !p-8`} aria-live="polite">
          <p className={`text-xs font-bold uppercase tracking-[0.18em] ${dark ? 'text-gold-300' : 'text-gold-600'}`}>Stage {s.n} · {s.title}</p>
          <h3 className={`mt-2 text-2xl font-bold ${dark ? 'text-white' : 'text-navy'}`}>{s.head}</h3>
          <p className={`mt-3 leading-relaxed ${dark ? 'text-slate-300' : 'text-mist'}`}>{s.body}</p>
          <div className={`mt-6 flex items-start gap-3 rounded-xl p-4 ${dark ? 'bg-white/5' : 'bg-cloud'}`}>
            <span className="stamp inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-zgreen text-white"><Icon name="doc" className="h-4 w-4" /></span>
            <span><span className={`block text-sm font-bold ${dark ? 'text-white' : 'text-navy'}`}>Deliverable: {s.deliverable}</span><span className={`mt-0.5 block text-sm ${dark ? 'text-slate-400' : 'text-mist'}`}>{s.detail}</span></span>
          </div>
        </div>
        {!compact && (
          <ol className="space-y-2" aria-label="Pilot deliverables">
            {PILOT_STAGES.map((st, i) => (
              <li key={st.key}>
                <button type="button" onClick={() => pick(i)} className={`deliverable flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left ${dark ? 'bg-white/[0.03]' : 'bg-white'} ${i < active ? 'issued border-zgreen/40' : i === active ? 'current' : `pending ${dark ? 'border-white/10' : 'border-navy/10'}`}`}>
                  <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold ${i < active ? 'bg-zgreen text-white' : i === active ? 'bg-gold text-white' : dark ? 'bg-white/10 text-slate-300' : 'bg-navy/10 text-navy'}`}>{i < active ? <Icon name="check" className="h-3.5 w-3.5" /> : st.n}</span>
                  <span className={`text-sm font-semibold ${dark ? 'text-white' : 'text-navy'}`}>{st.deliverable}</span>
                </button>
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}

/* ======================= Small link helper ======================= */
export function MoreLink({ to, children }) {
  return <Link to={to} className="btn-link">{children}<Icon name="arrow" className="h-4 w-4" /></Link>;
}
