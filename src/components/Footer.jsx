import { Link } from 'react-router-dom';
import Logo, { Emblem } from './Logo';
import { CTA } from './UI';
import Social from './Social';
import Reveal from './Reveal';
import Icon from './Icon';
import { PROMISE, DESCRIPTOR, CONSOLE_URL, COMPANY, CONTACT_EMAIL, SUPPORT_EMAIL, PILOT_CTA } from '../data/content';
import { PROVIDER, PLATFORMS } from '../data/portfolio';

const COLS = [
  { title: 'zPilot Cloud', links: [['Secure workspace pilot', '/pilot'], ['How it works', '/how-it-works'], ['Visible operations', '/#visible'], ['The V Pilot portfolio', '/#portfolio']] },
  { title: 'Packages', links: [['zPilot Managed', '/packages#managed'], ['zPilot Governed', '/packages#governed'], ['zPilot Assured', '/packages#assured'], ['Find your package', '/packages#selector'], ['Compare packages', '/packages#compare']] },
  { title: 'Solutions', links: [['Run a secure workspace', '/solutions/secure-workspace'], ['Protect business data', '/solutions/protect-business-data'], ['Reduce server and VDI dependence', '/solutions/reduce-infrastructure'], ['Meet assurance requirements', '/solutions/meet-assurance-requirements'], ['Assure your applications', '/solutions/assure-applications']] },
  { title: 'Trust', links: [['Assurance', '/assurance'], ['Responsibility model', '/assurance#responsibility'], ['Trust centre', '/trust'], ['Privacy notice', '/privacy'], ['Contact', '/contact']] },
];
const LEGAL = [['Privacy', '/privacy'], ['Terms of use', '/terms'], ['Cookies', '/cookies'], ['Trust centre', '/trust'], ['Grievance redressal', '/privacy#grievance']];
const CLOSING_LINES = ['Start with a representative workspace.', 'See how the operating model works.', 'Review the evidence.', 'Then decide how far you want to go.'];

function ClosingPanel() {
  return (
    <section className="closing-stage" aria-label="Get started">
      <div className="shell">
        <Reveal variant="reveal-scale" className="closing-panel px-8 py-12 sm:px-14 sm:py-14">
          <span className="closing-orb" aria-hidden="true" />
          <Emblem className="pointer-events-none absolute -right-6 top-1/2 hidden h-64 w-64 -translate-y-1/2 opacity-[0.09] md:block" />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <p className="eyebrow">Securely piloted</p>
              <p className="mt-3 text-3xl font-bold tracking-tight text-navy sm:text-[40px] sm:leading-[1.1]">Focus on running your business. We'll pilot the secure operations behind it.</p>
              <p className="mt-3 font-semibold text-gold-600">{PROMISE} {DESCRIPTOR}.</p>
            </div>
            <div className="lg:pr-24">
              <ol className="space-y-2 text-sm font-semibold text-navy">
                {CLOSING_LINES.map((l, i) => <li key={l} className="closing-line flex items-center gap-3" style={{ '--i': i }}><span className="flex h-6 w-6 items-center justify-center rounded-full bg-navy text-[11px] text-white">{i + 1}</span>{l}</li>)}
              </ol>
              <div className="mt-6 flex flex-wrap gap-3"><CTA to="/pilot" variant="navy">{PILOT_CTA}</CTA><CTA to="/packages" variant="goldOutline">Compare packages</CTA></div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Portfolio({ light = false }) {
  const t = light ? { h: 'text-navy', p: 'text-mist', card: 'card card-hover', tag: 'text-gold-600', name: 'text-navy', sub: 'text-ink', body: 'text-mist' } : { h: 'text-white', p: 'text-slate-400', card: 'platform-card', tag: 'text-gold-300', name: 'text-white', sub: 'text-slate-200', body: 'text-slate-400' };
  return (
    <div className="shell py-14">
      <Reveal className="flex flex-col justify-between gap-3 lg:flex-row lg:items-end">
        <div><p className="eyebrow">The V Pilot portfolio</p><p className={`mt-3 text-2xl font-bold sm:text-3xl ${t.h}`}>Different infrastructure. One accountable operating partner.</p></div>
        <p className={`max-w-md text-sm leading-relaxed ${t.p}`}>Serverless workspaces, server and hybrid estates, and governance: each with its own platform, and one team behind them.</p>
      </Reveal>
      <div className="mt-10 grid gap-5 lg:grid-cols-[0.9fr_2.6fr]">
        <Reveal>
          <a href={PROVIDER.href} className="provider-card group flex h-full flex-col">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-300">{PROVIDER.role}</span>
            <span className="mt-3 text-xl font-bold text-white">{PROVIDER.name}</span>
            <span className="mt-1 text-sm font-semibold text-gold-300">{PROVIDER.line}</span>
            <span className="mt-4 flex-1 text-sm leading-relaxed text-slate-300">{PROVIDER.body}</span>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white">vpilot.org<Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" /></span>
          </a>
        </Reveal>
        <div className="relative">
          <span className={`portfolio-rail hidden lg:block ${light ? 'light' : ''}`} aria-hidden="true" />
          <div className="grid gap-5 md:grid-cols-3">
            {PLATFORMS.map((p, i) => {
              const inner = (
                <>
                  <span className="flex items-center justify-between">
                    <span className={light ? (p.current ? 'inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-gold-300 to-gold text-navy-950' : 'icon-tile') : `platform-icon ${p.current ? 'is-current' : ''}`}><Icon name={p.icon} className="h-5 w-5" /></span>
                    {p.current ? <span className="here-badge !text-gold-600"><span className="live-dot" aria-hidden="true" />You are here</span> : <span className={`text-[11px] font-semibold ${light ? 'text-mist' : 'text-slate-500'}`}>{p.cta}</span>}
                  </span>
                  <span className={`mt-5 block text-[11px] font-bold uppercase tracking-[0.16em] ${t.tag}`}>{p.tag}</span>
                  <span className={`mt-1 block text-lg font-bold ${t.name}`}>{p.name}</span>
                  <span className={`mt-2 block text-sm font-semibold ${t.sub}`}>{p.title}</span>
                  <span className={`mt-2 block text-sm leading-relaxed ${t.body}`}>{p.body}</span>
                </>
              );
              const cls = `${t.card} ${p.current && !light ? 'is-current' : ''} ${p.current && light ? '!border-gold/60' : ''} block h-full`;
              return (
                <Reveal key={p.key} delay={120 + i * 120} className="relative h-full">
                  <span className={`rail-node hidden lg:block ${light ? 'light' : ''}`} aria-hidden="true" />
                  {p.current ? <Link to={p.href} className={cls} aria-current="page">{inner}</Link> : <a href={p.href} className={cls}>{inner}</a>}
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <>
      <ClosingPanel />
      <footer className="site-footer relative overflow-hidden bg-navy-950 text-slate-300">
        <div className="hex-grid absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="shell relative grid gap-12 py-16 lg:grid-cols-[1.35fr_repeat(4,1fr)]">
          <div>
            <Logo reversed />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-slate-400">The managed secure workspace for growing businesses, built on a serverless zero-trust core and operated by V Pilot.</p>
            <ul className="mt-6 space-y-1.5 text-sm">
              <li><a href={`mailto:${CONTACT_EMAIL}`} className="link-underline text-slate-200 hover:text-white">{CONTACT_EMAIL}</a></li>
              <li><a href={`mailto:${SUPPORT_EMAIL}`} className="link-underline text-slate-400 hover:text-white">{SUPPORT_EMAIL}</a></li>
              <li><a href={CONSOLE_URL} className="font-semibold text-gold hover:text-gold-300">Sign in to the console</a></li>
            </ul>
            <Social className="mt-6" />
          </div>
          {COLS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white">{col.title}</p>
              <ul className="mt-5 space-y-3 text-sm">{col.links.map(([l, to]) => <li key={l}><Link to={to} className="link-underline hover:text-white">{l}</Link></li>)}</ul>
            </nav>
          ))}
        </div>
        <div className="relative border-t border-white/10 bg-black/20">
          <div className="shell flex flex-col gap-5 py-7 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-sm text-slate-200">&copy; {new Date().getFullYear()} <span className="font-semibold text-white">{COMPANY}</span>. All rights reserved.</p>
            <nav aria-label="Legal" className="flex flex-wrap items-center gap-x-1 gap-y-2 text-xs text-slate-400">
              {LEGAL.map(([l, to], i) => <span key={l} className="flex items-center">{i > 0 && <span className="mx-2 h-3 w-px bg-white/15" aria-hidden="true" />}<Link to={to} className="link-underline hover:text-white">{l}</Link></span>)}
            </nav>
          </div>
        </div>
      </footer>
    </>
  );
}
