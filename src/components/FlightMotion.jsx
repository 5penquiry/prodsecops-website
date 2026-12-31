/* NativePilot controlled-flight & privacy motion components (v1.1).
   ControlledFlight · PrivacyCommand · DpdpTimeline
   – ControlledFlight tells the brand story: an emergency parachute recovers after failure; a customised,
     piloted canopy travels safely without an airport. It contrasts the infrastructure route (firewall
     appliance, AD servers, VPN, VDI, specialists) with the piloted route (five steering lines, one console)
     and the cost, resource and security optimisation that follows.
   – PrivacyCommand shows one console pushing DPDP-ready safeguards to every endpoint, stage by stage.
   – DpdpTimeline places today on the DPDP commencement timeline.
   Decorative motion pauses on interaction and is removed under prefers-reduced-motion. */
import { useEffect, useState } from 'react';
import { Emblem } from './Logo';
import Icon from './Icon';
import { useCycle, usePrefersReducedMotion } from '../lib/motion';
import { FLIGHT_STORY, FLIGHT_ROUTES, FLIGHT_OPT, PRIVACY_ENDPOINTS, PRIVACY_STAGES, DPDP_TIMELINE } from '../data/content';
import './flight-motion.css';

/* ---------- geometry ---------- */
const GROUND = 300;
const ORIGIN = [44, 292];
const DEST = [716, 292];
const STATION_X = [150, 260, 370, 480, 590];
const HEAVY_D = `M${ORIGIN[0]} ${ORIGIN[1]} ${STATION_X.map((c) => `H${c - 30} V250 H${c + 30} V${ORIGIN[1]}`).join(' ')} H${DEST[0]}`;
const ARC = [[44, 292], [190, 36], [570, 36], [716, 292]];
const ARC_D = `M${ARC[0].join(' ')} C${ARC[1].join(' ')}, ${ARC[2].join(' ')}, ${ARC[3].join(' ')}`;
const bez = (t) => [0, 1].map((k) => ((1 - t) ** 3) * ARC[0][k] + 3 * ((1 - t) ** 2) * t * ARC[1][k] + 3 * (1 - t) * t * t * ARC[2][k] + (t ** 3) * ARC[3][k]);
const LINE_T = [0.14, 0.31, 0.5, 0.69, 0.86];

export function ControlledFlight() {
  const reduced = usePrefersReducedMotion();
  const [story, setStory, pauseStory] = useCycle(FLIGHT_STORY.length, 3600);
  const [modeIdx, setModeIdx, pauseMode] = useCycle(2, 7200);
  const mode = modeIdx === 0 ? 'heavy' : 'piloted';
  const r = FLIGHT_ROUTES[mode];
  const pickMode = (i) => { pauseMode(true); setModeIdx(i); };
  const [mx, my] = bez(0.5);
  return (
    <div onMouseLeave={() => { pauseMode(false); pauseStory(false); }}>
      {/* brand story: reserve → steerable → piloted */}
      <ol className="grid gap-3 md:grid-cols-3" aria-label="From emergency parachute to piloted canopy">
        {FLIGHT_STORY.map((s, i) => (
          <li key={s.key}>
            <button type="button" onClick={() => { pauseStory(true); setStory(i); }} onFocus={() => { pauseStory(true); setStory(i); }} aria-pressed={story === i}
              className={`story-card relative flex h-full w-full flex-col rounded-2xl border p-5 text-left ${story === i ? 'on border-gold/70 bg-white/[0.08]' : 'border-white/10 bg-white/[0.03] hover:border-white/30'}`}>
              <span className="flex items-center gap-3">
                <span className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-extrabold ${story === i ? 'bg-gold text-navy-950' : 'bg-white/10 text-slate-300'}`}>0{i + 1}</span>
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold-300">{s.label}</span>
              </span>
              <span className="mt-3 block text-lg font-bold text-white">{s.title}</span>
              <span className="mt-1.5 block text-sm leading-relaxed text-slate-300">{s.body}</span>
              {i < 2 && <span className="story-arrow absolute -right-3 top-1/2 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-navy-950 text-gold-300 ring-1 ring-gold/40 md:flex" aria-hidden="true"><Icon name="arrow" className="h-3.5 w-3.5" /></span>}
            </button>
          </li>
        ))}
      </ol>

      <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.45fr_1fr]">
        <div>
          <div role="tablist" aria-label="Choose a route" className="inline-grid grid-cols-2 gap-1 rounded-xl bg-white/[0.06] p-1 ring-1 ring-white/10">
            {['heavy', 'piloted'].map((k, i) => (
              <button key={k} id={`route-${k}`} role="tab" type="button" aria-selected={mode === k} aria-controls="route-panel" onClick={() => pickMode(i)}
                className={`route-tab rounded-lg px-4 py-2.5 text-left text-xs font-bold uppercase tracking-[0.14em] ${mode === k ? (k === 'piloted' ? 'bg-gradient-to-r from-gold-600 to-gold text-white shadow-glow' : 'bg-white/15 text-white') : 'text-slate-400 hover:text-white'}`}>
                {FLIGHT_ROUTES[k].label}
              </button>
            ))}
          </div>
          <div className="-mx-1 mt-5 overflow-x-auto pb-1"><svg viewBox="0 0 760 340" className="w-full min-w-[600px]" role="img" aria-label={mode === 'heavy' ? 'The infrastructure route: the business must pass through a firewall appliance, Active Directory servers, a VPN concentrator, a VDI farm and specialist administrators before reaching secure operations.' : 'The piloted route: a NativePilot canopy, steered by identity, device integrity, personal data, approval and evidence, flies directly to secure, audit-ready operations.'}>
            <defs>
              <linearGradient id="fmSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#38BDF8" stopOpacity="0.10" /><stop offset="1" stopColor="#38BDF8" stopOpacity="0" /></linearGradient>
              <radialGradient id="fmLand" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#5AA83C" stopOpacity="0.55" /><stop offset="1" stopColor="#5AA83C" stopOpacity="0" /></radialGradient>
            </defs>
            <rect x="0" y="0" width="760" height={GROUND} fill="url(#fmSky)" rx="16" />
            <line x1="20" y1={GROUND} x2="740" y2={GROUND} stroke="#94A3B8" strokeOpacity="0.35" strokeDasharray="2 6" />

            {/* infrastructure route */}
            <g className={`flight-layer ${mode === 'heavy' ? 'on' : ''}`}>
              <path d={HEAVY_D} fill="none" stroke="#F59E0B" strokeWidth="2.4" strokeLinejoin="round" className={`heavy-path ${mode === 'heavy' ? 'on' : ''}`} />
              {STATION_X.map((c, i) => { const [a, b, sub] = FLIGHT_ROUTES.heavy.stations[i]; return (
                <g key={c}>
                  <rect x={c - 50} y="214" width="100" height="56" rx="9" fill="#0B2340" stroke="#F59E0B" strokeOpacity="0.7" strokeWidth="1.6" />
                  <text x={c} y="236" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FDE68A">{a}</text>
                  <text x={c} y="252" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FDE68A">{b}</text>
                  <title>{`${a} ${b}: ${sub}`}</title>
                  <circle cx={c + 42} cy="214" r="9" fill="#B45309" /><text x={c + 42} y="218" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">{i + 1}</text>
                </g>); })}
              {mode === 'heavy' && !reduced && (
                <circle r="7" fill="#FCD34D" stroke="#071628" strokeWidth="2"><animateMotion dur="10s" repeatCount="indefinite" path={HEAVY_D} /></circle>
              )}
              {mode === 'heavy' && <text x="380" y="176" textAnchor="middle" fontSize="12" fontWeight="800" letterSpacing="2" fill="#FCD34D">5 LAYERS TO BUY, RUN, PATCH AND REFRESH</text>}
            </g>

            {/* piloted route */}
            <g className={`flight-layer ${mode === 'piloted' ? 'on' : ''}`}>
              <path d={ARC_D} fill="none" stroke="#D9BE8C" strokeWidth="2.6" strokeLinecap="round" className={`flight-arc ${mode === 'piloted' ? 'on' : ''}`} />
              {LINE_T.map((t, i) => { const [x, y] = bez(t); const label = FLIGHT_ROUTES.piloted.lines[i]; const w = label.length * 6.6 + 22; return (
                <g key={label} className="steer-chip" style={{ '--d': `${i * 140}ms` }}>
                  <line x1={x} y1={y} x2={x} y2={y + 30} stroke="#D9BE8C" strokeOpacity="0.5" strokeDasharray="2 3" />
                  <rect x={x - w / 2} y={y + 30} width={w} height="22" rx="11" fill="#0B2340" stroke="#D9BE8C" strokeOpacity="0.8" />
                  <text x={x} y={y + 45} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#F7F5F0">{label}</text>
                </g>); })}
              <g transform={mode === 'piloted' && !reduced ? undefined : `translate(${mx} ${my})`}>
                {mode === 'piloted' && !reduced && <animateMotion dur="9s" repeatCount="indefinite" path={ARC_D} keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.45 0 0.55 1" />}
                <Emblem reversed className="" x="-30" y="-58" width="60" height="60" />
              </g>
            </g>

            {/* origin and landing zone */}
            <circle cx={ORIGIN[0]} cy={ORIGIN[1]} r="8" fill="#60A5FA" stroke="#071628" strokeWidth="3" />
            <text x={ORIGIN[0] - 10} y="338" fontSize="11" fontWeight="700" fill="#CBD5E1">Your business today</text>
            <ellipse cx={DEST[0]} cy={DEST[1] + 4} rx="34" ry="12" fill="url(#fmLand)" className="land-pulse" />
            <circle cx={DEST[0]} cy={DEST[1]} r="9" fill="#5AA83C" stroke="#071628" strokeWidth="3" />
            <polyline points={`${DEST[0] - 4},${DEST[1]} ${DEST[0] - 1},${DEST[1] + 3} ${DEST[0] + 4},${DEST[1] - 3}`} fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
            <text x={DEST[0] + 14} y="338" textAnchor="end" fontSize="11" fontWeight="700" fill="#9BD283">Secure, audit-ready operations</text>
          </svg></div>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {[['heavy', '5', 'infrastructure layers to buy, run, patch and refresh', 'text-amber-300', 'border-amber-400/40'], ['piloted', '0', 'customer-managed servers for in-scope desktops', 'text-gold-300', 'border-gold/60']].map(([k, n, l, tc, bc], i) => (
              <button key={k} type="button" onClick={() => pickMode(i)} className={`stat-card rounded-2xl border p-5 text-left ${mode === k ? `on ${bc} bg-white/[0.07]` : 'border-white/10 bg-white/[0.02] opacity-60 hover:opacity-90'}`}>
                <span className={`block text-5xl font-extrabold tracking-tight ${tc}`}>{n}</span>
                <span className="mt-2 block text-sm font-semibold text-slate-200">{l}</span>
                <span className="mt-1 block text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500">{FLIGHT_ROUTES[k].label}</span>
              </button>
            ))}
          </div>
        </div>

        <div id="route-panel" role="tabpanel" aria-labelledby={`route-${mode}`} aria-live="polite">
          <div key={mode} className="glass journey-panel !p-7">
            <p className={`text-xs font-bold uppercase tracking-[0.18em] ${mode === 'piloted' ? 'text-gold-300' : 'text-amber-300'}`}>{r.short}</p>
            <h3 className="mt-2 text-2xl font-bold text-white">{r.label}</h3>
            <p className="mt-3 leading-relaxed text-slate-300">{r.body}</p>
            <ul className="mt-6 space-y-3">
              {FLIGHT_OPT.map((o) => (
                <li key={o.key} className="flex gap-3 rounded-xl bg-white/5 p-4">
                  <span className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${mode === 'piloted' ? 'bg-zgreen/20 text-zgreen-300' : 'bg-amber-400/15 text-amber-300'}`}><Icon name={o.icon} className="h-4 w-4" /></span>
                  <span><span className="block text-sm font-bold text-white">{mode === 'piloted' ? o.title : o.title.replace('-optimised', ' burden')}</span><span className="mt-0.5 block text-sm leading-relaxed text-slate-300">{o[mode]}</span></span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <p className="mt-6 text-xs leading-relaxed text-slate-400">&ldquo;No servers&rdquo; applies to in-scope desktops that work mainly through Microsoft 365, SaaS and cloud applications. Your internet connection and any on-premises systems still need appropriate protection, Microsoft licensing is confirmed in your proposal, and workloads that genuinely need infrastructure are identified honestly.</p>
    </div>
  );
}

/* ---------- Privacy command: one console, every endpoint ---------- */
const PC = 270; const PR = 196;
const EP = PRIVACY_ENDPOINTS.map((_, i) => { const a = (-90 + i * 60) * Math.PI / 180; return [PC + PR * Math.cos(a), PC + PR * Math.sin(a)]; });

export function PrivacyCommand() {
  const [active, setActive, setPaused] = useCycle(PRIVACY_STAGES.length, 3200);
  const s = PRIVACY_STAGES[active];
  const pick = (i) => { setPaused(true); setActive(i); };
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr]" onMouseLeave={() => setPaused(false)}>
      <div className="relative mx-auto w-full max-w-[540px]">
        <svg viewBox="0 0 540 540" className="w-full" role="img" aria-label={`One NativePilot console applying the ${s.title} stage of privacy protection to every endpoint`}>
          <defs><radialGradient id="pcGlow" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#B08A4E" stopOpacity="0.25" /><stop offset="1" stopColor="#B08A4E" stopOpacity="0" /></radialGradient></defs>
          <circle cx={PC} cy={PC} r="250" fill="url(#pcGlow)" />
          <circle cx={PC} cy={PC} r={PR} fill="none" stroke="#102F51" strokeOpacity="0.1" strokeDasharray="3 8" />
          {EP.map(([x, y], i) => <line key={i} x1={PC} y1={PC} x2={x} y2={y} className="priv-spoke on" stroke="#B08A4E" strokeWidth="2" style={{ '--d': `${i * 90}ms` }} />)}
          {EP.map(([x, y], i) => { const cloud = PRIVACY_ENDPOINTS[i].includes('Cloud'); return (
            <g key={i} transform={`translate(${x} ${y})`}>
              <rect x="-66" y="-34" width="132" height="68" rx="12" fill="#FFFFFF" stroke="#102F51" strokeOpacity="0.15" />
              <rect x="-50" y="-24" width="26" height="17" rx="2.5" fill="#102F51" />
              <path d="M-54 -5 H-20 L-23 -1 H-51 Z" fill="#102F51" />
              {cloud && <circle cx="-37" cy="-16" r="4" fill="#38BDF8" />}
              <text x="-14" y="-13" fontSize="10.5" fontWeight="800" fill="#102F51">{PRIVACY_ENDPOINTS[i].split(' ')[0]}</text>
              <text x="-14" y="0" fontSize="9.5" fill="#607286">{PRIVACY_ENDPOINTS[i].split(' ').slice(1).join(' ')}</text>
              {PRIVACY_STAGES.map((st, k) => <circle key={st.key} cx={-46 + k * 13} cy="20" r="4.2" className="priv-dot" fill={k <= active ? (k === active ? '#B08A4E' : '#5AA83C') : '#E2E8F0'} />)}
              <text x="34" y="24" fontSize="9" fontWeight="700" fill={active === PRIVACY_STAGES.length - 1 ? '#44862C' : '#607286'}>{active + 1}/6</text>
            </g>); })}
          <circle cx={PC} cy={PC} r="78" fill="#071628" stroke="#B08A4E" strokeOpacity="0.6" strokeWidth="2" />
          <circle cx={PC} cy={PC} r="78" fill="none" stroke="#D9BE8C" strokeWidth="2" className="priv-ring" />
          <Emblem reversed className="" x={PC - 30} y={PC - 54} width="60" height="60" />
          <text x={PC} y={PC + 24} textAnchor="middle" fontSize="10" fontWeight="800" letterSpacing="1.6" fill="#FFFFFF">PRIVACY CONSOLE</text>
          <text x={PC} y={PC + 40} textAnchor="middle" fontSize="10" fontWeight="700" fill="#D9BE8C">{s.title}</text>
        </svg>
        <p className="mt-1 text-center text-xs font-bold uppercase tracking-[0.2em] text-mist">One console · every endpoint · one record</p>
      </div>
      <div>
        <ol className="grid grid-cols-3 gap-2 sm:grid-cols-6" aria-label="Privacy protection stages">
          {PRIVACY_STAGES.map((st, i) => (
            <li key={st.key}><button type="button" onClick={() => pick(i)} onFocus={() => pick(i)} aria-pressed={active === i}
              className={`priv-tab w-full rounded-xl border px-2 py-3 text-center ${active === i ? 'on border-gold bg-gold text-white shadow-glow' : i < active ? 'border-zgreen/40 bg-white text-zgreen-600' : 'border-navy/15 bg-white text-navy'}`}>
              <Icon name={st.icon} className="mx-auto h-4 w-4" /><span className="mt-1 block text-[11px] font-bold">{st.title}</span>
            </button></li>
          ))}
        </ol>
        <div key={s.key} className="card journey-panel mt-5 !p-8" aria-live="polite">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-600">Stage {active + 1} of {PRIVACY_STAGES.length} · {s.title}</p>
          <h3 className="mt-2 text-2xl font-bold text-navy">{s.head}</h3>
          <p className="mt-3 text-lg leading-relaxed text-mist">{s.body}</p>
          <p className="mt-6 flex items-start gap-3 rounded-xl bg-cloud p-4 text-sm"><span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-zgreen text-white"><Icon name="check" className="h-4 w-4" /></span><span><span className="block font-bold text-navy">Supports DPDP safeguards</span><span className="text-mist">{s.safeguard}</span></span></p>
        </div>
      </div>
    </div>
  );
}

/* ---------- DPDP timeline with a live "today" marker ---------- */
export function DpdpTimeline({ dark = false }) {
  const [pos, setPos] = useState(null);
  useEffect(() => {
    const now = Date.now();
    const d = DPDP_TIMELINE.map((m) => new Date(`${m.date}T00:00:00+05:30`).getTime());
    const step = 100 / (d.length - 1);
    let p = 100;
    for (let i = 0; i < d.length - 1; i += 1) {
      if (now < d[0]) { p = 0; break; }
      if (now >= d[i] && now < d[i + 1]) { p = step * i + ((now - d[i]) / (d[i + 1] - d[i])) * step; break; }
    }
    setPos(p);
  }, []);
  return (
    <div className="relative px-2 pt-10">
      <div className={`h-1 rounded-full ${dark ? 'bg-white/15' : 'bg-navy/10'}`}><span className="block h-full rounded-full bg-gradient-to-r from-navy-600 via-gold to-zgreen" style={{ width: pos === null ? '0%' : `${pos}%`, transition: 'width 1.6s cubic-bezier(0.16,1,0.3,1)' }} /></div>
      {pos !== null && pos < 100 && (
        <span className="absolute top-0 -translate-x-1/2 text-center" style={{ left: `calc(${pos}% + 0.5rem - ${pos / 100}rem)` }}>
          <span className="today-pin block rounded-full bg-gold px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">Today</span>
        </span>
      )}
      <ol className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {DPDP_TIMELINE.map((m) => (
          <li key={m.date} className={`rounded-xl border p-4 ${m.key ? 'border-gold bg-gold/10' : dark ? 'border-white/10 bg-white/[0.03]' : 'border-navy/10 bg-white'}`}>
            <span className={`block text-sm font-extrabold ${m.key ? 'text-gold-600' : dark ? 'text-white' : 'text-navy'}`}>{m.label}</span>
            <span className={`mt-1 block text-sm leading-snug ${dark ? 'text-slate-300' : 'text-mist'}`}>{m.title}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
