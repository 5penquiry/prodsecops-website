import Reveal from '../components/Reveal';
import { PageHero, CTA, SectionHead, Check } from '../components/UI';
import { Icon } from '../components/Icon';
import { ScopeLens } from '../components/PdiMotion';
import { DELIVERY_POINTS, SCOPE_ARTEFACTS, PILOT_CTA } from '../data/content';

const WHO = [
  ['IT services and BPO providers', 'Dedicated delivery teams serving several clients from shared offices.', 'layers'],
  ['Software and engineering partners', 'Developers who need client systems without client data on their laptops.', 'apps'],
  ['Enterprises with outsourced teams', 'Clients who want approvals and evidence over the provider staff serving them.', 'building'],
];

export default function DeliveryTeamsPage() {
  return (
    <>
      <PageHero eyebrow="Customer-scoped delivery" title="One delivery team. Every customer kept separate." lede="When Company X staff serve Customer ABC, they should receive Customer ABC's desktop, policies, approvals, dashboard and evidence, and nothing belonging to anyone else. NativePilot makes that the default.">
        <CTA to="/pilot">{PILOT_CTA}</CTA><CTA to="#scope" variant="ghost">See the scope lens</CTA>
      </PageHero>
      <section id="scope" className="bg-white py-24"><div className="shell"><SectionHead center eyebrow="Scope lens" title="Select a customer. See only what is theirs." /><div className="mt-14"><ScopeLens /></div></div></section>
      <section className="hex-grid-light bg-paper py-24"><div className="shell grid gap-12 lg:grid-cols-2">
        <div><SectionHead eyebrow="Guarantees we design for" title="Separation is a configuration, not a promise." /><Reveal delay={100}><ul className="mt-8 space-y-3 text-ink">{DELIVERY_POINTS.map((p) => <Check key={p}>{p}</Check>)}</ul></Reveal></div>
        <div className="grid gap-4 sm:grid-cols-2">{SCOPE_ARTEFACTS.map((a, i) => <Reveal key={a.key} delay={i * 90} className="card card-hover"><span className="icon-tile"><Icon name={a.icon} className="h-5 w-5" /></span><p className="mt-4 font-bold text-navy">{a.title}</p><p className="mt-1 text-sm text-mist">Created per customer workspace and visible only inside it.</p></Reveal>)}</div>
      </div></section>
      <section className="bg-white py-24"><div className="shell"><SectionHead center eyebrow="Who it is for" title="Built for people who deliver for others." />
        <div className="mt-12 grid gap-5 md:grid-cols-3">{WHO.map(([t, b, ic], i) => <Reveal key={t} delay={i * 100} className="card card-hover"><span className="icon-tile"><Icon name={ic} className="h-5 w-5" /></span><h3 className="mt-4 text-lg font-bold text-navy">{t}</h3><p className="mt-1.5 text-sm text-mist">{b}</p></Reveal>)}</div>
        <div className="mt-12 text-center"><CTA to="/solutions/serve-customers-securely" variant="outline">Serve customers from scoped desktops</CTA></div>
      </div></section>
    </>
  );
}
