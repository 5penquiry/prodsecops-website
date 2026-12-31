import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { PageHero, SectionHead, Footnote, CTA } from '../components/UI';
import { Icon } from '../components/Icon';
import { RESPONSIBILITY, RESPONSIBILITY_LINE, ASSURANCE_USES } from '../data/content';

const STDS = [
  ['Change management', 'Every material Intune and Entra ID change carries a request, an impact preview, a named approval, a bounded deployment and a verification record.', 'Approval records show who decided; they do not transfer risk ownership to V Pilot.', 'flow'],
  ['India DPDP Act, 2023', 'NativePilot applies agreed technical and operational safeguards to identities, devices and desktops in scope.', 'You remain the Data Fiduciary and accountable under the Act.', 'lock'],
  ['ISO/IEC 27001', 'Access control, change management and operations records from NativePilot can support ISO/IEC 27001-based management processes.', 'Certificates are issued only by accredited certification bodies.', 'doc'],
  ['Zero trust', 'NativePilot applies zero-trust principles: verify the person, trust the device, grant least access, record the change.', 'Zero trust is an approach, not a certificate, and a VPN alone does not provide it.', 'shield'],
];
export default function AssurancePage() {
  return (
    <>
      <PageHero eyebrow="Assurance" title="Evidence should come from operations, not an audit scramble." lede="NativePilot records requests, approvals, deployments and verifications as work happens, so leadership, customers and assessors can see what is controlled and who decided." />
      <section className="bg-white py-20"><div className="shell">
        <SectionHead center eyebrow="What operational records support" title="Evidence you can use." />
        <Reveal className="mt-10 flex flex-wrap justify-center gap-2">{ASSURANCE_USES.map((u) => <span key={u} className="chip bg-navy/5 text-navy">{u}</span>)}</Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-2">{STDS.map(([t, b, n, ic], i) => <Reveal key={t} delay={i * 100} className="card card-hover !p-8"><span className="icon-tile"><Icon name={ic} className="h-5 w-5" /></span><h2 className="mt-4 text-xl font-bold text-navy">{t}</h2><p className="mt-2 leading-relaxed text-ink">{b}</p><p className="mt-4 border-t border-navy/10 pt-3 text-xs text-mist">{n}</p></Reveal>)}</div>
        <Footnote>Compliance with any law or standard depends on your organisation's own policies, decisions and scope. V Pilot operates and records the controls within the agreed service scope.</Footnote></div></section>
      <section id="responsibility" className="hex-grid-light bg-paper py-24"><div className="shell grid gap-14 lg:grid-cols-[1fr_1.3fr]">
        <div><SectionHead eyebrow="Responsibility model" title="V Pilot operates. You stay in charge." /><Reveal delay={100} className="responsibility mt-8"><p className="font-semibold leading-relaxed text-navy">{RESPONSIBILITY_LINE}</p></Reveal></div>
        <Reveal className="overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-soft"><table className="w-full text-sm"><caption className="sr-only">Who operates and who owns each activity</caption><thead className="bg-navy text-left text-white"><tr><th className="px-5 py-3">Activity</th><th className="px-5 py-3 text-center">V Pilot</th><th className="px-5 py-3 text-center">You</th></tr></thead><tbody>{RESPONSIBILITY.map(([a, v, y], i) => <tr key={a} className={i % 2 ? 'bg-cloud/50' : ''}><td className="px-5 py-3">{a}</td><td className="px-5 py-3 text-center font-semibold text-zgreen">{v && 'Operates'}</td><td className="px-5 py-3 text-center font-semibold text-gold">{y && 'Owns'}</td></tr>)}</tbody></table></Reveal></div></section>
      <section className="bg-white py-20"><div className="shell grid gap-6 md:grid-cols-2">{[['Trust centre', 'How NativePilot protects workspaces and changes.', '/trust'], ['Privacy notice', 'How we handle personal data under the DPDP Act, 2023.', '/privacy']].map(([t, b, to]) => <Reveal key={t}><Link to={to} className="card card-hover block h-full !p-8"><h2 className="text-xl font-bold text-navy">{t}</h2><p className="mt-2 text-mist">{b}</p></Link></Reveal>)}</div><div className="shell mt-10"><CTA to="/contact">Discuss assurance</CTA></div></section>
    </>
  );
}
