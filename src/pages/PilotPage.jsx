import Reveal from '../components/Reveal';
import { PageHero, CTA, SectionHead, Check } from '../components/UI';
import { Icon } from '../components/Icon';
import { PilotJourney, LeadershipView } from '../components/Signature';
import { PILOT, PILOT_STAGES, PILOT_OUTCOMES, PILOT_FIT, PILOT_NOT_FIT, PILOT_CTA, PRICING_SIGNAL } from '../data/content';

export default function PilotPage() {
  return (
    <>
      <PageHero eyebrow={PILOT.name} title={PILOT.promise} lede={PILOT.lede}>
        <CTA to="/contact?plan=pilot">{PILOT_CTA}</CTA><CTA to="#journey" variant="ghost">See the pilot journey</CTA>
      </PageHero>

      <section className="bg-white py-16">
        <div className="shell"><Reveal className="responsibility mx-auto max-w-4xl text-center"><p className="text-lg font-semibold text-navy">{PILOT.notThis}</p></Reveal></div>
      </section>

      <section id="journey" className="hex-grid-light bg-paper py-24">
        <div className="shell">
          <SectionHead center eyebrow="The pilot journey" title="Six stages. Six deliverables." lede="Each stage produces something leadership can keep, whatever you decide at the end." />
          <div className="mt-16"><PilotJourney /></div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="shell">
          <SectionHead center eyebrow="What you receive" title="At the end of your pilot." />
          <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PILOT_STAGES.map((s, i) => (
              <Reveal as="li" key={s.key} delay={(i % 3) * 100} className="card card-hover">
                <div className="flex items-center justify-between"><span className="icon-tile"><Icon name="doc" className="h-5 w-5" /></span><span className="numeral !text-4xl">{s.n}</span></div>
                <h3 className="mt-4 text-lg font-bold text-navy">{s.deliverable}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-mist">{s.detail}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy py-24 text-white">
        <div className="hex-grid absolute inset-0" aria-hidden="true" />
        <div className="shell relative grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionHead dark eyebrow="Deliverable 05" title="The Leadership Assurance Report." lede="Identities, devices, desktop models and changes on one view: what is in scope, what changed, open exceptions and the decisions that are yours." />
          <Reveal variant="reveal-scale"><LeadershipView /></Reveal>
        </div>
      </section>

      <section className="bg-paper py-24">
        <div className="shell">
          <SectionHead center eyebrow="Deliverable 06 · Recommended operating path" title="An honest recommendation, not a disguised sales funnel." />
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {PILOT_OUTCOMES.map((o, i) => (
              <Reveal key={o.key} delay={i * 100} className={o.key === 'alternative' ? 'card card-hover !border-dashed' : 'card card-hover'}>
                <span className={o.key === 'alternative' ? 'inline-flex h-11 w-11 items-center justify-center rounded-xl bg-cloud text-navy' : 'icon-tile'}><Icon name={o.key === 'alternative' ? 'server' : 'check'} className="h-5 w-5" /></span>
                <h3 className="mt-4 font-bold text-navy">{o.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-mist">{o.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="shell grid gap-6 lg:grid-cols-2">
          <Reveal className="card !p-8">
            <p className="eyebrow">Designed for</p>
            <h2 className="mt-3 text-2xl font-bold text-navy">Organisations that:</h2>
            <ul className="mt-6 space-y-3 text-ink">{PILOT_FIT.map((f) => <Check key={f}>{f}</Check>)}</ul>
          </Reveal>
          <Reveal delay={120} className="card !p-8">
            <p className="eyebrow">Not automatically suitable</p>
            <h2 className="mt-3 text-2xl font-bold text-navy">Where representative workloads depend on:</h2>
            <ul className="mt-6 space-y-3 text-ink">{PILOT_NOT_FIT.map((f) => <li key={f} className="flex items-start gap-3"><span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy/10 text-navy"><Icon name="x" className="h-3 w-3" /></span>{f}</li>)}</ul>
            <p className="mt-6 border-t border-navy/10 pt-4 text-sm text-mist">These environments may need retained infrastructure or another <span className="font-semibold text-navy">PUDICA Autonomy</span> domain. We assess suitability rather than force a fit.</p>
          </Reveal>
        </div>
        <Reveal className="shell mt-12 flex flex-col items-center gap-3 text-center">
          <CTA to="/contact?plan=pilot">{PILOT_CTA}</CTA>
          <p className="text-sm text-mist">{PRICING_SIGNAL}</p>
        </Reveal>
      </section>
    </>
  );
}
