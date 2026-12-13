import Reveal from '../components/Reveal';
import { PageHero, CTA, SectionHead, Footnote } from '../components/UI';
import { PlanCards, BandStrip, PlanSelector, PlanMatrix } from '../components/Plans';
import FAQ from '../components/FAQ';

export default function PlansPage() {
  return (
    <>
      <PageHero eyebrow="Packages" title="The right package for your stage." lede="Choose what V Pilot runs for you on the zPilot Cloud core, sized to your people. Every package includes your workspace and one accountable V Pilot team."><CTA to="/plans#selector">Find your package</CTA><CTA to="/contact" variant="ghost">Talk to an expert</CTA></PageHero>
      <section className="bg-white py-24"><div className="shell"><SectionHead center eyebrow="Three packages" title="Managed. Governed. Assured." /><div className="mt-14"><PlanCards /></div></div></section>
      <section className="hex-grid-light bg-paper py-24"><div className="shell"><SectionHead center eyebrow="Sized to you" title="From 10 to 300 people." lede="Any package works with any size. A 40-person consultancy preparing for ISO/IEC 27001 and the DPDP Act would choose Governed · Team." /><Reveal className="mt-12"><BandStrip /></Reveal><Reveal className="mt-16"><PlanSelector /></Reveal></div></section>
      <section className="bg-white py-24"><div className="shell"><SectionHead center eyebrow="Compare" title="Everything included, side by side." /><Reveal className="mt-12"><PlanMatrix /></Reveal><Footnote>Package contents, Microsoft subscriptions and service levels are confirmed in your proposal. Add-on items carry an additional fee. Certificates are issued by accredited, independent bodies.</Footnote></div></section>
      <FAQ />
    </>
  );
}
