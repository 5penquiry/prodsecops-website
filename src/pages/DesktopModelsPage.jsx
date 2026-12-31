import Reveal from '../components/Reveal';
import { PageHero, CTA, SectionHead, Footnote } from '../components/UI';
import { Icon } from '../components/Icon';
import { DesktopModels, PdiCompare, ModelCards } from '../components/PdiMotion';
import { PDI_LIMITS, PILOT_CTA } from '../data/content';

const DECIDE = [
  ['What data does this persona handle?', 'Customer records, regulated data or source code push towards Model B.', 'lock'],
  ['Do we own and manage the device?', 'Managed corporate devices suit Model A. Personal or third-party devices point to Model B.', 'devices'],
  ['Does the work depend on our data centre?', 'If yes, Model C, starting from a trusted Model A or B desktop.', 'building'],
  ['What risk will the business accept?', 'The residual risk of each model is written down and accepted by a named owner.', 'check'],
];

export default function DesktopModelsPage() {
  return (
    <>
      <PageHero eyebrow="Desktop models" title="Three honest desktop models." lede="Piloted Desktop Infrastructure starts by asking where each persona's work should execute. NativePilot offers three answers, governs all three with the same controls and states the risk each one leaves behind.">
        <CTA to="/pilot">{PILOT_CTA}</CTA><CTA to="#compare" variant="ghost">Compare the models</CTA>
      </PageHero>
      <section className="relative overflow-hidden bg-navy-950 py-24 text-white">
        <div className="hex-grid absolute inset-0" aria-hidden="true" />
        <div className="shell relative"><SectionHead dark center eyebrow="Interactive" title="Where does the work run?" lede="Select a model to see where the desktop executes, where data is processed and what the control plane governs." /><div className="mt-14"><DesktopModels /></div></div>
      </section>
      <section className="bg-white py-24"><div className="shell"><SectionHead center eyebrow="The models" title="Model A. Model B. Model C." /><div className="mt-14"><ModelCards /></div></div></section>
      <section className="hex-grid-light bg-paper py-24"><div className="shell"><SectionHead center eyebrow="Compare" title="Side by side, without the marketing." /><Reveal className="mt-12"><PdiCompare /></Reveal>
        <Footnote>Model B isolation depends on how session redirection, clipboard, drive and printing policies are configured. Model C connectivity is provided by VPN, private connectivity or customer-owned VDI; application authorisation and server controls in your data centre remain your decision. Product scope and integrations are confirmed in your proposal.</Footnote></div></section>
      <section className="bg-white py-24"><div className="shell">
        <SectionHead center eyebrow="Choosing" title="Four questions decide the model." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{DECIDE.map(([t, b, ic], i) => <Reveal key={t} delay={i * 90} className="card card-hover"><span className="icon-tile"><Icon name={ic} className="h-5 w-5" /></span><h3 className="mt-4 font-bold text-navy">{t}</h3><p className="mt-1.5 text-sm leading-relaxed text-mist">{b}</p></Reveal>)}</div>
      </div></section>
      <section id="limits" className="relative overflow-hidden bg-navy py-24 text-white"><div className="hex-grid absolute inset-0" aria-hidden="true" /><div className="shell relative">
        <SectionHead dark center eyebrow="Limits" title="What each model does not do." />
        <div className="mt-12 grid gap-5 md:grid-cols-2">{PDI_LIMITS.map(([t, b], i) => <Reveal key={t} delay={i * 90} className="glass"><p className="text-lg font-bold">{t}</p><p className="mt-2 text-slate-300">{b}</p></Reveal>)}</div>
        <div className="mt-12 text-center"><CTA to="/pilot">Map your personas in a pilot</CTA></div>
      </div></section>
    </>
  );
}
