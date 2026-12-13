import { Link } from 'react-router-dom';
import Reveal from './Reveal';
import { Icon } from './Motifs';

export function SectionHead({ eyebrow, title, lede, center = false, dark = false, className = '', as = 'h2' }) {
  const H = as;
  return (
    <Reveal className={`${center ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <H className={`h-section mt-4 ${dark ? 'text-white' : 'text-navy'}`}>{title}</H>
      {lede && <p className={`mt-5 text-lg leading-relaxed ${dark ? 'text-slate-300' : 'text-mist'}`}>{lede}</p>}
    </Reveal>
  );
}
export function CTA({ to, children, variant = 'gold', className = '' }) {
  const cls = { gold: 'btn-gold', ghost: 'btn-ghost', navy: 'btn-navy', outline: 'btn-outline' }[variant];
  const content = (<>{children}<Icon name="arrow" className="h-4 w-4" /></>);
  if (to.startsWith('http') || to.startsWith('mailto:')) return <a href={to} className={`${cls} ${className}`}>{content}</a>;
  return <Link to={to} className={`${cls} ${className}`}>{content}</Link>;
}
export function Check({ children, dark = false }) {
  return <li className="flex items-start gap-3"><span className="tick mt-0.5"><Icon name="check" className="h-3.5 w-3.5" /></span><span className={dark ? 'text-slate-200' : ''}>{children}</span></li>;
}
export function GovBundle({ dark = false }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className={`text-xs font-bold uppercase tracking-[0.16em] ${dark ? 'text-gold-300' : 'text-gold'}`}>Compliance operations with 5Pilot</span>
      {['Risk', 'Privacy (DPDP)', 'Vendor assessment', 'Audit support'].map((t) => <span key={t} className={`chip ${dark ? 'bg-white/10 text-white' : 'bg-navy/5 text-navy'}`}>{t}</span>)}
    </div>
  );
}
export function PageHero({ eyebrow, title, lede, children }) {
  return (
    <section className="relative overflow-hidden bg-navy-950 pb-20 pt-[160px] text-white">
      <div className="hex-grid absolute inset-0" aria-hidden="true" />
      <div className="halo -right-20 top-24 h-72 w-72 bg-gold/30" aria-hidden="true" />
      <div className="halo -left-20 bottom-0 h-72 w-72 bg-teal-400/25" aria-hidden="true" />
      <div className="shell relative">
        <Reveal className="max-w-3xl">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 className="h-display mt-5">{title}</h1>
          {lede && <p className="mt-6 text-lg leading-relaxed text-slate-300 sm:text-xl">{lede}</p>}
          {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
        </Reveal>
      </div>
    </section>
  );
}
export function Footnote({ children, dark = false }) {
  return <p className={`mt-8 text-xs leading-relaxed ${dark ? 'text-slate-400' : 'text-mist'}`}>{children}</p>;
}
