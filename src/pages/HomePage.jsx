import Reveal from '../components/Reveal';
import { SectionHead, CTA, Check } from '../components/UI';
import { Icon } from '../components/Icon';
import { HeroCanopy, SixSteps, LeadershipView, GovernancePath, PilotJourney, MoreLink } from '../components/Signature';
import { DesktopModels, ChangeFlow, ScopeLens } from '../components/PdiMotion';
import { ControlledFlight, PrivacyCommand, DpdpTimeline } from '../components/FlightMotion';
import FAQ from '../components/FAQ';
import { Portfolio } from '../components/Footer';
import {
  CATEGORY_STRIP, TEAMS, ASSURANCE_USES, RESPONSIBILITY_LINE, DELIVERY_POINTS, PDI_LIMITS, MODELS,
  PILOT, PILOT_STAGES, PILOT_CTA, TAGLINE,
} from '../data/content';

/* 1 ─ Hero: enterprise-grade security without enterprise infrastructure */
function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-950 pb-20 pt-[150px] text-white lg:pt-[164px]" aria-labelledby="hero-title">
      <div className="hex-grid absolute inset-0" aria-hidden="true" />
      <div className="halo -left-24 top-40 h-80 w-80 bg-gold/20" aria-hidden="true" />
      <div className="halo right-0 top-10 h-96 w-96 bg-sky-500/10" aria-hidden="true" />
      <div className="shell relative grid items-center gap-12 lg:grid-cols-[1.12fr_1fr]">
        <Reveal>
          <p className="eyebrow">Piloted Desktop Infrastructure</p>
          <h1 id="hero-title" className="mt-6 text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl lg:text-[52px]">
            Enterprise-grade security.{' '}
            <span className="bg-gradient-to-r from-gold-300 via-gold to-zgreen-300 bg-clip-text text-transparent">Without enterprise infrastructure.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate-300">
            You don&rsquo;t build an airport to travel a short distance. NativePilot engineers the Windows desktops your people already use into
            zero-trust, audit-ready, integrity-validated endpoints: centrally controlled, privacy-protected for India&rsquo;s DPDP Act and changed
            only with your approval. No firewall appliance to buy, no Active Directory servers to run and no VDI farm to fund for in-scope desktops.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <CTA to="/pilot">{PILOT_CTA}</CTA>
            <CTA to="/dpdp-protection" variant="ghost">DPDP privacy protection</CTA>
          </div>
          <ul className="mt-8 grid gap-3 border-t border-white/10 pt-5 text-sm sm:grid-cols-3">
            {[['chart', 'Cost-optimised'], ['layers', 'Resource-optimised'], ['shield', 'Security-optimised']].map(([ic, l]) => (
              <li key={l} className="flex items-center gap-2.5 font-semibold text-slate-200"><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gold/20 text-gold-300"><Icon name={ic} className="h-3.5 w-3.5" /></span>{l}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={150} variant="reveal-scale"><HeroCanopy /></Reveal>
      </div>
    </section>
  );
}

/* 2 ─ Four attributes */
function Attributes() {
  return (
    <section className="border-b border-navy/10 bg-white py-16" aria-labelledby="attr-title">
      <div className="shell">
        <Reveal className="mx-auto max-w-3xl text-center"><h2 id="attr-title" className="text-2xl font-bold text-navy sm:text-3xl">A native desktop, engineered into a governed endpoint.</h2></Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORY_STRIP.map((c, i) => (
            <Reveal key={c.title} delay={i * 100} className="card card-hover">
              <span className="icon-tile"><Icon name={c.icon} className="h-5 w-5" /></span>
              <h3 className="mt-4 font-bold text-navy">{c.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-mist">{c.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 3 ─ Brand story: the controlled-flight model (signature) */
function Flight() {
  return (
    <section id="flight" className="relative overflow-hidden bg-navy-950 py-24 text-white" aria-labelledby="flight-title">
      <div className="hex-grid absolute inset-0" aria-hidden="true" />
      <div className="halo right-[6%] top-1/4 h-96 w-96 bg-gold/10" aria-hidden="true" />
      <div className="shell relative">
        <SectionHead id="flight-title" dark center eyebrow="The controlled-flight model" title="Not an emergency parachute. A piloted canopy."
          lede="A parachute is usually bought for the day something fails. Customised and steered, the same canopy becomes a safe, controlled way to reach a nearby destination, without the cost and complexity of an airport. NativePilot applies that idea to small and growing businesses: secure, audit-ready operations, reached directly from the desktops you already own." />
        <div className="mt-14"><ControlledFlight /></div>
      </div>
    </section>
  );
}

/* 4 ─ DPDP privacy protection (signature) */
function Privacy() {
  const ess = MODELS.find((m) => m.key === 'essentials');
  return (
    <section id="privacy" className="hex-grid-light bg-paper py-24" aria-labelledby="privacy-title">
      <div className="shell">
        <SectionHead id="privacy-title" center eyebrow="DPDP privacy protection" title="Protect personal data where it is actually handled: on the desktop."
          lede="Customer records, employee files and identity documents live on laptops, in email and in shared folders. NativePilot puts DPDP-ready safeguards on every endpoint from one console: map, protect, control, monitor, respond and erase, with evidence that each safeguard is operating." />
        <div className="mt-14"><PrivacyCommand /></div>
        <div className="mt-16 grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <p className="eyebrow">The window to prepare</p>
            <h3 className="mt-3 text-2xl font-bold text-navy">Data Fiduciary obligations apply from May 2027.</h3>
            <p className="mt-3 leading-relaxed text-mist">The DPDP Rules were notified in November 2025 with phased commencement. Reasonable security safeguards, breach intimation and erasure become enforceable eighteen months later. The time to build and test them is now.</p>
            <div className="mt-6"><DpdpTimeline /></div>
          </Reveal>
          <Reveal delay={120} className="relative overflow-hidden rounded-[1.25rem] bg-gradient-to-br from-navy to-navy-950 p-8 text-white shadow-glow">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-300">Included in {ess.name}</p>
            <p className="mt-2 text-2xl font-bold">{ess.line}</p>
            <ul className="mt-5 space-y-2.5 text-sm">{ess.highlights.slice(0, 6).map((h) => <Check key={h} dark>{h}</Check>)}</ul>
            <div className="mt-7 flex flex-wrap gap-3"><CTA to="/dpdp-protection">See DPDP protection</CTA></div>
            <p className="mt-5 text-xs text-slate-400">NativePilot supports your compliance. Your organisation remains the Data Fiduciary.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* 5 ─ Three desktop models */
function Models() {
  return (
    <section id="models" className="relative overflow-hidden bg-navy-950 py-24 text-white" aria-labelledby="models-title">
      <div className="hex-grid absolute inset-0" aria-hidden="true" />
      <div className="halo left-[8%] top-1/3 h-96 w-96 bg-blue-600/15" aria-hidden="true" />
      <div className="shell relative">
        <SectionHead id="models-title" dark center eyebrow="Piloted Desktop Infrastructure" title="Three desktop models. One control plane. No pretending."
          lede="Most small businesses fly Model A: the managed laptop. When contractors or regulated data need more separation, Model B moves the desktop into Microsoft's cloud, and Model C reaches systems that still live in your data centre. Every model states the risk it leaves behind." />
        <div className="mt-14"><DesktopModels /></div>
        <div className="mt-10 text-center"><CTA to="/desktop-models" variant="ghost">Compare the models in detail</CTA></div>
      </div>
    </section>
  );
}

function Limits() {
  return (
    <section className="bg-white py-20" aria-labelledby="limits-title">
      <div className="shell">
        <SectionHead id="limits-title" center eyebrow="Stated plainly" title="What NativePilot is, and what it is not." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PDI_LIMITS.map(([t, b], i) => (
            <Reveal key={t} delay={i * 90} className="card card-hover">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-amber-400/15 text-amber-600"><Icon name="alert" className="h-4 w-4" /></span>
              <h3 className="mt-4 font-bold text-navy">{t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-mist">{b}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how" className="relative overflow-hidden bg-navy py-24 text-white" aria-labelledby="how-title">
      <div className="hex-grid absolute inset-0" aria-hidden="true" />
      <div className="shell relative">
        <SectionHead id="how-title" dark center eyebrow="How NativePilot works" title="Six controls around every desktop."
          lede="Whichever model a persona uses, the same six controls close around it: who the person is, whether the device's integrity holds, which desktop they receive, how personal data is protected, who approved the change and what evidence remains." />
        <div className="mt-16"><SixSteps /></div>
        <div className="mt-10 text-center"><CTA to="/how-it-works" variant="ghost">See how it works in detail</CTA></div>
      </div>
    </section>
  );
}

function Governed() {
  return (
    <section id="governed" className="hex-grid-light bg-paper py-24" aria-labelledby="governed-title">
      <div className="shell">
        <SectionHead id="governed-title" center eyebrow="Governed administration" title="No change without your approval."
          lede="Central control must never mean uncontrolled change. Every material Intune and Entra ID change passes through scope, preview and a named customer approver before anything is deployed, then it is verified and recorded." />
        <div className="mt-14"><ChangeFlow /></div>
        <div className="mt-10 text-center"><MoreLink to="/governed-administration">How governed administration works</MoreLink></div>
      </div>
    </section>
  );
}

function Delivery() {
  return (
    <section id="delivery" className="bg-white py-24" aria-labelledby="delivery-title">
      <div className="shell">
        <div className="grid items-end gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <SectionHead id="delivery-title" eyebrow="Customer-scoped delivery" title="One delivery team. Every customer kept separate."
            lede="If your people deliver services to clients, each client engagement gets its own NativePilot workspace: its own groups, policies, desktop model, approvers, dashboard and evidence." />
          <Reveal delay={100}><ul className="space-y-3 text-ink">{DELIVERY_POINTS.map((p) => <Check key={p}>{p}</Check>)}</ul></Reveal>
        </div>
        <div className="mt-14"><ScopeLens /></div>
      </div>
    </section>
  );
}

function Visible() {
  return (
    <section id="visible" className="hex-grid-light bg-paper py-24" aria-labelledby="visible-title">
      <div className="shell grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHead id="visible-title" eyebrow="Visible operations" title="See the desktop estate the way a leader needs to."
            lede="Identities, device integrity, personal-data safeguards, changes, exceptions and the decisions that are yours, on one view." />
          <Reveal delay={120} className="mt-8 rounded-2xl border border-navy/10 bg-white p-6">
            <p className="font-semibold text-navy">The objective is not another dashboard full of alerts.</p>
            <p className="mt-1 text-mist">It is a clear answer to whether the desktop estate and the personal data on it are under control, and who decided what.</p>
          </Reveal>
        </div>
        <Reveal delay={100} variant="reveal-scale"><LeadershipView /></Reveal>
      </div>
    </section>
  );
}

function Personas() {
  return (
    <section id="personas" className="bg-white py-24" aria-labelledby="personas-title">
      <div className="shell">
        <SectionHead id="personas-title" center eyebrow="Built around personas" title="Different people. Different desktops. One operating model." />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TEAMS.map((t, i) => (
            <Reveal key={t.title} delay={(i % 3) * 100} className="card card-hover">
              <div className="flex items-center justify-between"><span className="icon-tile"><Icon name={t.icon} className="h-5 w-5" /></span><span className="numeral !text-4xl">0{i + 1}</span></div>
              <h3 className="mt-4 text-lg font-bold text-navy">{t.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-mist">{t.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Grow() {
  return (
    <section className="bg-paper py-24" aria-labelledby="grow-title">
      <div className="shell">
        <SectionHead id="grow-title" center eyebrow="Delivery models" title="Start with Essentials. Grow into more operation."
          lede="Essentials gives small businesses DPDP-ready, centrally controlled desktops. Co-Managed adds V Pilot engineers to your changes; Managed makes V Pilot your extended team. Your approvers decide in every model." />
        <div className="mt-16"><GovernancePath /></div>
        <div className="mt-10 text-center"><CTA to="/packages" variant="outline">Compare delivery models and pricing</CTA></div>
      </div>
    </section>
  );
}

function Assurance() {
  return (
    <section className="relative overflow-hidden bg-navy py-24 text-white" aria-labelledby="assurance-title">
      <div className="hex-grid absolute inset-0" aria-hidden="true" />
      <div className="shell relative grid items-start gap-12 lg:grid-cols-[1fr_1fr]">
        <div>
          <SectionHead id="assurance-title" dark eyebrow="Audit-ready" title="Evidence should come from operations, not an audit scramble."
            lede="Because every safeguard is centrally enforced and every change already passes through approval, deployment and verification, the records your customers, auditors and the Data Protection Board may ask for exist before they ask." />
          <Reveal delay={120} className="mt-8 flex flex-wrap gap-2">
            {ASSURANCE_USES.map((u) => <span key={u} className="chip bg-white/10 text-white">{u}</span>)}
          </Reveal>
        </div>
        <Reveal delay={150} className="responsibility !p-8 text-navy">
          <span className="icon-tile"><Icon name="shield" className="h-5 w-5" /></span>
          <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-gold-600">Responsibility, stated plainly</p>
          <p className="mt-2 text-lg font-semibold leading-relaxed text-navy">{RESPONSIBILITY_LINE}</p>
          <div className="mt-5"><MoreLink to="/assurance#responsibility">See the responsibility model</MoreLink></div>
        </Reveal>
      </div>
    </section>
  );
}

function StartWithEvidence() {
  return (
    <section id="pilot" className="bg-white py-24" aria-labelledby="pilot-title">
      <div className="shell">
        <SectionHead id="pilot-title" center eyebrow="Start with evidence" title="Prove the piloted desktop before you move everyone."
          lede={`The ${PILOT.name} maps where personal data lives, assigns each persona the right desktop model, runs real changes through approval and gives leadership a clear recommendation.`} />
        <div className="mt-16"><PilotJourney /></div>
        <Reveal className="mt-12 flex flex-col items-center gap-3 text-center">
          <CTA to="/pilot">{PILOT_CTA}</CTA>
          <p className="text-xs text-mist">{PILOT_STAGES.length} stages · {PILOT_STAGES.length} deliverables · one honest recommendation</p>
        </Reveal>
      </div>
    </section>
  );
}

function PortfolioSection() {
  return (
    <section id="portfolio" className="relative overflow-hidden bg-navy-950 text-white" aria-label="PUDICA Autonomy domains">
      <div className="hex-grid absolute inset-0" aria-hidden="true" />
      <div className="relative"><Portfolio /></div>
    </section>
  );
}

function TaglineBand() {
  return (
    <section className="bg-paper pb-4 pt-20" aria-label="Brand promise">
      <Reveal className="shell text-center"><p className="text-sm font-bold uppercase tracking-[0.3em] text-gold-600">{TAGLINE}</p></Reveal>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Attributes />
      <Flight />
      <Privacy />
      <Models />
      <Limits />
      <HowItWorks />
      <Governed />
      <Delivery />
      <Visible />
      <Personas />
      <Grow />
      <Assurance />
      <StartWithEvidence />
      <PortfolioSection />
      <FAQ />
      <TaglineBand />
    </>
  );
}
