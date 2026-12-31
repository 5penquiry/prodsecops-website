import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo, { Emblem } from './Logo';
import Icon from './Icon';
import { NAV, CONSOLE_URL } from '../data/content';

function Chevron({ open }) {
  return <svg viewBox="0 0 20 20" className={`h-3 w-3 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} aria-hidden="true"><path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>;
}
function MegaPanel({ item, open }) {
  let n = 0;
  return (
    <div className={`mega absolute inset-x-0 top-full mx-auto w-[min(1120px,calc(100vw-40px))] pt-2 ${open ? 'open' : ''}`} role="region" aria-label={`${item.label} menu`}>
      <div className="overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-navy/10">
        <div className="grid grid-cols-[280px_1fr_300px]">
          <div className="hex-grid relative overflow-hidden bg-navy p-8 text-white">
            <Emblem reversed className="absolute -bottom-10 -right-10 h-44 w-44 opacity-10" />
            <p className="eyebrow">{item.label}</p>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-200">{item.intro}</p>
            <Link to={item.to} className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-gold-300">Explore<Icon name="arrow" className="h-4 w-4" /></Link>
          </div>
          <div className="grid grid-cols-2 gap-x-4 p-6">
            {item.columns.map((col) => (
              <div key={col.title}>
                <p className="px-3 text-[11px] font-bold uppercase tracking-[0.18em] text-mist">{col.title}</p>
                <ul className="mt-3 space-y-1">
                  {col.items.map((sub) => { n += 1; return (
                    <li key={sub.label} className="mega-link" style={{ '--d': `${n * 40}ms` }}>
                      <Link to={sub.to} className="group flex gap-3 rounded-xl px-3 py-3 transition hover:bg-cloud">
                        <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cloud text-navy transition group-hover:bg-navy group-hover:text-gold"><Icon name={sub.icon} className="h-[18px] w-[18px]" /></span>
                        <span><span className="block text-[15px] font-semibold text-navy">{sub.label}</span><span className="mt-0.5 block text-xs leading-relaxed text-mist">{sub.desc}</span></span>
                      </Link>
                    </li>); })}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-l border-navy/10 bg-paper p-6">
            <div className="card flex h-full flex-col">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold">{item.feature.kicker}</p>
              <p className="mt-3 text-xl font-bold leading-snug text-navy">{item.feature.title}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-mist">{item.feature.body}</p>
              <Link to={item.feature.to} className="btn-navy mt-6 !py-2.5">{item.feature.cta}<Icon name="arrow" className="h-4 w-4" /></Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default function Header() {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobile, setMobile] = useState(false);
  const [mobileSection, setMobileSection] = useState(null);
  const location = useLocation();
  const navRef = useRef(null);
  const closeTimer = useRef(null);
  useEffect(() => { setOpenMenu(null); setMobile(false); }, [location.pathname, location.hash]);
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { setOpenMenu(null); setMobile(false); } };
    const onClick = (e) => { if (navRef.current && !navRef.current.contains(e.target)) setOpenMenu(null); };
    document.addEventListener('keydown', onKey); document.addEventListener('mousedown', onClick);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick); };
  }, []);
  const enter = (label) => { clearTimeout(closeTimer.current); setOpenMenu(label); };
  const leave = () => { closeTimer.current = setTimeout(() => setOpenMenu(null), 160); };
  const isActive = (to) => to !== '/' && (location.pathname === to || location.pathname.startsWith(`${to}/`));
  const navCls = 'nav-item flex items-center gap-1 whitespace-nowrap rounded-lg px-3 py-2 text-[11.5px] font-bold uppercase tracking-[0.1em] text-navy/90 transition hover:text-navy';
  return (
    <header className="fixed inset-x-0 top-0 z-50" ref={navRef}>
      <div className="hidden bg-navy-950 text-[11px] text-slate-400 md:block">
        <div className="shell flex h-7 items-center justify-between gap-5">
          <p className="truncate"><span className="font-semibold text-gold-300">NativePilot</span> · Piloted Desktop Infrastructure · the Workspace &amp; Identity domain of <a href="https://pudica.io" className="link-underline text-slate-300 hover:text-white">PUDICA Autonomy</a> · <Link to="/dpdp-protection" className="link-underline text-slate-300 hover:text-white">DPDP-ready</Link></p>
          <div className="flex shrink-0 items-center gap-5">
            <a href="https://5pilot.com" className="link-underline hover:text-white">5pilot.com</a>
            <a href="https://prodsecops.com" className="link-underline hover:text-white">prodsecops.com</a>
            <a href="https://vpilot.org" className="link-underline hover:text-white">vpilot.org</a>
          </div>
        </div>
      </div>
      <nav aria-label="Main" className="nav-metal">
        <div className="shell relative flex h-[76px] items-center gap-4">
          <Logo />
          <ul className="ml-auto hidden items-center gap-0.5 lg:flex">
            {NAV.map((item) => (
              <li key={item.label} onMouseEnter={() => enter(item.label)} onMouseLeave={leave}>
                <button type="button" aria-expanded={openMenu === item.label} aria-haspopup="true" onClick={() => setOpenMenu(openMenu === item.label ? null : item.label)} className={`${navCls} ${openMenu === item.label ? 'is-open' : ''} ${isActive(item.to) ? 'is-active' : ''}`}>{item.label}<Chevron open={openMenu === item.label} /></button>
                <MegaPanel item={item} open={openMenu === item.label} />
              </li>
            ))}
          </ul>
          <div className="hidden items-center gap-2.5 border-l border-navy/10 pl-4 lg:flex">
            <a href={CONSOLE_URL} className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-navy/20 bg-white/70 px-3.5 py-2 text-[11.5px] font-bold uppercase tracking-[0.1em] text-navy shadow-sm transition hover:border-navy hover:bg-white"><Icon name="lock" className="h-3.5 w-3.5" />Sign in</a>
            <Link to="/pilot" className="btn-gold whitespace-nowrap !rounded-lg !px-4 !py-2 text-[11.5px] uppercase tracking-[0.1em]">Book a pilot</Link>
          </div>
          <button type="button" className="ml-auto rounded-lg p-2 text-navy lg:hidden" aria-label={mobile ? 'Close menu' : 'Open menu'} aria-expanded={mobile} onClick={() => setMobile(!mobile)}>
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">{mobile ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
          </button>
        </div>
        <div className={`overflow-hidden transition-[max-height] duration-500 lg:hidden ${mobile ? 'max-h-[80vh] overflow-y-auto' : 'max-h-0'}`}>
          <div className="shell pb-6">
            {NAV.map((item) => (
              <div key={item.label} className="border-b border-navy/10">
                <button type="button" className="flex w-full items-center justify-between py-4 text-left text-xs font-bold uppercase tracking-[0.1em] text-navy" aria-expanded={mobileSection === item.label} onClick={() => setMobileSection(mobileSection === item.label ? null : item.label)}>{item.label}<Chevron open={mobileSection === item.label} /></button>
                {mobileSection === item.label && <ul className="pb-3">{item.columns.flatMap((c) => c.items).map((sub) => <li key={sub.label}><Link to={sub.to} className="block py-2 pl-3 text-sm text-ink">{sub.label}</Link></li>)}</ul>}
              </div>
            ))}
            <div className="mt-5 flex gap-3"><a href={CONSOLE_URL} className="btn-outline flex-1">Sign in</a><Link to="/pilot" className="btn-gold flex-1">Book a pilot</Link></div>
          </div>
        </div>
      </nav>
    </header>
  );
}
