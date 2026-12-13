import { Link } from 'react-router-dom';
import Logo from './Logo';
import { CTA } from './UI';
import Social from './Social';
import { PROMISE, DESCRIPTOR, CONSOLE_URL, COMPANY, CONTACT_EMAIL, SUPPORT_EMAIL } from '../data/content';

const COLS = [
  { title: 'Packages', links: [['zPilot Managed', '/plans#managed'], ['zPilot Governed', '/plans#governed'], ['zPilot Assured', '/plans#assured'], ['Find your package', '/plans#selector'], ['Compare packages', '/plans#compare']] },
  { title: 'Solutions', links: [['Outsource my IT', '/solutions/outsource-my-it'], ['Secure my devices', '/solutions/secure-my-devices'], ['Meet DPDP obligations', '/solutions/meet-dpdp-obligations'], ['Prepare for ISO/IEC 27001', '/solutions/prepare-for-iso-27001'], ['Secure my applications', '/solutions/secure-my-applications']] },
  { title: 'zPilot Cloud', links: [['What it is', '/zpilot-cloud'], ['Why the name', '/zpilot-cloud#name'], ['Zero-trust endpoint', '/zpilot-cloud#endpoint'], ['Onboarding', '/zpilot-cloud/onboarding'], ['Services', '/services']] },
  { title: 'Trust', links: [['Trust centre', '/trust'], ['Privacy & DPDP', '/privacy'], ['Assurance', '/assurance'], ['Responsibility model', '/assurance#responsibility'], ['Contact', '/contact']] },
];
const LEGAL = [['Privacy', '/privacy'], ['Terms of use', '/terms'], ['Cookies', '/cookies'], ['Trust centre', '/trust'], ['Grievance redressal', '/privacy#grievance']];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-slate-300">
      <div className="hex-grid absolute inset-0 opacity-60" aria-hidden="true" />

      {/* Closing band */}
      <div className="relative border-b border-white/10">
        <div className="shell flex flex-col items-start justify-between gap-8 py-16 lg:flex-row lg:items-center">
          <div><p className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{PROMISE}</p><p className="mt-3 text-gold">{DESCRIPTOR}</p></div>
          <div className="flex flex-wrap gap-3"><CTA to="/contact">Start with a pilot</CTA><CTA to="/plans#selector" variant="ghost">Find your package</CTA></div>
        </div>
      </div>

      {/* Link columns */}
      <div className="shell relative grid gap-12 py-16 lg:grid-cols-[1.35fr_repeat(4,1fr)]">
        <div>
          <Logo reversed />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-slate-400">V Pilot's managed zero-trust workspace for organisations of 10 to 300 people: workspace, IT support, cyber operations and compliance operations in one package.</p>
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

      {/* Family */}
      <div className="relative border-t border-white/10">
        <div className="shell grid gap-6 py-10 sm:grid-cols-3">
          {[['V Pilot Cyber Solutions LLP', 'The provider of zPilot Cloud. Your cybersecurity operating partner.', 'https://vpilot.org'], ['PUDICA Autonomy', 'Integrated security operations, proven before production.', 'https://pudica.io'], ['5Pilot Govern', 'GRC as a Service behind zPilot compliance operations.', 'https://5pilot.com']].map(([n, l, h]) => (
            <a key={n} href={h} className="group rounded-2xl border border-white/10 p-5 transition hover:border-gold/50 hover:bg-white/5"><p className="font-semibold text-white group-hover:text-gold">{n}</p><p className="mt-1 text-sm text-slate-400">{l}</p></a>
          ))}
        </div>
      </div>

      {/* Copyright and legal */}
      <div className="relative border-t border-white/10 bg-black/20">
        <div className="shell flex flex-col gap-5 py-7 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm text-slate-200">
              &copy; {year} <span className="font-semibold text-white">{COMPANY}</span>. All rights reserved.
            </p>
          </div>
          <nav aria-label="Legal" className="flex flex-wrap items-center gap-x-1 gap-y-2 text-xs text-slate-400">
            {LEGAL.map(([l, to], i) => (
              <span key={l} className="flex items-center">
                {i > 0 && <span className="mx-2 h-3 w-px bg-white/15" aria-hidden="true" />}
                <Link to={to} className="link-underline hover:text-white">{l}</Link>
              </span>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
