import Reveal from '../components/Reveal';
import { PageHero, CTA, SectionHead } from '../components/UI';
import { Icon } from '../components/Icon';
import { SixSteps, OperatingOrbit, PilotJourney } from '../components/Signature';
import { DesktopModels } from '../components/PdiMotion';
import { ControlledFlight } from '../components/FlightMotion';
import { PILOT_CTA } from '../data/content';

const LAYERS = [
  ['The person', 'A verified identity and a persona that determines which desktop model fits.', 'identity'],
  ['The governed endpoint', 'An integrity-validated device or cloud desktop, with personal data protected.', 'desktop'],
  ['The approved change', 'Every material change scoped, previewed, approved and verified.', 'flow'],
  ['The evidence', 'Audit-ready records for leadership, customers, assessors and DPDP safeguards.', 'doc'],
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero eyebrow="How NativePilot works" title="From the person to the evidence." lede="NativePilot engineers native desktops into zero-trust, audit-ready, integrity-validated endpoints. It assigns each persona the right desktop model, applies Microsoft-native identity, device and privacy controls from one console, governs every change through your approval and keeps the record.">
        <CTA to="/pilot">{PILOT_CTA}</CTA><CTA to="/desktop-models" variant="ghost">The three desktop models</CTA>
      </PageHero>
      <section className="bg-white py-20"><div className="shell">
        <SectionHead center eyebrow="Four layers" title="Person. Endpoint. Change. Evidence." />
        <ol className="mt-12 grid gap-5 md:grid-cols-4">{LAYERS.map(([t, b, ic], i) => <Reveal as="li" key={t} delay={i * 100} className="card card-hover"><div className="flex items-center justify-between"><span className="icon-tile"><Icon name={ic} className="h-5 w-5" /></span><span className="numeral !text-4xl">0{i + 1}</span></div><h3 className="mt-4 font-bold text-navy">{t}</h3><p className="mt-1.5 text-sm text-mist">{b}</p></Reveal>)}</ol>
      </div></section>
      <section id="flight" className="relative overflow-hidden bg-navy-950 py-24 text-white"><div className="hex-grid absolute inset-0" aria-hidden="true" />
        <div className="shell relative"><SectionHead dark center eyebrow="The controlled-flight model" title="Secure operations, without building the airport." /><div className="mt-14"><ControlledFlight /></div></div></section>
      <section id="steps" className="relative overflow-hidden bg-navy py-24 text-white"><div className="hex-grid absolute inset-0" aria-hidden="true" />
        <div className="shell relative"><SectionHead dark center eyebrow="Six controls" title="Verify. Validate. Assign. Protect. Approve. Evidence." /><div className="mt-16"><SixSteps /></div></div></section>
      <section className="bg-white py-24"><div className="shell"><SectionHead center eyebrow="Who operates it" title="Five operating responsibilities." lede="In Essentials, V Pilot sets up and centrally watches the baseline. In Co-Managed, V Pilot engineers operate with your team. In Managed, V Pilot is your extended team." /><div className="mt-14"><OperatingOrbit /></div></div></section>
      <section id="models" className="relative overflow-hidden bg-navy-950 py-24 text-white"><div className="hex-grid absolute inset-0" aria-hidden="true" /><div className="shell relative"><SectionHead dark center eyebrow="Desktop models" title="Where the work runs." /><div className="mt-14"><DesktopModels /></div></div></section>
      <section className="bg-white py-24"><div className="shell"><SectionHead center eyebrow="Getting started" title="The desktop pilot journey." /><div className="mt-16"><PilotJourney compact /></div></div></section>
    </>
  );
}
