import Reveal from '../components/Reveal';
import { PageHero, CTA, SectionHead, Check, GovBundle } from '../components/UI';
import { Consolidation, Icon } from '../components/Motifs';
import { EndpointLifecycle } from '../components/Blocks';
import { PACKAGE, NAME_MEANING, GOVERNANCE_POINTS, DEFINITION } from '../data/content';

export default function PlatformPage() {
  return (
    <>
      <PageHero eyebrow="zPilot Cloud" title="A managed zero-trust workspace, run by V Pilot." lede={DEFINITION}><CTA to="/contact">Start with a pilot</CTA><CTA to="/zpilot-cloud/onboarding" variant="ghost">See onboarding</CTA></PageHero>
      <section id="name" className="bg-white py-24">
        <div className="shell"><SectionHead center eyebrow="Why zPilot Cloud" title="Zero trust. Piloted by V Pilot. Serverless." />
          <div className="mt-12 grid gap-5 md:grid-cols-3">{NAME_MEANING.map((n, i) => <Reveal key={n.word} delay={i * 120} className="card card-hover text-center"><p className="text-5xl font-extrabold tracking-tight text-navy">{n.letter}</p><h3 className="mt-2 text-sm font-bold uppercase tracking-[0.14em] text-gold">{n.word}</h3><p className="mt-2 text-mist">{n.body}</p></Reveal>)}</div>
        </div>
      </section>
      <section className="hex-grid-light bg-paper py-24">
        <div className="shell grid items-center gap-14 lg:grid-cols-2">
          <div><SectionHead eyebrow="The package" title="Workspace, IT support, CyberOps and compliance, together." lede="Part-time support, separate antivirus licences, patching tools, shared passwords and spreadsheets are replaced by one managed core and one accountable V Pilot team." />
            <div className="mt-8 grid gap-3 sm:grid-cols-2">{PACKAGE.map((p) => <div key={p.key} className="card"><Icon name={p.icon} className="h-6 w-6 text-gold" /><h3 className="mt-2 font-bold text-navy">{p.title}</h3><p className="mt-1 text-sm text-mist">{p.body}</p></div>)}</div>
          </div>
          <Reveal variant="reveal-scale"><Consolidation /></Reveal>
        </div>
      </section>
      <section id="endpoint" className="bg-white py-24"><div className="shell"><SectionHead eyebrow="Zero-trust endpoint" title="Enrol. Verify. Restrict. Protect. Monitor. Prove." lede="Each device moves through six controls and stays under V Pilot's continuous management." /><div className="mt-14"><EndpointLifecycle /></div></div></section>
      <section id="governance" className="relative overflow-hidden bg-navy py-24 text-white">
        <div className="hex-grid absolute inset-0" aria-hidden="true" />
        <div className="shell relative grid gap-14 lg:grid-cols-2">
          <div><SectionHead dark eyebrow="Compliance operations" title="Governance, when your business needs it." lede="In zPilot Governed and Assured, V Pilot records your operations in 5Pilot Govern as an ISO/IEC 27001-based process, with privacy operations and vendor assessment built in." /><Reveal className="mt-6"><GovBundle dark /></Reveal></div>
          <Reveal delay={100}><ul className="space-y-4">{GOVERNANCE_POINTS.map(([t, b]) => <Check key={t} dark><span className="font-semibold text-white">{t}.</span> {b}</Check>)}</ul></Reveal>
        </div>
      </section>
      <section id="microsoft" className="bg-white py-20">
        <div className="shell grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
          <SectionHead eyebrow="Serverless core" title="Built entirely on the Microsoft cloud." lede="No servers to buy, host or patch. V Pilot confirms the right Microsoft subscriptions for your package during onboarding." />
          <Reveal delay={100} className="grid grid-cols-2 gap-3 text-sm">{['Identity', 'Device management', 'Productivity', 'Cloud hosting'].map((m) => <div key={m} className="rounded-xl border border-navy/10 bg-paper px-4 py-5 text-center font-semibold text-navy">{m}</div>)}</Reveal>
        </div>
      </section>
    </>
  );
}
