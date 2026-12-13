import Reveal from '../components/Reveal';
import { SectionHead, CTA, Check } from '../components/UI';
import { Icon } from '../components/Icon';
import { HeroCanopy, ProblemStage, OperatingOrbit, SixSteps, LeadershipView, GovernancePath, PilotJourney, MoreLink } from '../components/Signature';
import FAQ from '../components/FAQ';
import { Portfolio } from '../components/Footer';
import {
  CATEGORY_STRIP, PROBLEM_LINES, TEAMS, SERVERLESS_POINTS, ASSURANCE_USES, RESPONSIBILITY_LINE,
  PILOT, PILOT_STAGES, PILOT_CTA, TAGLINE,
} from '../data/content';

/* 1 ─ Hero: the business outcome */
function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-950 pb-20 pt-[150px] text-white lg:pt-[164px]" aria-labelledby="hero-title">
      <div className="hex-grid absolute inset-0" aria-hidden="true" />
      <div className="halo -left-24 top-40 h-80 w-80 bg-gold/20" aria-hidden="true" />
      <div className="shell relative grid items-center gap-12 lg:grid-cols-[1.12fr_1fr]">
        <Reveal>
          <p className="eyebrow">Managed secure workspace</p>
          <h1 id="hero-title" className="mt-6 text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl lg:text-[52px]">
            Run your business securely.{' '}
            <span className="bg-gradient-to-r from-gold-300 via-gold to-zgreen-300 bg-clip-text text-transparent">We'll operate the workspace behind it.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate-300">
            zPilot Cloud gives growing businesses a secure, supported workspace built on a serverless zero-trust core.
            V Pilot operates the identities, devices, applications, support and security controls behind it, so your team can
            focus on running the business rather than building separate IT and security operations.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <CTA to="/pilot">{PILOT_CTA}</CTA>
            <CTA to="/packages" variant="ghost">Compare packages</CTA>
          </div>
          <p className="mt-8 border-t border-white/10 pt-5 text-sm font-semibold text-slate-200">
            Your business. Your data. <span className="text-gold-300">One accountable operating partner.</span>
          </p>
        </Reveal>
        <Reveal delay={150} variant="reveal-scale"><HeroCanopy /></Reveal>
      </div>
    </section>
  );
}

/* 2 ─ Category strip */
function CategoryStrip() {
  return (
    <section className="border-b border-navy/10 bg-white py-16" aria-labelledby="category-title">
      <div className="shell">
        <Reveal className="mx-auto max-w-2xl text-center"><h2 id="category-title" className="text-2xl font-bold text-navy sm:text-3xl">Secure work without unnecessary infrastructure complexity.</h2></Reveal>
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

/* 3 ─ The business problem */
function Problem() {
  return (
    <section className="hex-grid-light relative overflow-hidden bg-paper py-24" aria-labelledby="problem-title">
      <div className="shell grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <Reveal>
          <p className="eyebrow">The business problem</p>
          <h2 id="problem-title" className="h-section mt-4 text-navy">Your business grew. Your IT operating model didn't.</h2>
          <ul className="mt-8 space-y-2.5">
            {PROBLEM_LINES.map((l, i) => (
              <li key={l} className="problem-line flex items-center gap-3 text-lg font-semibold text-navy" style={{ '--i': i }}>
                <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />{l}
              </li>
            ))}
          </ul>
          <p className="mt-8 leading-relaxed text-mist">Someone still has to manage access, patch devices, support users, respond to alerts and show that controls are actually operating. For many growing businesses, building separate IT, cybersecurity and governance teams is neither practical nor necessary.</p>
          <p className="mt-6 text-xl font-bold text-navy">zPilot Cloud gives you another path.</p>
        </Reveal>
        <Reveal variant="reveal-scale" className="lg:-mr-6"><ProblemStage /></Reveal>
      </div>
    </section>
  );
}

/* 4 ─ One operating partner */
function OperatingPartner() {
  return (
    <section id="operating" className="bg-white py-24" aria-labelledby="operating-title">
      <div className="shell">
        <SectionHead id="operating-title" center eyebrow="One operating partner" title="Five responsibilities. One accountable operating partner."
          lede="From workspace management and IT operations to security, operational assurance and compliance support, V Pilot brings five responsibilities into one coordinated operating model. Compliance activities follow the selected package and agreed scope." />
        <div className="mt-14"><OperatingOrbit /></div>
        <Reveal className="mx-auto mt-14 max-w-3xl rounded-2xl bg-cloud px-8 py-6 text-center">
          <p className="text-lg font-semibold text-navy">We don't give you another collection of security tools to figure out. <span className="text-gold-600">V Pilot operates the workspace with you.</span></p>
        </Reveal>
      </div>
    </section>
  );
}

/* 5 ─ How zPilot works */
function HowItWorks() {
  return (
    <section id="how" className="relative overflow-hidden bg-navy-950 py-24 text-white" aria-labelledby="how-title">
      <div className="hex-grid absolute inset-0" aria-hidden="true" />
      <div className="halo right-[10%] top-1/4 h-96 w-96 bg-blue-600/15" aria-hidden="true" />
      <div className="shell relative">
        <SectionHead id="how-title" dark center eyebrow="How zPilot works" title="Secure the work where it happens."
          lede="Traditional workspace security often places another infrastructure layer between the employee and their applications. zPilot Cloud takes a native-first approach: for suitable workloads, controls are applied directly across identity, managed device, applications and business data." />
        <div className="mt-16"><SixSteps /></div>
        <div className="mt-10 text-center"><CTA to="/how-it-works" variant="ghost">See how it works in detail</CTA></div>
      </div>
    </section>
  );
}

/* 6 ─ Serverless by design */
function Serverless() {
  return (
    <section className="bg-white py-24" aria-labelledby="serverless-title">
      <div className="shell grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <SectionHead id="serverless-title" eyebrow="Serverless by design" title="A leaner core for cloud-first businesses."
            lede="Not every organisation needs to recreate a traditional server estate in the cloud. zPilot Cloud is designed around a serverless zero-trust core for organisations whose people work mainly through managed devices, SaaS applications and cloud services." />
          <Reveal delay={100}><ul className="mt-8 space-y-3 text-ink">{SERVERLESS_POINTS.map((p) => <Check key={p}>{p}</Check>)}</ul></Reveal>
        </div>
        <Reveal delay={150} className="card !p-8">
          <span className="icon-tile"><Icon name="server" className="h-5 w-5" /></span>
          <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-gold-600">An honest qualification</p>
          <h3 className="mt-2 text-xl font-bold text-navy">Some workloads still need servers, VDI or specialised infrastructure.</h3>
          <p className="mt-3 leading-relaxed text-mist">V Pilot assesses those requirements rather than forcing them into zPilot Cloud. For server, hybrid and more complex production estates, <span className="font-semibold text-navy">PUDICA Autonomy</span> provides the corresponding secure-operations platform.</p>
          <div className="mt-5"><MoreLink to="/solutions/reduce-infrastructure">Reduce server and VDI dependence</MoreLink></div>
        </Reveal>
      </div>
    </section>
  );
}

/* 7 ─ Visible operations */
function Visible() {
  return (
    <section id="visible" className="hex-grid-light bg-paper py-24" aria-labelledby="visible-title">
      <div className="shell grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHead id="visible-title" eyebrow="Visible operations" title="Security should not disappear into a monthly invoice."
            lede="Leadership should be able to see what is being operated. zPilot Cloud is designed to give a clear operational view of the workspace." />
          <Reveal delay={120} className="mt-8 rounded-2xl border border-navy/10 bg-white p-6">
            <p className="font-semibold text-navy">The objective is not another dashboard full of alerts.</p>
            <p className="mt-1 text-mist">It is a leadership view of whether the operating environment is under control.</p>
          </Reveal>
        </div>
        <Reveal delay={100} variant="reveal-scale"><LeadershipView /></Reveal>
      </div>
    </section>
  );
}

/* 8 ─ Built around your people */
function Teams() {
  return (
    <section id="teams" className="bg-white py-24" aria-labelledby="teams-title">
      <div className="shell">
        <SectionHead id="teams-title" center eyebrow="Built around your people" title="One operating model across the business." />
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

/* 9 ─ Grow with the requirement */
function Grow() {
  return (
    <section className="bg-paper py-24" aria-labelledby="grow-title">
      <div className="shell">
        <SectionHead id="grow-title" center eyebrow="Grow with the requirement" title="Start with secure operations. Add governance when the business needs it."
          lede="Not every growing organisation needs the same level of governance on day one. zPilot Cloud provides a progressive operating path." />
        <div className="mt-16"><GovernancePath /></div>
        <div className="mt-10 text-center"><CTA to="/packages" variant="outline">Compare packages and pricing</CTA></div>
      </div>
    </section>
  );
}

/* 10 ─ Assurance */
function Assurance() {
  return (
    <section className="relative overflow-hidden bg-navy py-24 text-white" aria-labelledby="assurance-title">
      <div className="hex-grid absolute inset-0" aria-hidden="true" />
      <div className="shell relative grid items-start gap-12 lg:grid-cols-[1fr_1fr]">
        <div>
          <SectionHead id="assurance-title" dark eyebrow="Assurance" title="Evidence should come from operations, not an audit scramble."
            lede="zPilot Cloud is designed so that agreed operational activities produce records as work happens." />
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

/* 11 ─ Start with evidence (pilot) */
function StartWithEvidence() {
  return (
    <section id="pilot" className="bg-white py-24" aria-labelledby="pilot-title">
      <div className="shell">
        <SectionHead id="pilot-title" center eyebrow="Start with evidence" title="Don't commit to a new operating model before you prove it."
          lede={`The ${PILOT.name} lets you evaluate the model with a representative group of users and devices. V Pilot assesses the environment, establishes the agreed controls, operates the pilot and gives leadership a clear recommendation.`} />
        <div className="mt-16"><PilotJourney /></div>
        <Reveal className="mt-12 flex flex-col items-center gap-3 text-center">
          <CTA to="/pilot">{PILOT_CTA}</CTA>
          <p className="text-sm text-mist">Start with a representative part of your business. Expand only when the evidence supports it.</p>
          <p className="text-xs text-mist">{PILOT_STAGES.length} stages · {PILOT_STAGES.length} deliverables · one honest recommendation</p>
        </Reveal>
      </div>
    </section>
  );
}

/* 12 — Portfolio: a business-level explanation, no longer buried in the footer. */
function PortfolioSection() {
  return (
    <section id="portfolio" className="relative overflow-hidden bg-navy-950 text-white" aria-label="The V Pilot portfolio">
      <div className="hex-grid absolute inset-0" aria-hidden="true" />
      <div className="relative"><Portfolio /></div>
    </section>
  );
}

/* 12 ─ Tagline band */
function TaglineBand() {
  return (
    <section className="bg-paper pb-4 pt-20" aria-label="Brand promise">
      <Reveal className="shell text-center">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-gold-600">{TAGLINE}</p>
      </Reveal>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryStrip />
      <Problem />
      <OperatingPartner />
      <HowItWorks />
      <Serverless />
      <Visible />
      <Teams />
      <Grow />
      <Assurance />
      <StartWithEvidence />
      <PortfolioSection />
      <FAQ />
      <TaglineBand />
    </>
  );
}
