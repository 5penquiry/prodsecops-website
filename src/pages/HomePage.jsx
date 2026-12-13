import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { SectionHead, CTA, Check, Footnote, GovBundle } from '../components/UI';
import HeroCanopy from '../components/HeroCanopy';
import { Consolidation, StageFlow, DevSecOpsInfinity, Icon } from '../components/Motifs';
import { EndpointLifecycle } from '../components/Blocks';
import { PlanCards, BandStrip, PlanSelector } from '../components/Plans';
import FAQ from '../components/FAQ';
import { Emblem } from '../components/Logo';
import { PAINS, PACKAGE, NAME_MEANING, GOVERNANCE_POINTS, RESPONSIBILITY, PRINCIPLE, SOLUTIONS, WAF_POINTS, DIFFERENTIATORS } from '../data/content';

/* 1 ─ Hero */
function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-950 pb-20 pt-[150px] text-white lg:pt-[164px]" aria-labelledby="hero-title">
      <div className="hex-grid absolute inset-0" aria-hidden="true" />
      <div className="halo -left-24 top-40 h-80 w-80 bg-gold/20" aria-hidden="true" />
      <div className="shell relative grid items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
        <Reveal>
          <p className="eyebrow">zPilot Cloud · by V Pilot</p>
          <h1 id="hero-title" className="h-display mt-6">
            Zero trust.<br />
            <span className="bg-gradient-to-r from-gold-300 via-gold to-zgreen-300 bg-clip-text text-transparent">Securely piloted.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate-300 sm:text-xl">
            zPilot Cloud is V Pilot's managed zero-trust workspace for growing businesses. We set up a serverless, secure
            workspace on the Microsoft cloud, then our specialists run your IT support, cyber operations and compliance
            operations as one package, so your leaders can focus on the business.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <CTA to="/contact">Start with a pilot</CTA>
            <CTA to="/plans#selector" variant="ghost">Find your package</CTA>
          </div>
          <ul className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-white/10 pt-6 text-sm">
            {[['Zero trust', 'every user and device verified'], ['Serverless core', 'no servers to buy or run'], ['Piloted by V Pilot', 'one accountable team']].map(([a, b]) => (
              <li key={a}><span className="block font-bold text-white">{a}</span><span className="text-slate-400">{b}</span></li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={150} variant="reveal-scale"><HeroCanopy /></Reveal>
      </div>
    </section>
  );
}

/* 2 ─ Why the name */
function NameMeaning() {
  return (
    <section id="name" className="border-b border-navy/10 bg-white py-16" aria-labelledby="name-title">
      <div className="shell grid items-center gap-10 lg:grid-cols-[0.7fr_1.3fr]">
        <Reveal>
          <p className="eyebrow">Why zPilot Cloud</p>
          <h2 id="name-title" className="mt-4 text-3xl font-bold leading-tight text-navy">A name that says exactly what you get.</h2>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-3">
          {NAME_MEANING.map((n, i) => (
            <Reveal key={n.word} delay={i * 120} className="card card-hover">
              <p className="text-3xl font-extrabold tracking-tight text-navy">{n.letter}</p>
              <p className="mt-1 text-sm font-bold uppercase tracking-[0.14em] text-gold">{n.word}</p>
              <p className="mt-2 text-sm text-mist">{n.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 3 ─ The leader's problem (large consolidation stage) */
function Problem() {
  return (
    <section className="hex-grid-light relative overflow-hidden bg-paper py-24" aria-labelledby="problem-title">
      <div className="shell grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <Reveal>
            <p className="eyebrow">The leader's problem</p>
            <h2 id="problem-title" className="h-section mt-4 text-navy">Running a business shouldn't mean running IT.</h2>
            <p className="mt-5 text-lg leading-relaxed text-mist">
              You hire people to serve customers, not to patch laptops, chase antivirus alerts or prepare for audits. Yet every
              device is a way in, every customer asks how you protect their data, and the DPDP Act now expects you to prove it.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {PAINS.map((p, i) => (
              <Reveal key={p.title} delay={i * 90} className="card card-hover">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy/5 text-gold"><Icon name={p.icon} className="h-5 w-5" /></span>
                <p className="mt-3 font-bold text-navy">{p.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-mist">{p.body}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={300} className="mt-8 border-l-4 border-gold pl-5 font-semibold text-navy">
            zPilot Cloud replaces the patchwork with one managed package and one accountable V Pilot team.
          </Reveal>
        </div>
        <Reveal variant="reveal-scale" className="mb-28 sm:mb-0 lg:-mr-10"><Consolidation /></Reveal>
      </div>
    </section>
  );
}

/* 4 ─ The package */
function Package() {
  return (
    <section className="relative overflow-hidden bg-navy py-24 text-white" aria-labelledby="package-title">
      <div className="hex-grid absolute inset-0" aria-hidden="true" />
      <div className="shell relative grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal variant="reveal-scale" className="flex justify-center">
          <div className="rounded-[40px] bg-white/5 p-10 ring-1 ring-white/10"><Emblem reversed float animate className="h-64 w-64" /></div>
        </Reveal>
        <div>
          <Reveal>
            <p className="eyebrow">One package · one V Pilot team</p>
            <h2 id="package-title" className="h-section mt-4">Everything your workspace needs, carried by one team.</h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-300">The canopy is V Pilot's expertise. The strings are the operations we run for you. The lamp in the basket is our continuous management. The core is your secure workspace, carried safely and kept in flight.</p>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {PACKAGE.map((p, i) => (
              <Reveal key={p.key} delay={i * 100} className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10 transition hover:bg-white/10">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gold/20 text-gold-300"><Icon name={p.icon} className="h-5 w-5" /></span>
                <h3 className="mt-4 text-lg font-bold">{p.title}</h3>
                <p className="mt-1 text-sm text-slate-300">{p.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* 5 ─ Why V Pilot */
function WhyVPilot() {
  return (
    <section className="bg-white py-24" aria-labelledby="why-title">
      <div className="shell">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Why V Pilot</p>
          <h2 id="why-title" className="h-section mt-4 text-navy">An operating partner, not another tool.</h2>
          <p className="mt-5 text-lg leading-relaxed text-mist">V Pilot specialises in cyber operations. With zPilot Cloud, the same discipline that protects larger enterprises is delivered to growing businesses as a managed package.</p>
        </Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {DIFFERENTIATORS.map((d, i) => (
            <Reveal key={d.title} delay={i * 100} className="card card-hover relative overflow-hidden pt-8">
              <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold to-zgreen" aria-hidden="true" />
              <p className="text-sm font-bold text-gold">0{i + 1}</p>
              <h3 className="mt-2 text-lg font-bold text-navy">{d.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">{d.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 6 ─ Zero-trust endpoint */
function Endpoint() {
  return (
    <section id="endpoint" className="relative overflow-hidden bg-navy-950 py-24 text-white">
      <div className="hex-grid absolute inset-0" aria-hidden="true" />
      <div className="shell relative">
        <div className="grid items-end gap-10 lg:grid-cols-[1.2fr_1fr]">
          <SectionHead dark eyebrow="Zero-trust endpoint" title="Every laptop becomes a governed security control."
            lede="Devices are not trusted because they are on the network. V Pilot makes them earn access every time, by proving who is using them and that they are healthy, and keeps them that way through continuous management." />
          <Reveal delay={120} className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
            <p className="text-sm font-semibold text-gold-300">Your data stays protected</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">Business data stays in approved apps and is encrypted on every device. If a laptop is lost, access is revoked and the device can be wiped.</p>
          </Reveal>
        </div>
        <div className="mt-14"><EndpointLifecycle dark /></div>
      </div>
    </section>
  );
}

/* 7 ─ Packages + selector */
function Plans() {
  return (
    <section id="plans" className="bg-white py-24">
      <div className="shell">
        <SectionHead center eyebrow="Packages" title="Choose what V Pilot runs for you."
          lede="Three packages, each sized to your people. Every package includes your workspace on the zPilot Cloud core, operated by one V Pilot team, and you can move up at any time." />
        <div className="mt-14"><PlanCards compact /></div>
        <Reveal className="mt-10"><p className="mb-4 text-center text-sm font-semibold uppercase tracking-[0.18em] text-mist">Sized to your organisation</p><BandStrip /></Reveal>
        <Reveal className="mt-16"><PlanSelector /></Reveal>
      </div>
    </section>
  );
}

/* 8 ─ Compliance operations with 5Pilot */
function Governed() {
  return (
    <section id="governance" className="hex-grid-light bg-paper py-24">
      <div className="shell grid items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <SectionHead eyebrow="Compliance operations · Governed & Assured" title="Operations your board, auditors and customers can trust."
            lede="V Pilot runs your operations as an ISO/IEC 27001-based process in 5Pilot Govern, including privacy operations aligned with India's DPDP Act, 2023 and assessment of the vendors you depend on." />
          <Reveal className="mt-6"><GovBundle /></Reveal>
          <div className="mt-8 flex flex-wrap gap-3"><CTA to="/solutions/meet-dpdp-obligations">Meet DPDP obligations</CTA><CTA to="/solutions/prepare-for-iso-27001" variant="outline">Prepare for ISO/IEC 27001</CTA></div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {GOVERNANCE_POINTS.map(([t, b, ic], i) => (
            <Reveal key={t} delay={i * 100} className="card card-hover">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-gold"><Icon name={ic} className="h-5 w-5" /></span>
              <h3 className="mt-3 font-bold text-navy">{t}</h3><p className="mt-1 text-sm text-mist">{b}</p>
            </Reveal>
          ))}
          <Reveal delay={400} className="rounded-2xl bg-gradient-to-r from-navy to-navy-700 p-6 text-white sm:col-span-2">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-300">Value-added assurance</p>
            <p className="mt-2 font-semibold">Certification readiness and compliance support, built from the evidence your operations already produce.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* 9 ─ Onboarding */
function Onboarding() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-24 text-white">
      <div className="hex-grid absolute inset-0" aria-hidden="true" />
      <div className="shell relative">
        <SectionHead dark center eyebrow="How V Pilot onboards you" title="Assess. Set up. Prove. Pilot." lede="We set up your workspace, prove it with a pilot group, then move the rest of your organisation across, without stopping the business." />
        <Reveal className="mt-16"><StageFlow /></Reveal>
      </div>
    </section>
  );
}

/* 10 ─ AppSec Governance: premium DevSecOps infinity */
function AppSec() {
  return (
    <section id="appsec" className="relative overflow-hidden bg-[#050d1a] py-24 text-white" aria-labelledby="appsec-title">
      <div className="hex-grid absolute inset-0" aria-hidden="true" />
      <div className="halo left-[15%] top-1/3 h-96 w-96 bg-blue-600/20" aria-hidden="true" />
      <div className="halo right-[15%] top-1/3 h-96 w-96 bg-emerald-500/15" aria-hidden="true" />
      <div className="shell relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">zPilot Assured · AppSec Governance</p>
          <h2 id="appsec-title" className="h-section mt-4">Build securely. Run protected.</h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-300">For businesses that build their own applications, V Pilot operates a governed DevSecOps core aligned with ISO/IEC 27034: eight steps around one security centre, from requirements to a managed WAF in production.</p>
        </Reveal>
        <Reveal className="mt-12"><DevSecOpsInfinity /></Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-4">
          {WAF_POINTS.map(([t, b], i) => (
            <Reveal key={t} delay={i * 80} className="rounded-2xl bg-white/[0.04] p-5 ring-1 ring-white/10 transition hover:bg-white/[0.08]"><Icon name="waf" className="h-6 w-6 text-gold-300" /><h3 className="mt-3 font-semibold">{t}</h3><p className="mt-1 text-sm text-slate-400">{b}</p></Reveal>
          ))}
        </div>
        <div className="mt-10 flex justify-center gap-3"><CTA to="/solutions/secure-my-applications">Secure my applications</CTA><CTA to="/zpilot-cloud/appsec-governance" variant="ghost">How AppSec Governance works</CTA></div>
      </div>
    </section>
  );
}

/* 11 ─ Solutions */
function Solutions() {
  return (
    <section className="hex-grid-light bg-paper py-24">
      <div className="shell">
        <SectionHead center eyebrow="Solutions" title="Start from what you need." />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SOLUTIONS.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 100}>
              <Link to={`/solutions/${s.slug}`} className="card card-hover group flex h-full flex-col p-7">
                <span className="flex items-center gap-3"><span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-gold"><Icon name={s.icon} className="h-5 w-5" /></span><h3 className="text-lg font-bold text-navy">{s.menu}</h3></span>
                <p className="mt-4 flex-1 italic leading-relaxed text-mist">{s.voice}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gold">See how V Pilot helps<Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 12 ─ Responsibility */
function Responsibility() {
  return (
    <section className="bg-white py-24">
      <div className="shell grid gap-14 lg:grid-cols-[1fr_1.3fr]">
        <SectionHead eyebrow="Responsibility" title="V Pilot operates. You stay in charge." lede="V Pilot sets up and operates your zPilot Cloud workspace. You keep ownership of your tenant and data, your obligations as Data Fiduciary, and every material decision." />
        <Reveal delay={100} className="overflow-hidden rounded-2xl border border-navy/10 bg-white">
          <table className="w-full text-sm">
            <caption className="sr-only">Who operates and who owns each activity</caption>
            <thead className="bg-navy text-left text-white"><tr><th scope="col" className="px-5 py-3 font-semibold">Activity</th><th scope="col" className="px-5 py-3 text-center font-semibold">V Pilot</th><th scope="col" className="px-5 py-3 text-center font-semibold">You</th></tr></thead>
            <tbody>{RESPONSIBILITY.map(([a, v, y], i) => (
              <tr key={a} className={i % 2 ? 'bg-cloud/60' : ''}><th scope="row" className="px-5 py-3 text-left font-normal text-ink">{a}</th><td className="px-5 py-3 text-center">{v && <span className="tick mx-auto"><Icon name="check" className="h-3.5 w-3.5" /></span>}</td><td className="px-5 py-3 text-center">{y && <span className="mx-auto inline-flex h-5 w-5 items-center justify-center rounded-full bg-gold/15 text-gold"><Icon name="check" className="h-3.5 w-3.5" /></span>}</td></tr>
            ))}</tbody>
          </table>
        </Reveal>
      </div>
    </section>
  );
}

/* 13 ─ Trust */
function Trust() {
  const items = [
    ['DPDP privacy support', 'Privacy operations aligned with the Digital Personal Data Protection Act, 2023, and a clear privacy notice for this site.', 'lock', '/privacy'],
    ['Trust centre', 'Tenant isolation, separation of duties, recorded evidence and how V Pilot responds to incidents.', 'shield', '/trust'],
    ['Runs on the Microsoft cloud', 'V Pilot confirms the right Microsoft subscriptions for your package during onboarding.', 'cloud', '/zpilot-cloud#microsoft'],
  ];
  return (
    <section className="relative overflow-hidden bg-navy py-24 text-white">
      <div className="hex-grid absolute inset-0" aria-hidden="true" />
      <div className="shell relative">
        <SectionHead dark eyebrow="Trust" title="Your data, protected and accountable." />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map(([t, b, ic, to], i) => (
            <Reveal key={t} delay={i * 120}><Link to={to} className="group block h-full rounded-2xl bg-white/5 p-6 ring-1 ring-white/10 transition hover:bg-white/10"><Icon name={ic} className="h-8 w-8 text-gold" /><h3 className="mt-4 text-lg font-bold">{t}</h3><p className="mt-2 text-sm leading-relaxed text-slate-300">{b}</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold">Learn more<Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" /></span></Link></Reveal>
          ))}
        </div>
        <Footnote dark>Certificates are issued by accredited, independent certification bodies. V Pilot supports your DPDP compliance and ISO/IEC 27001 certification; it does not certify you.</Footnote>
      </div>
    </section>
  );
}

/* 14 ─ Closing */
function Closing() {
  return (
    <section className="bg-white py-24">
      <div className="shell">
        <Reveal className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy via-navy-900 to-navy-950 p-10 text-white sm:p-14">
          <div className="hex-grid absolute inset-0" aria-hidden="true" />
          <Emblem reversed float className="absolute -bottom-4 right-6 h-64 w-64 opacity-20" />
          <div className="relative max-w-2xl">
            <p className="eyebrow">Securely piloted</p>
            <h2 className="h-section mt-4">Your workspace, piloted by V Pilot. Your business, free to grow.</h2>
            <p className="mt-4 text-lg text-slate-300">Start with a pilot group, see your workspace run properly, and decide with evidence.</p>
            <div className="mt-9 flex flex-wrap gap-3"><CTA to="/contact">Start with a pilot</CTA><CTA to="/contact" variant="ghost">Talk to an expert</CTA></div>
            <p className="mt-8 text-sm italic text-gold-300">{PRINCIPLE}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <NameMeaning />
      <Problem />
      <Package />
      <WhyVPilot />
      <Endpoint />
      <Plans />
      <Governed />
      <Onboarding />
      <AppSec />
      <Solutions />
      <Responsibility />
      <Trust />
      <FAQ />
      <Closing />
    </>
  );
}
