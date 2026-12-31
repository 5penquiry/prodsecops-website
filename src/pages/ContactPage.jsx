import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { PageHero } from '../components/UI';
import { Icon } from '../components/Icon';
import { CONTACT_EMAIL, SUPPORT_EMAIL, PRIVACY_EMAIL, ADDRESS, MODELS, BANDS, PILOT, PRICING_SIGNAL } from '../data/content';

const FIELD = 'mt-1 w-full rounded-xl border border-navy/15 bg-white px-4 py-3 text-ink outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30';
const INTERESTS = [PILOT.name, ...MODELS.map((m) => m.name), 'More than 300 users or multiple customer workspaces', 'Not sure yet'];
export default function ContactPage() {
  const [params] = useSearchParams();
  const p = params.get('plan');
  const presetPlan = p === 'pilot' ? PILOT.name : MODELS.find((m) => m.key === p)?.name || (p === 'enterprise' ? INTERESTS[4] : PILOT.name);
  const presetSize = BANDS.find((b) => b.key === params.get('size'))?.range || BANDS[0].range;
  const [sent, setSent] = useState(false);
  const onSubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = ['name', 'email', 'company', 'role', 'size', 'interest', 'message'].map((k) => `${k}: ${f.get(k) || ''}`).join('\n');
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('NativePilot: desktop pilot enquiry')}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  const channels = [['Pilots and proposals', CONTACT_EMAIL, 'mail'], ['Customer support', SUPPORT_EMAIL, 'desk'], ['Privacy and grievances', PRIVACY_EMAIL, 'lock']];
  return (
    <>
      <PageHero eyebrow="Book a pilot" title="Start small. Decide with evidence." lede="Tell V Pilot about your organisation. We'll confirm whether a desktop pilot is the right first step and agree a representative group of personas with you." />
      <section className="bg-paper py-20"><div className="shell grid gap-12 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <h2 className="text-2xl font-bold text-navy">What happens next</h2>
          <ol className="mt-6 space-y-5 text-ink">{['A conversation about your personas, devices, desktops, VDI and data-centre dependencies', 'A qualification: is NativePilot the right fit, and which desktop model suits each persona?', 'An agreed pilot scope, deliverables and responsibilities', 'A tailored proposal within two business days of the scope review'].map((t, i) => <li key={t} className="flex gap-4"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-bold text-white">{i + 1}</span><span className="pt-1">{t}</span></li>)}</ol>
          <p className="mt-6 text-sm text-mist">{PRICING_SIGNAL}</p>
          <h2 className="mt-12 text-lg font-bold text-navy">Reach V Pilot directly</h2>
          <ul className="mt-4 space-y-3">{channels.map(([l, e, ic]) => <li key={e} className="flex items-center gap-3"><span className="icon-tile !h-9 !w-9"><Icon name={ic} className="h-4 w-4" /></span><span><span className="block text-xs font-semibold uppercase tracking-wider text-mist">{l}</span><a href={`mailto:${e}`} className="font-semibold text-navy hover:text-gold">{e}</a></span></li>)}</ul>
          <address className="mt-6 not-italic text-sm text-mist">V Pilot Cyber Solutions LLP<br />{ADDRESS}</address>
        </Reveal>
        <Reveal delay={120} as="form" onSubmit={onSubmit} className="card grid gap-5 !p-8 sm:grid-cols-2" aria-label="Desktop pilot enquiry form">
          <label className="text-sm font-medium text-navy">Name<input name="name" required className={FIELD} autoComplete="name" /></label>
          <label className="text-sm font-medium text-navy">Work email<input name="email" type="email" required className={FIELD} autoComplete="email" /></label>
          <label className="text-sm font-medium text-navy">Organisation<input name="company" required className={FIELD} autoComplete="organization" /></label>
          <label className="text-sm font-medium text-navy">Your role<input name="role" className={FIELD} autoComplete="organization-title" /></label>
          <label className="text-sm font-medium text-navy">Users<select name="size" defaultValue={presetSize} className={FIELD}>{BANDS.map((b) => <option key={b.key}>{b.range}</option>)}</select></label>
          <label className="text-sm font-medium text-navy">Interested in<select name="interest" defaultValue={presetPlan} className={FIELD}>{INTERESTS.map((x) => <option key={x}>{x}</option>)}</select></label>
          <label className="text-sm font-medium text-navy sm:col-span-2">What would you like the pilot to prove?<textarea name="message" rows="4" className={FIELD} placeholder="For example: Cloud PCs for contractors, approval-governed Intune changes, or separate workspaces for each client we serve." /></label>
          <label className="flex items-start gap-3 text-sm text-ink sm:col-span-2"><input type="checkbox" required className="mt-1 h-4 w-4 accent-[#102F51]" /><span>I consent to V Pilot using these details to respond to my enquiry, as described in the <Link to="/privacy" className="font-semibold text-navy underline decoration-gold/60 underline-offset-4">privacy notice</Link>.</span></label>
          <div className="sm:col-span-2"><button type="submit" className="btn-gold w-full sm:w-auto">Send pilot enquiry</button><p role="status" className="mt-3 text-sm text-mist">{sent ? 'Your email app should open with your enquiry addressed to info@vpilot.org.' : 'Submitting opens your email app addressed to info@vpilot.org. Nothing is stored on this website.'}</p></div>
        </Reveal>
      </div></section>
    </>
  );
}
