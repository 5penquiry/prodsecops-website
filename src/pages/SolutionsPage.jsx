import { Link, useParams } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { PageHero, CTA, SectionHead, Check, GovBundle } from '../components/UI';
import { Icon } from '../components/Motifs';
import { SOLUTIONS, MODELS } from '../data/content';
import { useSeo } from '../lib/seo';
import NotFound from './NotFound';

export default function SolutionsPage() {
  return (
    <>
      <PageHero eyebrow="Solutions" title="Start from what you need." lede="Tell us the problem in your own words. V Pilot brings the zPilot Cloud workspace, the team and the evidence." />
      <section className="hex-grid-light bg-paper py-24">
        <div className="shell grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SOLUTIONS.map((s, i) => { const plan = MODELS.find((m) => m.key === s.plan); return (
            <Reveal key={s.slug} delay={(i % 3) * 120}>
              <Link to={`/solutions/${s.slug}`} className="card card-hover group flex h-full flex-col p-8">
                <span className="flex items-center justify-between"><span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold"><Icon name={s.icon} className="h-5 w-5" /></span><span className="rounded-full bg-cloud px-3 py-1 text-xs font-semibold text-navy">{plan.name}</span></span>
                <h2 className="mt-5 text-2xl font-bold text-navy">{s.menu}</h2><p className="mt-1 font-semibold text-ink">{s.title}</p>
                <p className="mt-4 flex-1 italic leading-relaxed text-mist">{s.voice}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold">See how V Pilot helps<Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" /></span>
              </Link>
            </Reveal>); })}
        </div>
      </section>
    </>
  );
}
export function SolutionDetailPage() {
  const { slug } = useParams();
  const s = SOLUTIONS.find((x) => x.slug === slug);
  useSeo(s ? [`${s.menu} | zPilot Cloud by V Pilot`, `${s.title} ${s.answer}`.slice(0, 158)] : undefined);
  if (!s) return <NotFound />;
  const plan = MODELS.find((m) => m.key === s.plan);
  return (
    <>
      <PageHero eyebrow={`Solutions · ${s.menu}`} title={s.title} lede={s.answer}><CTA to={`/contact?plan=${s.plan}`}>Start with a pilot</CTA><CTA to="/plans#selector" variant="ghost">Find your package</CTA></PageHero>
      <section className="bg-white py-24">
        <div className="shell grid gap-14 lg:grid-cols-2">
          <div><p className="eyebrow">In your words</p><Reveal as="blockquote" className="quote mt-5">{s.voice}</Reveal><Reveal delay={100} className="mt-8"><h2 className="text-sm font-bold uppercase tracking-[0.18em] text-mist">What is happening today</h2><p className="mt-3 text-lg leading-relaxed text-ink">{s.problem}</p></Reveal></div>
          <Reveal delay={150} className="card p-8"><h2 className="eyebrow">What changes with V Pilot</h2><ul className="mt-6 space-y-3.5 text-ink">{s.outcomes.map((x) => <Check key={x}>{x}</Check>)}</ul>{s.plan !== 'managed' && <div className="mt-6 border-t border-navy/10 pt-5"><GovBundle /></div>}</Reveal>
        </div>
      </section>
      <section className="relative overflow-hidden bg-navy py-20 text-white">
        <div className="hex-grid absolute inset-0" aria-hidden="true" />
        <div className="shell relative grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div><p className="eyebrow">Recommended package</p><h2 className="h-section mt-4">{plan.name}</h2><p className="mt-3 text-lg text-slate-300">{plan.line} {plan.for}</p><div className="mt-8 flex flex-wrap gap-3"><CTA to={`/plans#${plan.key}`}>See {plan.short}</CTA><CTA to="/plans#compare" variant="ghost">Compare packages</CTA></div></div>
          <Reveal className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10"><p className="text-sm font-semibold text-gold-300">Prove it first</p><p className="mt-2 text-lg font-semibold">{s.proof}</p></Reveal>
        </div>
      </section>
      <section className="hex-grid-light bg-paper py-20">
        <div className="shell"><SectionHead eyebrow="You might also need to" title="Related solutions" />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{SOLUTIONS.filter((x) => x.slug !== s.slug).map((o) => <Link key={o.slug} to={`/solutions/${o.slug}`} className="card card-hover"><span className="flex items-center gap-3 font-bold text-navy"><Icon name={o.icon} className="h-5 w-5 text-gold" />{o.menu}</span><p className="mt-2 text-sm text-mist">{o.title}</p></Link>)}</div>
        </div>
      </section>
    </>
  );
}
