import { Link } from 'react-router-dom';
import Reveal from './Reveal';
import { PageHero } from './UI';
import { LEGAL_UPDATED } from '../data/content';

const LEGAL_NAV = [['Privacy notice', '/privacy'], ['Trust centre', '/trust'], ['Terms of use', '/terms'], ['Cookie notice', '/cookies']];
export default function LegalLayout({ eyebrow, title, lede, sections, children }) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} lede={lede} />
      <section className="bg-white py-20">
        <div className="shell grid gap-12 lg:grid-cols-[260px_1fr]">
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-mist">On this page</p>
            <ul className="mt-4 space-y-2 border-l border-navy/10 text-sm">{sections.map(([id, label]) => <li key={id}><a href={`#${id}`} className="-ml-px block border-l-2 border-transparent pl-4 text-ink transition hover:border-gold hover:text-navy">{label}</a></li>)}</ul>
            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-mist">Trust and legal</p>
            <ul className="mt-3 space-y-2 text-sm">{LEGAL_NAV.map(([l, to]) => <li key={to}><Link to={to} className="text-navy hover:text-gold">{l}</Link></li>)}</ul>
            <p className="mt-8 text-xs text-mist">Last updated: {LEGAL_UPDATED}</p>
          </aside>
          <Reveal className="prose-legal max-w-3xl">{children}</Reveal>
        </div>
      </section>
    </>
  );
}
