import Reveal from '../components/Reveal';
import { PageHero, CTA, SectionHead, GovBundle } from '../components/UI';
import { Icon } from '../components/Motifs';
import { SERVICES } from '../data/content';

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Services" title="Everything V Pilot runs for you." lede="Workspace, IT support, cyber operations and compliance operations from one integrated V Pilot team, with governance recorded in 5Pilot Govern."><CTA to="/contact">Talk to an expert</CTA></PageHero>
      <section className="bg-white py-24"><div className="shell"><Reveal className="mb-10"><GovBundle /></Reveal>
        <div className="grid gap-6 lg:grid-cols-2">{SERVICES.map((s, i) => <Reveal key={s.id} id={s.id} delay={(i % 2) * 80} className="card card-hover grid gap-5 p-7 sm:grid-cols-[auto_1fr]"><span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-gold"><Icon name={s.icon} className="h-6 w-6" /></span><div><h2 className="text-xl font-bold text-navy">{s.title}</h2><p className="mt-2 leading-relaxed text-mist">{s.body}</p></div></Reveal>)}</div></div></section>
      <section className="hex-grid-light bg-paper py-20"><div className="shell"><SectionHead center eyebrow="Cadence" title="One team, one rhythm." />
        <div className="mt-12 grid gap-5 md:grid-cols-3">{[['Daily', 'Device compliance and service desk'], ['Monthly', 'Operations report: patches, changes, incidents'], ['Quarterly', 'Risk, privacy and vendor review (Governed and Assured)']].map(([t, b], i) => <Reveal key={t} delay={i * 100} className="card text-center"><p className="text-3xl font-extrabold text-navy">{t}</p><p className="mt-2 text-mist">{b}</p></Reveal>)}</div></div></section>
    </>
  );
}
