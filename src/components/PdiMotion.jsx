/* NativePilot PDI motion components (v1.0).
   DesktopModels · PdiCompare · ChangeFlow · ScopeLens
   Each visual explains one claim of the narrative, and each states its limits:
   – DesktopModels shows WHERE the desktop executes for Model A, B and C (and the residual risk).
   – ChangeFlow shows that nothing material is deployed before the customer's approval.
   – ScopeLens shows that customer-dedicated staff see only that customer's artefacts.
   All motion is decorative, pausable on hover/focus and disabled under prefers-reduced-motion. */
import { Emblem } from './Logo';
import Icon from './Icon';
import { useCycle } from '../lib/motion';
import { PDI_MODELS, PDI_COMPARE, CHANGE_FLOW, SCOPE_CUSTOMERS, SCOPE_ARTEFACTS } from '../data/content';

/* ======================= Desktop models: where does the work run? ======================= */
const NODE_ON = { local: ['person', 'device'], cloud: ['person', 'device', 'cloud'], datacenter: ['person', 'device', 'cloud', 'dc'] };
const PATH_ON = { local: ['pd'], cloud: ['pd', 'dcl'], datacenter: ['pd', 'vpn', 'cdc'] };
const RUNS = { local: [230, 196], cloud: [445, 122], datacenter: [630, 236] };
const PATHS = {
  pd: 'M102 200 L176 200',
  dcl: 'M284 188 C330 188 336 122 378 122',
  vpn: 'M284 214 C380 214 470 252 578 242',
  cdc: 'M512 122 C572 122 612 160 626 196',
};

export function DesktopModels({ dark = true }) {
  const [active, setActive, setPaused] = useCycle(PDI_MODELS.length, 5600);
  const m = PDI_MODELS[active];
  const on = (n) => NODE_ON[m.key].includes(n);
  const pathOn = (p) => PATH_ON[m.key].includes(p);
  const pick = (i) => { setPaused(true); setActive(i); };
  const [rx, ry] = RUNS[m.key];
  const t = dark ? { label: '#CBD5E1', sub: '#94A3B8', stroke: '#60A5FA', fill: '#0B2340' } : { label: '#102F51', sub: '#607286', stroke: '#2A5F96', fill: '#FFFFFF' };
  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1.2fr_1fr]" onMouseLeave={() => setPaused(false)}>
      <div>
        <div role="tablist" aria-label="Desktop models" className="grid grid-cols-3 gap-2">
          {PDI_MODELS.map((x, i) => (
            <button key={x.key} id={`tab-${x.key}`} role="tab" type="button" aria-selected={active === i} aria-controls="pdi-panel" onClick={() => pick(i)} onFocus={() => pick(i)}
              className={`pdi-tab rounded-xl border px-3 py-3 text-left transition ${active === i ? 'on border-gold bg-gradient-to-br from-gold-600 to-gold text-white shadow-glow' : dark ? 'border-white/15 bg-white/[0.03] text-slate-300 hover:border-white/40' : 'border-navy/15 bg-white text-navy hover:border-navy/40'}`}>
              <span className="block text-[10px] font-bold uppercase tracking-[0.2em] opacity-80">Model {x.code}</span>
              <span className="mt-0.5 block text-sm font-bold leading-tight">{x.short}</span>
            </button>
          ))}
        </div>
        <svg viewBox="0 0 720 330" className="mt-6 w-full" role="img" aria-label={`Model ${m.code}: ${m.name}. The desktop executes ${m.runs.toLowerCase()}.`}>
          <defs>
            <linearGradient id="pdiBar" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#B08A4E" stopOpacity="0.25" /><stop offset="0.5" stopColor="#D9BE8C" stopOpacity="0.55" /><stop offset="1" stopColor="#B08A4E" stopOpacity="0.25" /></linearGradient>
            <radialGradient id="pdiRun" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#D9BE8C" stopOpacity="0.55" /><stop offset="1" stopColor="#D9BE8C" stopOpacity="0" /></radialGradient>
          </defs>
          {/* control plane canopy */}
          <rect x="150" y="12" width="420" height="42" rx="21" fill="url(#pdiBar)" stroke="#D9BE8C" strokeOpacity="0.6" />
          <text x="360" y="31" textAnchor="middle" fontSize="12" fontWeight="800" letterSpacing="2.4" fill={dark ? '#FFFFFF' : '#102F51'}>NATIVEPILOT CONTROL PLANE</text>
          <text x="360" y="46" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={t.sub}>Entra ID · Intune · desktop policy · approvals · evidence</text>
          {[[230, 166], [445, 90], [630, 196]].map(([x, y], i) => (
            <line key={i} x1={x} y1="54" x2={x} y2={y} className="pdi-policy" stroke="#D9BE8C" strokeOpacity={[on('device'), on('cloud'), on('dc')][i] ? 0.85 : 0.15} strokeWidth="1.4" />
          ))}
          {/* paths */}
          {Object.entries(PATHS).map(([k, d]) => (
            <path key={k} d={d} fill="none" className={`pdi-path ${pathOn(k) ? 'on' : ''}`} stroke={k === 'vpn' ? '#5AA83C' : '#38BDF8'} strokeWidth={pathOn(k) ? 3 : 2} strokeLinecap="round" />
          ))}
          <text x="432" y="270" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#9BD283" opacity={pathOn('vpn') ? 1 : 0} className="pdi-fade">VPN or private connectivity</text>
          {/* runs-here halo */}
          <circle cx={rx} cy={ry} r="58" fill="url(#pdiRun)" className="pdi-fade" />
          <circle key={m.key} cx={rx} cy={ry} r="40" fill="none" stroke="#D9BE8C" strokeWidth="2" className="runs-ring" />
          {/* person */}
          <g className={`pdi-node ${on('person') ? 'on' : ''}`}>
            <circle cx="70" cy="200" r="30" fill={t.fill} stroke={t.stroke} strokeWidth="2" />
            <path d="M70 198a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm-14 18a14 14 0 0 1 28 0" fill="none" stroke="#D9BE8C" strokeWidth="2.2" strokeLinecap="round" />
            <text x="70" y="252" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={t.label}>Verified person</text>
            <text x="70" y="267" textAnchor="middle" fontSize="10" fill={t.sub}>Entra ID · MFA</text>
          </g>
          {/* device */}
          <g className={`pdi-node ${on('device') ? 'on' : ''}`}>
            <rect x="180" y="166" width="100" height="62" rx="6" fill={t.fill} stroke={t.stroke} strokeWidth="2" />
            <path d="M168 232 H292 L284 242 H176 Z" fill={dark ? '#1C4A7A' : '#EEF4F7'} stroke={t.stroke} strokeWidth="1.5" />
            <path d="M230 178 l12 5 v9 c0 8 -5 12 -12 14 c-7 -2 -12 -6 -12 -14 v-9 z" fill="none" stroke="#D9BE8C" strokeWidth="2" />
            <polyline points="224,193 229,198 237,188" fill="none" stroke="#5AA83C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <text x="230" y="262" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={t.label}>Managed device</text>
            <text x="230" y="277" textAnchor="middle" fontSize="10" fill={t.sub}>Intune · compliant</text>
          </g>
          {/* cloud desktop */}
          <g className={`pdi-node ${on('cloud') ? 'on' : ''}`}>
            <rect x="380" y="92" width="132" height="62" rx="14" fill={t.fill} stroke={t.stroke} strokeWidth="2" />
            <path d="M424 132h40a10 10 0 0 0 1.6-19.9A15 15 0 0 0 437 108a11 11 0 0 0-13 24Z" fill="none" stroke="#38BDF8" strokeWidth="2" />
            <text x="446" y="176" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={t.label}>Microsoft cloud desktop</text>
            <text x="446" y="191" textAnchor="middle" fontSize="10" fill={t.sub}>Windows 365 · Azure Virtual Desktop</text>
          </g>
          {/* data centre */}
          <g className={`pdi-node ${on('dc') ? 'on' : ''}`}>
            {[0, 1, 2].map((r) => (
              <g key={r}>
                <rect x="582" y={198 + r * 26} width="96" height="20" rx="4" fill={t.fill} stroke={t.stroke} strokeWidth="1.8" />
                <circle cx="596" cy={208 + r * 26} r="2.6" fill="#5AA83C" /><line x1="606" y1={208 + r * 26} x2="664" y2={208 + r * 26} stroke={t.sub} strokeOpacity="0.6" strokeWidth="1.5" />
              </g>
            ))}
            <text x="630" y="294" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={t.label}>Your data centre</text>
            <text x="630" y="309" textAnchor="middle" fontSize="10" fill={t.sub}>Your apps · your authorisation</text>
          </g>
          {/* runs-here tag */}
          <g className="pdi-fade" transform={`translate(${rx - 52} ${ry - 72})`}>
            <rect width="104" height="22" rx="11" fill="#B08A4E" />
            <text x="52" y="15" textAnchor="middle" fontSize="10" fontWeight="800" letterSpacing="1.2" fill="#FFFFFF">{m.key === 'datacenter' ? 'REACHES HERE' : 'EXECUTES HERE'}</text>
          </g>
        </svg>
        <div className={`mt-2 h-1 overflow-hidden rounded-full ${dark ? 'bg-white/10' : 'bg-navy/10'}`} aria-hidden="true"><span key={m.key} className="pdi-timer block h-full bg-gold" /></div>
        <ul className={`mt-5 grid gap-3 text-xs sm:grid-cols-3 ${dark ? 'text-slate-400' : 'text-mist'}`} aria-label="Diagram legend">
          <li className="flex items-center gap-2"><span className="h-0.5 w-6 rounded bg-sky-400" />Identity and session flow</li>
          <li className="flex items-center gap-2"><span className="h-0.5 w-6 rounded bg-zgreen" />VPN or private connectivity</li>
          <li className="flex items-center gap-2"><span className="h-0.5 w-6 border-t-2 border-dotted border-gold-300" />Policy from the control plane</li>
        </ul>
        <div className={`mt-5 grid grid-cols-3 gap-2 rounded-xl p-3 text-center ${dark ? 'bg-white/[0.04] ring-1 ring-white/10' : 'bg-cloud'}`}>
          {PDI_MODELS.map((x, i) => (
            <button key={x.key} type="button" onClick={() => pick(i)} className={`rounded-lg px-2 py-2 transition ${active === i ? (dark ? 'bg-white/10' : 'bg-white shadow-soft') : ''}`}>
              <span className={`block text-[10px] font-bold uppercase tracking-[0.16em] ${dark ? 'text-gold-300' : 'text-gold-600'}`}>Executes</span>
              <span className={`mt-1 block text-xs font-semibold leading-snug ${dark ? 'text-slate-200' : 'text-navy'}`}>{x.key === 'local' ? 'On the laptop' : x.key === 'cloud' ? 'In Microsoft cloud' : 'Via A or B, into your DC'}</span>
            </button>
          ))}
        </div>
      </div>

      <div id="pdi-panel" role="tabpanel" aria-labelledby={`tab-${m.key}`} aria-live="polite">
        <div key={m.key} className={`${dark ? 'glass' : 'card'} journey-panel !p-7`}>
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-gold-300 to-gold text-lg font-extrabold text-navy-950">{m.code}</span>
            <div><p className={`text-xs font-bold uppercase tracking-[0.18em] ${dark ? 'text-gold-300' : 'text-gold-600'}`}>Model {m.code}</p><h3 className={`text-xl font-bold ${dark ? 'text-white' : 'text-navy'}`}>{m.name}</h3></div>
          </div>
          <p className={`mt-4 leading-relaxed ${dark ? 'text-slate-300' : 'text-mist'}`}>{m.body}</p>
          <dl className="mt-5 grid gap-3 text-sm">
            {[['Executes', m.runs], ['Business data', m.data], ['Access', m.access]].map(([k, v]) => (
              <div key={k} className={`grid grid-cols-[110px_1fr] gap-3 rounded-lg px-3 py-2 ${dark ? 'bg-white/5' : 'bg-cloud'}`}><dt className={`font-bold ${dark ? 'text-gold-300' : 'text-gold-600'}`}>{k}</dt><dd className={dark ? 'text-slate-200' : 'text-ink'}>{v}</dd></div>
            ))}
          </dl>
          <ul className="mt-5 flex flex-wrap gap-2">{m.controls.map((c) => <li key={c} className={`chip ${dark ? 'bg-white/10 text-white' : 'bg-navy/5 text-navy'}`}>{c}</li>)}</ul>
          <div className="mt-5 flex gap-3 rounded-xl border border-amber-400/40 bg-amber-400/10 p-4">
            <Icon name="alert" className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
            <p className={`text-sm leading-relaxed ${dark ? 'text-amber-100' : 'text-ink'}`}><span className="font-bold">Residual risk, stated plainly. </span>{m.residual}</p>
          </div>
          <p className={`mt-4 text-sm ${dark ? 'text-slate-400' : 'text-mist'}`}><span className="font-semibold">Typical personas:</span> {m.fit}</p>
        </div>
      </div>
    </div>
  );
}

/* ======================= Compare table ======================= */
function Cell({ v }) {
  if (v === true) return <span className="tick mx-auto"><Icon name="check" className="h-3.5 w-3.5" /></span>;
  if (v === false) return <span className="mx-auto block h-px w-4 bg-navy/25" aria-label="No" />;
  return <span className="block text-xs font-medium leading-snug text-navy">{v}</span>;
}
export function PdiCompare() {
  return (
    <div id="compare" className="overflow-x-auto rounded-2xl border border-navy/10 bg-white shadow-soft">
      <table className="w-full min-w-[680px] text-sm">
        <caption className="sr-only">Comparison of NativePilot desktop models A, B and C</caption>
        <thead><tr className="bg-navy text-white"><th scope="col" className="px-5 py-4 text-left font-semibold">Question</th>{PDI_MODELS.map((m) => <th scope="col" key={m.key} className="w-[22%] px-4 py-4 text-center font-semibold"><span className="block text-[10px] uppercase tracking-[0.2em] text-gold-300">Model {m.code}</span>{m.short}</th>)}</tr></thead>
        <tbody>
          {PDI_COMPARE.map((r, i) => (
            <tr key={r.feature} className={`border-t border-navy/5 transition hover:bg-gold/5 ${i % 2 ? 'bg-paper/40' : ''}`}><th scope="row" className="px-5 py-3 text-left font-normal text-ink">{r.feature}</th>{r.values.map((v, j) => <td key={j} className="px-4 py-3 text-center"><Cell v={v} /></td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ======================= Change flow: nothing deploys before approval ======================= */
const ACTOR_TONE = { 'Customer approver': 'bg-gold text-white', NativePilot: 'bg-sky-500/15 text-sky-700', 'Bounded execution': 'bg-zgreen/15 text-zgreen-600', Administrator: 'bg-navy/10 text-navy', 'V Pilot operations': 'bg-navy text-white' };
export function ChangeFlow() {
  const [active, setActive, setPaused] = useCycle(CHANGE_FLOW.length, 2800);
  const s = CHANGE_FLOW[active];
  const pct = (active / (CHANGE_FLOW.length - 1)) * 100;
  const approved = active >= 3;
  const pick = (i) => { setPaused(true); setActive(i); };
  return (
    <div onMouseLeave={() => setPaused(false)}>
      <div className="mx-auto max-w-3xl rounded-2xl border border-navy/10 bg-white px-5 py-4 shadow-soft">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-xs font-bold text-mist">CHG-0142 · illustrative</p>
          <span className={`chip transition ${approved ? 'bg-zgreen/15 text-zgreen-600' : 'bg-amber-400/15 text-amber-700'}`}>{approved ? (active >= 5 ? 'Approved · deployed · verified' : active >= 4 ? 'Approved · deploying' : 'Approved by customer') : 'Awaiting customer approval'}</span>
        </div>
        <p className="mt-2 font-semibold text-navy">Assign the &ldquo;Block removable storage&rdquo; profile to Customer ABC finance devices</p>
        <p className="mt-1 text-xs text-mist">Scope: ABC-Finance-Devices (38 devices) · Requester: V Pilot engineer · Approver: ABC security lead</p>
      </div>
      <div className="relative mx-auto mt-14 max-w-5xl px-5">
        <div className="journey-rail" style={{ '--p': `${pct}%` }}><span /></div>
        <ol className="absolute inset-x-0 -top-[18px] flex justify-between">
          {CHANGE_FLOW.map((st, i) => (
            <li key={st.key} className="flex flex-col items-center">
              <button type="button" aria-label={`${i + 1}. ${st.title}`} aria-current={i === active ? 'step' : undefined} onMouseEnter={() => pick(i)} onClick={() => pick(i)} onFocus={() => pick(i)}
                className={`journey-dot flex h-10 w-10 items-center justify-center rounded-full border-2 text-xs font-bold ${st.key === 'approve' ? 'gate' : ''} ${i <= active ? 'border-gold bg-gold text-white' : 'border-navy/20 bg-white text-navy'} ${i === active ? 'on' : ''}`}>
                {st.key === 'approve' ? <Icon name="check" className="h-4 w-4" /> : i + 1}
              </button>
              <span className={`mt-2 hidden text-xs font-bold uppercase tracking-wider sm:block ${i === active ? 'text-gold-600' : 'text-mist'}`}>{st.title}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="mt-20 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div key={s.key} className="card journey-panel !p-8" aria-live="polite">
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-600">Step {active + 1} of {CHANGE_FLOW.length} · {s.title}</p>
            <span className={`chip ${ACTOR_TONE[s.actor] || 'bg-navy/10 text-navy'}`}>{s.actor}</span>
          </div>
          <p className="mt-4 text-lg leading-relaxed text-ink">{s.body}</p>
          <div className="mt-6 flex items-start gap-3 rounded-xl bg-cloud p-4"><span className="stamp inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-zgreen text-white"><Icon name="doc" className="h-4 w-4" /></span><span><span className="block text-sm font-bold text-navy">Recorded in the ledger</span><span className="mt-0.5 block text-sm text-mist">{s.record}</span></span></div>
          {s.key === 'approve' && <p className="gate-pop mt-5 inline-flex items-center gap-2 rounded-xl bg-gold/10 px-4 py-2 text-sm font-bold text-gold-600"><Icon name="identity" className="h-4 w-4" />Requester ≠ approver, enforced</p>}
          {s.key === 'deploy' && <p className="gate-pop mt-5 inline-flex items-center gap-2 rounded-xl bg-zgreen/10 px-4 py-2 text-sm font-bold text-zgreen-600"><Icon name="lock" className="h-4 w-4" />Only the approved scope can be applied</p>}
        </div>
        <div className="dash !rounded-2xl p-6" aria-label="Change ledger">
          <div className="flex items-center justify-between"><p className="text-sm font-bold text-white">Change ledger</p><span className="inline-flex items-center gap-2 text-[11px] font-semibold text-slate-300"><span className="live-dot" />Recording</span></div>
          <ol className="mt-4 space-y-2">
            {CHANGE_FLOW.slice(0, active + 1).map((st, i) => (
              <li key={st.key} className="ledger-row flex items-start gap-3 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2.5">
                <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${st.key === 'approve' ? 'bg-gold' : 'bg-zgreen'} text-white`}><Icon name="check" className="h-3 w-3" /></span>
                <span><span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">Entry {String(i + 1).padStart(2, '0')} · {st.title}</span><span className="block text-sm text-slate-200">{st.record}</span></span>
              </li>
            ))}
            {active < CHANGE_FLOW.length - 1 && <li className="rounded-lg border border-dashed border-white/15 px-3 py-2.5 text-xs text-slate-500">Next: {CHANGE_FLOW[active + 1].title}{active < 3 ? ' · nothing is deployed until the customer approves' : ''}</li>}
          </ol>
        </div>
      </div>
    </div>
  );
}

/* ======================= Scope lens: one delivery team, every customer kept separate ======================= */
export function ScopeLens() {
  const [active, setActive, setPaused] = useCycle(SCOPE_CUSTOMERS.length, 4200);
  const c = SCOPE_CUSTOMERS[active];
  const pick = (i) => { setPaused(true); setActive(i); };
  const short = c.name.replace('Customer ', '');
  return (
    <div className="grid items-stretch gap-6 lg:grid-cols-[1fr_auto_1.15fr]" onMouseLeave={() => setPaused(false)}>
      <div className="card !p-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-mist">Company X · delivery organisation</p>
        <ul className="mt-4 space-y-2.5">
          {SCOPE_CUSTOMERS.map((x, i) => (
            <li key={x.key}>
              <button type="button" onClick={() => pick(i)} onFocus={() => pick(i)} aria-pressed={active === i}
                className={`scope-team flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left ${active === i ? 'on border-gold bg-gold/5' : 'off border-navy/10 bg-white'}`}>
                <span className="flex items-center gap-3"><span className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${active === i ? 'bg-gold text-white' : 'bg-navy/10 text-navy'}`}><Icon name="identity" className="h-4 w-4" /></span><span><span className="block text-sm font-bold text-navy">{x.team}</span><span className="block text-xs text-mist">{x.people} people · {x.model}</span></span></span>
                <span className={`text-[10px] font-bold uppercase tracking-wider ${active === i ? 'text-gold-600' : 'text-mist'}`}>{active === i ? 'In scope' : 'Out of scope'}</span>
              </button>
            </li>
          ))}
          <li className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-navy/20 px-4 py-3 opacity-60">
            <span className="flex items-center gap-3"><span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-navy/10 text-navy"><Icon name="lock" className="h-4 w-4" /></span><span className="text-sm font-semibold text-navy">Company X internal groups</span></span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-mist">Never exposed</span>
          </li>
        </ul>
      </div>
      <div className="relative hidden w-28 flex-col items-center justify-center lg:flex" aria-hidden="true">
        <span className="scope-beam absolute inset-x-0 top-1/2" />
        <span className="relative rounded-[22px] bg-gradient-to-br from-navy to-navy-950 p-3 shadow-glow ring-1 ring-gold/30"><Emblem reversed className="h-14 w-14" /></span>
        <span className="relative mt-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-navy">Scope</span>
      </div>
      <div key={c.key} className="hex-grid journey-panel relative overflow-hidden rounded-[1.25rem] bg-navy p-6 text-white shadow-panel" aria-live="polite">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold-300">What {c.name} sees</p>
        <p className="mt-2 text-2xl font-bold">{c.name} workspace</p>
        <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
          {SCOPE_ARTEFACTS.map((a, i) => (
            <div key={a.key} className="ledger-row flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.05] px-3 py-3" style={{ animationDelay: `${i * 90}ms` }}>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-gold-300"><Icon name={a.icon} className="h-4 w-4" /></span>
              <span><span className="block text-sm font-semibold">{a.title}</span><span className="block text-[11px] font-bold uppercase tracking-wider text-zgreen-300">{short} only</span></span>
            </div>
          ))}
        </div>
        <dl className="mt-5 grid gap-2 text-sm">
          {[['Desktop model', c.model], ['Approver', c.approver], ['Reach', c.reach]].map(([k, v]) => <div key={k} className="grid grid-cols-[120px_1fr] gap-2 border-t border-white/10 pt-2"><dt className="text-slate-400">{k}</dt><dd className="font-semibold">{v}</dd></div>)}
        </dl>
        <p className="mt-5 text-xs text-slate-400">Illustrative customers. Other customers&rsquo; groups, policies, dashboards and evidence are not visible from this workspace.</p>
      </div>
    </div>
  );
}

/* Static model cards (anchor targets for #local, #cloud, #datacenter). */
export function ModelCards() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {PDI_MODELS.map((m) => (
        <article key={m.key} id={m.key} className="card card-hover block scroll-mt-40 !p-7">
            <span className="flex items-center justify-between"><span className="icon-tile"><Icon name={m.icon} className="h-5 w-5" /></span><span className="numeral !text-4xl">{m.code}</span></span>
            <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-gold-600">Model {m.code}</p>
            <h3 className="mt-1 text-xl font-bold text-navy">{m.name}</h3>
            <p className="mt-2 font-semibold text-ink">{m.line}</p>
            <p className="mt-3 text-sm leading-relaxed text-mist">{m.body}</p>
            <p className="mt-4 border-t border-navy/10 pt-3 text-xs leading-relaxed text-mist"><span className="font-bold text-navy">Residual risk: </span>{m.residual}</p>
        </article>
      ))}
    </div>
  );
}
