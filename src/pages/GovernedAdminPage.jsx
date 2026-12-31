import Reveal from '../components/Reveal';
import { PageHero, CTA, SectionHead, Check } from '../components/UI';
import { Icon } from '../components/Icon';
import { ChangeFlow } from '../components/PdiMotion';
import { CHANGE_FLOW, TRUST, PILOT_CTA } from '../data/content';

const SCOPE = ['Intune configuration and compliance policies', 'Group and policy assignments', 'Conditional Access changes', 'App protection and application assignments', 'Cloud desktop provisioning and assignment', 'Connectivity profiles for Model C'];

export default function GovernedAdminPage() {
  return (
    <>
      <PageHero eyebrow="Governed administration" title="No change without your approval." lede="NativePilot puts material Intune and Entra ID changes through a governed flow: request, scope, preview, approve, deploy and verify. Administrators propose. Your approvers decide. The ledger remembers.">
        <CTA to="/pilot">{PILOT_CTA}</CTA><CTA to="#flow" variant="ghost">See the flow</CTA>
      </PageHero>
      <section id="flow" className="hex-grid-light bg-paper py-24"><div className="shell"><SectionHead center eyebrow="The change flow" title="Six steps from request to evidence." lede="An illustrative change moving through NativePilot. Hover or select any step." /><div className="mt-14"><ChangeFlow /></div></div></section>
      <section className="bg-white py-24"><div className="shell">
        <SectionHead center eyebrow="Step by step" title="Who does what, and what is recorded." />
        <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{CHANGE_FLOW.map((s, i) => <Reveal as="li" key={s.key} delay={(i % 3) * 100} className="card card-hover"><div className="flex items-center justify-between"><span className="chip bg-navy/5 text-navy">{s.actor}</span><span className="numeral !text-4xl">0{i + 1}</span></div><h3 className="mt-4 text-lg font-bold text-navy">{s.title}</h3><p className="mt-1.5 text-sm leading-relaxed text-mist">{s.body}</p><p className="mt-4 flex items-start gap-2 border-t border-navy/10 pt-3 text-xs text-ink"><Icon name="doc" className="h-4 w-4 shrink-0 text-gold-600" />{s.record}</p></Reveal>)}</ol>
      </div></section>
      <section className="relative overflow-hidden bg-navy-950 py-24 text-white"><div className="hex-grid absolute inset-0" aria-hidden="true" /><div className="shell relative grid gap-12 lg:grid-cols-2">
        <div><SectionHead dark eyebrow="In scope" title="The changes that matter most." lede="The exact catalogue of governed change types is agreed for your tenant during onboarding." /><Reveal delay={100}><ul className="mt-8 space-y-3">{SCOPE.map((x) => <Check key={x} dark>{x}</Check>)}</ul></Reveal></div>
        <div className="grid gap-4 sm:grid-cols-2">{TRUST.map((t, i) => <Reveal key={t.title} delay={i * 80} className="glass"><p className="font-bold">{t.title}</p><p className="mt-1.5 text-sm text-slate-300">{t.body}</p></Reveal>)}</div>
      </div></section>
    </>
  );
}
