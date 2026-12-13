import { Fragment, useState } from 'react';
import Reveal from './Reveal';
import { CTA, Check } from './UI';
import { Icon } from './Icon';
import { MODELS, BANDS, NEEDS, PLAN_MATRIX, PILOT_CTA } from '../data/content';

export function PlanCards() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {MODELS.map((m, i) => (
        <Reveal key={m.key} id={m.key} delay={i * 120} className={m.featured ? 'relative flex flex-col overflow-hidden rounded-[1.25rem] bg-gradient-to-br from-navy to-navy-950 p-7 text-white shadow-glow' : 'card card-hover flex flex-col !p-7'}>
          {m.featured && <span className="absolute right-5 top-5 rounded-full bg-gold px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">Most chosen</span>}
          <span className={m.featured ? 'inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-gold-300' : 'icon-tile'}><Icon name={m.key === 'managed' ? 'layers' : m.key === 'governed' ? 'doc' : 'apps'} className="h-5 w-5" /></span>
          <p className={`mt-5 text-xs font-bold uppercase tracking-[0.18em] ${m.featured ? 'text-gold-300' : 'text-gold-600'}`}>Package {i + 1} · {m.goal}</p>
          <h3 className={`mt-1 text-2xl font-extrabold ${m.featured ? 'text-white' : 'text-navy'}`}>{m.name}</h3>
          <p className={`mt-2 font-semibold ${m.featured ? 'text-slate-100' : 'text-ink'}`}>{m.line}</p>
          <p className={`mt-2 text-sm ${m.featured ? 'text-slate-300' : 'text-mist'}`}>{m.for}</p>
          <ul className={`mt-6 flex-1 space-y-2.5 text-sm ${m.featured ? '' : 'text-ink'}`}>{m.highlights.map((h) => <Check key={h} dark={m.featured}>{h}</Check>)}</ul>
          <p className={`mt-6 border-t pt-4 text-sm italic ${m.featured ? 'border-white/15 text-gold-300' : 'border-navy/10 text-gold-600'}`}>{m.message}</p>
          <div className="mt-6"><CTA to={`/contact?plan=${m.key}`} variant={m.featured ? 'gold' : 'outline'}>Request a proposal</CTA></div>
        </Reveal>
      ))}
    </div>
  );
}
export function BandStrip() {
  return (
    <div className="grid gap-3 sm:grid-cols-4">
      {BANDS.map((b, i) => <Reveal key={b.key} delay={i * 80} className={b.key === 'beyond' ? 'rounded-xl border border-dashed border-navy/20 p-4 text-center' : 'card !p-4 text-center'}><p className="text-lg font-extrabold text-navy">{b.name}</p><p className="text-sm text-mist">{b.range}</p></Reveal>)}
    </div>
  );
}
export function PlanSelector() {
  const [band, setBand] = useState(null);
  const [need, setNeed] = useState(null);
  const step = band ? (need ? 3 : 2) : 1;
  const model = MODELS.find((m) => m.key === need);
  const bandObj = BANDS.find((b) => b.key === band);
  const beyond = band === 'beyond';
  return (
    <div id="selector" className="overflow-hidden rounded-3xl border border-navy/10 bg-white shadow-lift">
      <div className="grid lg:grid-cols-[1.15fr_1fr]">
        <div className="p-8 sm:p-10">
          <p className="eyebrow">Find your package</p>
          <h3 className="mt-3 text-2xl font-bold text-navy">Two questions. One recommendation.</h3>
          <div className="step-bar mt-6"><span style={{ width: `${(step - 1) * 50}%` }} /></div>
          <fieldset className="mt-8">
            <legend className="text-sm font-bold text-navy"><span className="mr-2 text-gold">1</span>How many people work in your organisation?</legend>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {BANDS.map((b) => <button key={b.key} type="button" aria-pressed={band === b.key} onClick={() => setBand(b.key)} className="choice rounded-xl border border-navy/15 bg-white px-3 py-4 text-center"><span className="block font-bold text-navy">{b.name}</span><span className="mt-0.5 block text-xs text-mist">{b.range}</span></button>)}
            </div>
          </fieldset>
          <fieldset className={`mt-8 transition duration-500 ${band ? 'opacity-100' : 'pointer-events-none opacity-40'}`} disabled={!band}>
            <legend className="text-sm font-bold text-navy"><span className="mr-2 text-gold">2</span>What do you need most?</legend>
            <div className="mt-4 space-y-3">
              {NEEDS.map((n) => (
                <button key={n.key} type="button" aria-pressed={need === n.key} onClick={() => setNeed(n.key)} className="choice flex w-full items-start gap-4 rounded-xl border border-navy/15 bg-white p-4 text-left">
                  <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${need === n.key ? 'border-gold bg-gold' : 'border-navy/25'}`}>{need === n.key && <span className="h-2 w-2 rounded-full bg-white" />}</span>
                  <span><span className="block font-semibold text-navy">{n.title}</span><span className="mt-0.5 block text-sm text-mist">{n.body}</span></span>
                </button>
              ))}
            </div>
          </fieldset>
        </div>
        <div className="hex-grid relative flex flex-col justify-center bg-navy p-8 text-white sm:p-10" aria-live="polite">
          {!(band && need) && !beyond && <div><p className="text-sm font-semibold text-gold-300">Your recommendation</p><p className="mt-3 text-2xl font-bold">Answer two questions to see the package that fits.</p><p className="mt-3 text-slate-300">Most organisations start with a secure workspace pilot before choosing a package.</p></div>}
          {beyond && <div key="beyond" className="recommend-enter"><p className="text-sm font-semibold text-gold-300">Your recommendation</p><p className="mt-3 text-3xl font-extrabold">Let's design it together.</p><p className="mt-3 text-slate-300">For larger or server-based estates, V Pilot may combine zPilot Cloud with PUDICA Autonomy and 5Pilot Govern.</p><div className="mt-8"><CTA to="/contact?plan=enterprise">Talk to V Pilot</CTA></div></div>}
          {band && need && !beyond && model && (
            <div key={`${band}-${need}`} className="recommend-enter">
              <p className="text-sm font-semibold text-gold-300">Your recommendation</p>
              <p className="mt-3 text-4xl font-extrabold tracking-tight">{model.short} <span className="text-gold-300">·</span> {bandObj.name}</p>
              <p className="mt-2 text-slate-300">{model.name} for {bandObj.range.toLowerCase()}</p>
              <p className="mt-5 font-semibold">{model.line}</p>
              <ul className="mt-5 space-y-2.5 text-sm">{model.highlights.slice(0, 5).map((h) => <Check key={h} dark>{h}</Check>)}</ul>
              <div className="mt-8 flex flex-wrap gap-3"><CTA to={`/contact?plan=${model.key}&size=${band}`}>{PILOT_CTA}</CTA><CTA to="/packages#compare" variant="ghost">Compare packages</CTA></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
function Cell({ v }) {
  if (v === true) return <span className="tick mx-auto"><Icon name="check" className="h-3.5 w-3.5" /></span>;
  if (v === false) return <span className="mx-auto block h-px w-4 bg-navy/20" aria-label="Not included" />;
  return <span className="block text-xs font-medium leading-snug text-navy">{v}</span>;
}
export function PlanMatrix() {
  return (
    <div id="compare" className="overflow-x-auto rounded-2xl border border-navy/10 bg-white shadow-soft">
      <table className="w-full min-w-[680px] text-sm">
        <caption className="sr-only">Comparison of zPilot Managed, Governed and Assured</caption>
        <thead><tr className="bg-navy text-white"><th scope="col" className="px-5 py-4 text-left font-semibold">What V Pilot operates for you</th>{MODELS.map((m) => <th scope="col" key={m.key} className={`w-[20%] px-4 py-4 text-center font-semibold ${m.featured ? 'bg-gold' : ''}`}>{m.short}</th>)}</tr></thead>
        <tbody>
          {PLAN_MATRIX.map((r, i) => (
            <Fragment key={r.group || r.feature}>
              {r.group ? <tr className="bg-cloud"><th scope="rowgroup" colSpan={4} className="px-5 py-2.5 text-left text-xs font-bold uppercase tracking-widest text-navy">{r.group}</th></tr>
                : <tr className={`border-t border-navy/5 transition hover:bg-gold/5 ${i % 2 ? 'bg-paper/40' : ''}`}><th scope="row" className="px-5 py-3 text-left font-normal text-ink">{r.feature}</th>{r.values.map((v, j) => <td key={j} className={`px-4 py-3 text-center ${MODELS[j].featured ? 'bg-gold/5' : ''}`}><Cell v={v} /></td>)}</tr>}
            </Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}
