import Reveal from '../components/Reveal';
import { PageHero, CTA, SectionHead, Footnote } from '../components/UI';
import { PlanCards, BandStrip, PlanSelector, PlanMatrix } from '../components/Plans';
import FAQ from '../components/FAQ';
import { PILOT_CTA, PRICING_SIGNAL } from '../data/content';

export default function PackagesPage() {
  return (
    <>
      <PageHero eyebrow="Delivery models & pricing" title="Start with Essentials. Keep every decision." lede="Three delivery models on the same NativePilot platform. Essentials gives small businesses DPDP-ready, centrally controlled desktops; Co-Managed and Managed add more V Pilot operation. Your approvers decide on material change in every one.">
        <CTA to="/pilot">{PILOT_CTA}</CTA><CTA to="/packages#selector" variant="ghost">Find your delivery model</CTA>
      </PageHero>
      <section className="bg-white py-24"><div className="shell"><SectionHead center eyebrow="Three delivery models" title="Essentials. Co-Managed. Managed." /><div className="mt-14"><PlanCards /></div>
        <Reveal className="mt-10 rounded-2xl bg-cloud px-6 py-5 text-center"><p className="font-semibold text-navy">{PRICING_SIGNAL}</p></Reveal></div></section>
      <section className="hex-grid-light bg-paper py-24"><div className="shell"><SectionHead center eyebrow="Sized to you" title="From 10 to 300 users." /><Reveal className="mt-12"><BandStrip /></Reveal><Reveal className="mt-16"><PlanSelector /></Reveal></div></section>
      <section className="bg-white py-24"><div className="shell"><SectionHead center eyebrow="Compare" title="Everything included, side by side." /><Reveal className="mt-12"><PlanMatrix /></Reveal>
        <Footnote>Delivery scope, Microsoft licensing (for example Microsoft 365 Business Premium, Intune, Windows 365 or Azure Virtual Desktop), cloud consumption and service levels are confirmed in your proposal; Microsoft licences are not included unless stated. "Add-on" items carry an additional fee. NativePilot supports DPDP compliance; your organisation remains the Data Fiduciary, and compliance with any law or standard depends on your own policies, decisions and scope.</Footnote></div></section>
      <FAQ />
    </>
  );
}
