import Reveal from '../components/Reveal';
import { PageHero, CTA, SectionHead, Check, Footnote } from '../components/UI';
import { Icon } from '../components/Icon';
import { PrivacyCommand, DpdpTimeline } from '../components/FlightMotion';
import { DPDP_SAFEGUARDS, MODELS, PILOT_CTA } from '../data/content';

const YOU = ['Give notices and obtain consent where it is required', 'Respond to access, correction and erasure requests', 'Decide purposes and retention periods', 'Inform the Data Protection Board and affected people after a breach', 'Remain accountable as the Data Fiduciary'];

export default function DpdpPage() {
  const ess = MODELS.find((m) => m.key === 'essentials');
  return (
    <>
      <PageHero eyebrow="DPDP privacy protection" title="Privacy protection, built into every desktop." lede="For most small businesses, personal data lives on laptops, in email and in shared folders. NativePilot Essentials puts DPDP-ready safeguards on every endpoint from one console and keeps the evidence that they are working, without servers, firewall appliances or VDI.">
        <CTA to="/contact?plan=essentials">{PILOT_CTA}</CTA><CTA to="#safeguards" variant="ghost">See the safeguard map</CTA>
      </PageHero>
      <section className="hex-grid-light bg-paper py-24"><div className="shell"><SectionHead center eyebrow="One console, every endpoint" title="Map. Protect. Control. Monitor. Respond. Erase." lede="Select a stage to see what NativePilot does on every enrolled device." /><div className="mt-14"><PrivacyCommand /></div></div></section>
      <section className="bg-white py-24"><div className="shell">
        <SectionHead center eyebrow="Timeline" title="The obligations arrive in May 2027." lede="The DPDP Rules were notified in November 2025 with phased commencement. Security safeguards, breach intimation and erasure obligations for Data Fiduciaries apply eighteen months after notification." />
        <Reveal className="mt-12"><DpdpTimeline /></Reveal>
      </div></section>
      <section id="safeguards" className="relative overflow-hidden bg-navy-950 py-24 text-white"><div className="hex-grid absolute inset-0" aria-hidden="true" /><div className="shell relative">
        <SectionHead dark center eyebrow="Safeguard map" title="How endpoint controls support reasonable security safeguards." />
        <Reveal className="mt-12 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.03]">
          <table className="w-full min-w-[720px] text-sm">
            <caption className="sr-only">DPDP safeguard areas and how NativePilot supports them</caption>
            <thead><tr className="border-b border-white/10 text-left text-gold-300"><th className="px-5 py-4">Safeguard area</th><th className="px-5 py-4">What is expected</th><th className="px-5 py-4">How NativePilot supports it</th></tr></thead>
            <tbody>{DPDP_SAFEGUARDS.map(([a, b, c]) => <tr key={a} className="border-b border-white/5"><th scope="row" className="px-5 py-4 text-left font-bold text-white">{a}</th><td className="px-5 py-4 text-slate-300">{b}</td><td className="px-5 py-4 text-slate-200">{c}</td></tr>)}</tbody>
          </table>
        </Reveal>
        <Footnote dark>Safeguard areas are summarised from the DPDP Act, 2023 and DPDP Rules, 2025 for orientation only; they are not legal advice. Exact obligations depend on your organisation, the personal data you process and the applicable commencement dates. Some log-retention periods may require additional Microsoft licensing or log storage.</Footnote>
      </div></section>
      <section className="bg-white py-24"><div className="shell grid gap-6 lg:grid-cols-2">
        <Reveal className="card !p-8"><p className="eyebrow">NativePilot and V Pilot</p><h2 className="mt-3 text-2xl font-bold text-navy">{ess.name}: {ess.line}</h2><ul className="mt-6 space-y-3 text-ink">{ess.highlights.map((h) => <Check key={h}>{h}</Check>)}</ul></Reveal>
        <Reveal delay={120} className="card !p-8"><p className="eyebrow">Your organisation</p><h2 className="mt-3 text-2xl font-bold text-navy">What stays with you as Data Fiduciary</h2><ul className="mt-6 space-y-3 text-ink">{YOU.map((h) => <li key={h} className="flex items-start gap-3"><span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-600"><Icon name="identity" className="h-3 w-3" /></span>{h}</li>)}</ul></Reveal>
      </div>
      <Reveal className="shell mt-12 text-center"><CTA to="/contact?plan=essentials">Start with a privacy and endpoint baseline</CTA></Reveal></section>
    </>
  );
}
