import Reveal from '../components/Reveal';
import { PageHero, CTA, SectionHead, Footnote } from '../components/UI';
import { PlanCards, BandStrip, PlanSelector, PlanMatrix } from '../components/Plans';
import FAQ from '../components/FAQ';
import { PILOT_CTA, PRICING_SIGNAL } from '../data/content';

export default function PackagesPage() {
  return (
    <>
      <PageHero eyebrow="Packages & pricing" title="Start with secure operations. Add governance when you need it." lede="Three packages, each operated by V Pilot on the same managed secure workspace. Most organisations begin with a secure workspace pilot.">
        <CTA to="/pilot">{PILOT_CTA}</CTA><CTA to="/packages#selector" variant="ghost">Find your package</CTA>
      </PageHero>
      <section className="bg-white py-24"><div className="shell"><SectionHead center eyebrow="Three packages" title="Managed. Governed. Assured." /><div className="mt-14"><PlanCards /></div>
        <Reveal className="mt-10 rounded-2xl bg-cloud px-6 py-5 text-center"><p className="font-semibold text-navy">{PRICING_SIGNAL}</p></Reveal></div></section>
      <section className="hex-grid-light bg-paper py-24"><div className="shell"><SectionHead center eyebrow="Sized to you" title="From 10 to 300 people." /><Reveal className="mt-12"><BandStrip /></Reveal><Reveal className="mt-16"><PlanSelector /></Reveal></div></section>
      <section className="bg-white py-24"><div className="shell"><SectionHead center eyebrow="Compare" title="Everything included, side by side." /><Reveal className="mt-12"><PlanMatrix /></Reveal>
        <Footnote>Package contents, cloud subscriptions and service levels are confirmed in your proposal. "Add-on" items carry an additional fee. V Pilot operates the agreed service scope; compliance with any law or standard depends on your organisation's own policies, decisions and scope. Certificates are issued only by accredited, independent certification bodies.</Footnote></div></section>
      <FAQ />
    </>
  );
}
