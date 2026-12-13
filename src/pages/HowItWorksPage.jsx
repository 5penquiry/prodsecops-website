import Reveal from '../components/Reveal';
import { PageHero, CTA, SectionHead } from '../components/UI';
import { StageFlow } from '../components/Motifs';
import { ONBOARDING } from '../data/content';

const DETAIL = [
  ['People, devices and applications reviewed', 'Personal data and obligations mapped', 'Package and size confirmed'],
  ['Workspace set up on the zero-trust core', 'Microsoft subscriptions confirmed', 'Existing devices prepared'],
  ['Pilot group moved first', 'Everything tested before everyone moves', 'Feedback acted on'],
  ['Day-to-day operations by V Pilot', 'One service desk', 'Monthly operations report'],
];
export default function HowItWorksPage() {
  return (
    <>
      <PageHero eyebrow="Onboarding" title="Assess. Set up. Prove. Pilot." lede="V Pilot sets up your workspace, proves it with a pilot group, then moves the rest of your organisation across, without stopping the business."><CTA to="/contact">Start with a pilot</CTA></PageHero>
      <section className="relative overflow-hidden bg-navy-950 pb-24 pt-20 text-white"><div className="hex-grid absolute inset-0" aria-hidden="true" /><div className="shell relative"><Reveal><StageFlow /></Reveal></div></section>
      <section className="bg-white py-24"><div className="shell"><SectionHead eyebrow="Stage by stage" title="What happens in each stage" />
        <ol className="relative mt-14 space-y-6 border-l-2 border-gold/30 pl-8">{ONBOARDING.map((s, i) => <Reveal as="li" key={s.n} delay={i * 80} className="relative"><span className="absolute -left-[45px] top-1 flex h-8 w-8 items-center justify-center rounded-full bg-navy text-xs font-bold text-white ring-4 ring-white">{s.n}</span><div className="card"><h3 className="text-xl font-bold text-navy">{s.title}</h3><p className="mt-2 text-mist">{s.body}</p><ul className="mt-4 grid gap-2 text-sm text-ink sm:grid-cols-3">{DETAIL[i].map((d) => <li key={d} className="rounded-lg bg-cloud px-3 py-2">{d}</li>)}</ul></div></Reveal>)}</ol>
      </div></section>
    </>
  );
}
