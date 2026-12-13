import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { PageHero, SectionHead, Footnote, CTA } from '../components/UI';
import { RESPONSIBILITY } from '../data/content';

const LEVELS = [
  ['Evidence-ready', 'Every control V Pilot operates produces audit-ready evidence.', 'All packages'],
  ['ISO/IEC 27001-based operations', 'Risk, change, incidents, BIA, privacy and vendors run as a management system in 5Pilot Govern.', 'Governed and Assured'],
  ['DPDP privacy operations', 'Data inventory, consent support, rights requests and breach response aligned with the DPDP Act, 2023.', 'Governed and Assured'],
  ['Audit & certification support', 'Evidence packs, support with your certification body, and readiness as a value-added service.', 'Value-added'],
];
export default function AssurancePage() {
  return (
    <>
      <PageHero eyebrow="Assurance" title="Confidence your customers can verify." lede="V Pilot turns daily operations into evidence, keeps responsibilities explicit, and supports your DPDP compliance and certification goals." />
      <section id="certification" className="bg-white py-24"><div className="shell"><SectionHead eyebrow="Standards & certification" title="Assurance that grows with your package." />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{LEVELS.map(([t, b, inc], i) => <Reveal key={t} delay={i * 100} className="card card-hover flex flex-col"><h3 className="text-lg font-bold text-navy">{t}</h3><p className="mt-2 flex-1 text-sm text-mist">{b}</p><p className="mt-4 text-xs font-semibold uppercase tracking-widest text-gold">{inc}</p></Reveal>)}</div>
        <Footnote>Certificates are issued by accredited, independent certification bodies. There is no DPDP certification; V Pilot supports your compliance.</Footnote></div></section>
      <section id="responsibility" className="hex-grid-light bg-paper py-24"><div className="shell grid gap-14 lg:grid-cols-[1fr_1.3fr]"><SectionHead eyebrow="Responsibility model" title="V Pilot operates. You stay in charge." lede="The person who requests a material change cannot approve it, and V Pilot cannot approve material changes or accept risk on your behalf." />
        <Reveal className="overflow-hidden rounded-2xl border border-navy/10 bg-white"><table className="w-full text-sm"><thead className="bg-navy text-left text-white"><tr><th className="px-5 py-3">Activity</th><th className="px-5 py-3 text-center">V Pilot</th><th className="px-5 py-3 text-center">You</th></tr></thead><tbody>{RESPONSIBILITY.map(([a, v, y], i) => <tr key={a} className={i % 2 ? 'bg-cloud/50' : ''}><td className="px-5 py-3">{a}</td><td className="px-5 py-3 text-center font-semibold text-zgreen">{v && 'Operates'}</td><td className="px-5 py-3 text-center font-semibold text-gold">{y && 'Owns'}</td></tr>)}</tbody></table></Reveal></div></section>
      <section className="bg-white py-20"><div className="shell grid gap-6 md:grid-cols-2">{[['Trust centre', 'How V Pilot protects your tenant and data.', '/trust'], ['Privacy & DPDP', 'How we handle personal data under the DPDP Act, 2023.', '/privacy']].map(([t, b, to]) => <Reveal key={t}><Link to={to} className="card card-hover block h-full p-8"><h2 className="text-xl font-bold text-navy">{t}</h2><p className="mt-2 text-mist">{b}</p></Link></Reveal>)}</div><div className="shell mt-10"><CTA to="/contact">Discuss assurance</CTA></div></section>
    </>
  );
}
