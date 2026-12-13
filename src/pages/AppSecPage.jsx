import Reveal from '../components/Reveal';
import { PageHero, CTA, SectionHead, Footnote } from '../components/UI';
import { PipelineGates, DevSecOpsInfinity, Icon } from '../components/Motifs';
import { APPSEC_ROWS, WAF_POINTS } from '../data/content';

export default function AppSecPage() {
  return (
    <>
      <PageHero eyebrow="AppSec Governance · zPilot Assured" title="Build securely. Run protected." lede="V Pilot operates a governed DevSecOps core for the applications you build: one security framework, a targeted level of trust per application, gates on every build and a managed WAF in production. Aligned with ISO/IEC 27034."><CTA to="/contact?plan=assured">Talk to an AppSec expert</CTA></PageHero>
      <section className="relative overflow-hidden bg-[#050d1a] py-24 text-white"><div className="hex-grid absolute inset-0" aria-hidden="true" /><div className="shell relative"><SectionHead dark center eyebrow="The DevSecOps core" title="Eight steps around one security centre." /><Reveal className="mt-12"><DevSecOpsInfinity /></Reveal></div></section>
      <section className="hex-grid-light bg-paper py-24"><div className="shell"><SectionHead eyebrow="Pipeline gates" title="Every release passes the same checks." /><Reveal className="mt-12"><PipelineGates /></Reveal></div></section>
      <section id="waf" className="relative overflow-hidden bg-navy py-24 text-white"><div className="hex-grid absolute inset-0" aria-hidden="true" /><div className="shell relative"><SectionHead dark eyebrow="Managed WAF" title="A web application firewall built and operated for your applications." /><div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{WAF_POINTS.map(([t, b], i) => <Reveal key={t} delay={i * 90} className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10"><Icon name="waf" className="h-7 w-7 text-gold" /><h3 className="mt-4 font-semibold">{t}</h3><p className="mt-2 text-sm text-slate-300">{b}</p></Reveal>)}</div></div></section>
      <section className="bg-white py-24"><div className="shell"><SectionHead eyebrow="ISO/IEC 27034 in practice" title="From framework to verified release" />
        <Reveal className="mt-12 overflow-x-auto rounded-2xl border border-navy/10"><table className="w-full min-w-[640px] text-sm"><thead className="bg-navy text-left text-white"><tr><th className="px-5 py-3">Concept</th><th className="px-5 py-3">Where it lives</th><th className="px-5 py-3">In practice</th></tr></thead><tbody>{APPSEC_ROWS.map((r, i) => <tr key={r[0]} className={i % 2 ? 'bg-cloud/50' : ''}><td className="px-5 py-3 font-semibold text-navy">{r[0]}</td><td className="px-5 py-3 text-ink">{r[1]}</td><td className="px-5 py-3 text-mist">{r[2]}</td></tr>)}</tbody></table></Reveal>
        <Footnote>ISO/IEC 27034 provides guidance rather than a certifiable requirement set; we describe AppSec Governance as aligned with it.</Footnote></div></section>
    </>
  );
}
