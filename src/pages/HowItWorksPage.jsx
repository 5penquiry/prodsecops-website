import Reveal from '../components/Reveal';
import { PageHero, CTA, SectionHead, Check } from '../components/UI';
import { Icon } from '../components/Icon';
import { SixSteps, OperatingOrbit, PilotJourney } from '../components/Signature';
import { SERVERLESS_POINTS, PILOT_CTA } from '../data/content';

const LAYERS = [
  ['Business outcome', 'Run securely without building separate IT and security teams.', 'layers'],
  ['Operated workspace', 'Workspace, IT operations, secure operations and assurance, run by V Pilot.', 'desk'],
  ['Serverless zero-trust core', 'Identity, managed devices, approved applications and data controls.', 'cloud'],
  ['Operational evidence', 'Records for the agreed scope, reviewable by leadership and assessors.', 'doc'],
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero eyebrow="How zPilot works" title="Secure the work where it happens." lede="For suitable workloads, zPilot Cloud applies security controls directly across identity, managed device, applications and business data, then V Pilot operates them continuously.">
        <CTA to="/pilot">{PILOT_CTA}</CTA>
      </PageHero>
      <section className="bg-white py-20">
        <div className="shell">
          <SectionHead center eyebrow="Four layers" title="From business outcome to evidence." />
          <ol className="mt-12 grid gap-5 md:grid-cols-4">
            {LAYERS.map(([t, b, ic], i) => (
              <Reveal as="li" key={t} delay={i * 100} className="card card-hover">
                <div className="flex items-center justify-between"><span className="icon-tile"><Icon name={ic} className="h-5 w-5" /></span><span className="numeral !text-4xl">0{i + 1}</span></div>
                <h3 className="mt-4 font-bold text-navy">{t}</h3><p className="mt-1.5 text-sm text-mist">{b}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
      <section id="steps" className="relative overflow-hidden bg-navy-950 py-24 text-white">
        <div className="hex-grid absolute inset-0" aria-hidden="true" />
        <div className="shell relative"><SectionHead dark center eyebrow="Six steps" title="Verify. Trust. Control. Protect. Operate. Evidence." /><div className="mt-16"><SixSteps /></div></div>
      </section>
      <section className="bg-white py-24"><div className="shell"><SectionHead center eyebrow="Who operates it" title="One team accountable for the workspace." /><div className="mt-14"><OperatingOrbit /></div></div></section>
      <section id="serverless" className="hex-grid-light bg-paper py-24">
        <div className="shell grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHead eyebrow="Serverless by design" title="A leaner core for cloud-first businesses." lede="Native cloud capabilities come first. Additional tools are added only where the risk and operating requirement justify them." />
            <Reveal delay={100}><ul className="mt-8 space-y-3 text-ink">{SERVERLESS_POINTS.map((p) => <Check key={p}>{p}</Check>)}</ul></Reveal>
          </div>
          <Reveal delay={150} className="card !p-8">
            <h3 className="text-xl font-bold text-navy">Reducing server or VDI dependence</h3>
            <p className="mt-3 leading-relaxed text-mist">For suitable workloads, zPilot Cloud can apply the required access, device, software and data controls directly to managed native devices. Whether this reduces or replaces VDI is decided through a workload and risk assessment, and the decision is recorded.</p>
            <p className="mt-4 text-sm text-mist">Server, hybrid and complex production estates are served by <span className="font-semibold text-navy">PUDICA Autonomy</span>.</p>
          </Reveal>
        </div>
      </section>
      <section className="bg-white py-24"><div className="shell"><SectionHead center eyebrow="Getting started" title="The pilot journey." /><div className="mt-16"><PilotJourney compact /></div></div></section>
    </>
  );
}
