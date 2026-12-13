import Reveal from './Reveal';
import { Icon } from './Motifs';
import { useCycle } from '../lib/motion';
import { ENDPOINT_STEPS, ENDPOINT_ASSURANCE } from '../data/content';

export function EndpointLifecycle({ dark = false }) {
  const [active, setActive, setPaused] = useCycle(ENDPOINT_STEPS.length, 2400);
  return (
    <div onMouseLeave={() => setPaused(false)}>
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ENDPOINT_STEPS.map((s, i) => (
          <Reveal as="li" key={s.n} delay={(i % 3) * 90}>
            <button type="button" onMouseEnter={() => { setPaused(true); setActive(i); }} onClick={() => setActive(i)}
              className={`relative h-full w-full overflow-hidden rounded-2xl border p-6 text-left transition duration-500 ${i === active ? 'border-gold bg-white shadow-glow' : dark ? 'border-white/10 bg-white/5 text-white hover:bg-white/10' : 'border-navy/10 bg-white hover:border-navy/30'}`}>
              <span className={`absolute inset-x-0 top-0 h-1 origin-left bg-gradient-to-r from-gold to-zgreen transition-transform duration-700 ${i === active ? 'scale-x-100' : 'scale-x-0'}`} aria-hidden="true" />
              <span className="flex items-center justify-between"><span className="text-xs font-bold text-gold">Step {s.n}</span><span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${i === active ? 'bg-zgreen/15 text-zgreen-600' : dark ? 'bg-white/10 text-slate-300' : 'bg-cloud text-mist'}`}>{s.control}</span></span>
              <span className={`mt-2 block text-xl font-bold ${i === active || !dark ? 'text-navy' : 'text-white'}`}>{s.title}</span>
              <span className={`mt-2 block text-sm leading-relaxed ${i === active || !dark ? 'text-mist' : 'text-slate-300'}`}>{s.body}</span>
            </button>
          </Reveal>
        ))}
      </ol>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {ENDPOINT_ASSURANCE.map(([t, b], i) => <Reveal key={t} delay={i * 100} className={`flex gap-3 rounded-2xl p-5 ${dark ? 'bg-white/5 ring-1 ring-white/10' : 'bg-cloud'}`}><span className="tick mt-0.5"><Icon name="lock" className="h-3.5 w-3.5" /></span><span><span className={`block font-semibold ${dark ? 'text-white' : 'text-navy'}`}>{t}</span><span className={`mt-1 block text-sm ${dark ? 'text-slate-300' : 'text-mist'}`}>{b}</span></span></Reveal>)}
      </div>
    </div>
  );
}
