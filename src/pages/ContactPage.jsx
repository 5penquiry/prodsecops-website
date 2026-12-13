import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { PageHero } from '../components/UI';
import { Icon } from '../components/Motifs';
import { CONTACT_EMAIL, SUPPORT_EMAIL, PRIVACY_EMAIL, ADDRESS, MODELS, BANDS } from '../data/content';

const FIELD = 'mt-1 w-full rounded-xl border border-navy/15 bg-white px-4 py-3 text-ink outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30';
export default function ContactPage() {
  const [params] = useSearchParams();
  const presetPlan = MODELS.find((m) => m.key === params.get('plan'))?.name || (params.get('plan') === 'enterprise' ? 'More than 300 people' : 'Not sure yet');
  const presetSize = BANDS.find((b) => b.key === params.get('size'))?.range || BANDS[0].range;
  const [sent, setSent] = useState(false);
  const onSubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = ['name', 'email', 'company', 'size', 'plan', 'message'].map((k) => `${k}: ${f.get(k) || ''}`).join('\n');
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('zPilot Cloud enquiry')}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  const channels = [['Sales and pilots', CONTACT_EMAIL, 'mail'], ['Customer support', SUPPORT_EMAIL, 'desk'], ['Privacy and grievances', PRIVACY_EMAIL, 'lock']];
  return (
    <>
      <PageHero eyebrow="Get started" title="Start with a pilot group." lede="Tell V Pilot about your organisation. An expert will recommend a package and set up a pilot workspace for a few of your people." />
      <section className="bg-paper py-20"><div className="shell grid gap-12 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <h2 className="text-2xl font-bold text-navy">What happens next</h2>
          <ol className="mt-6 space-y-5 text-ink">{['A 30-minute conversation about your people, devices, data and priorities', 'A pilot workspace for a small group of users and devices', 'A package recommendation and a proposal with a predictable monthly fee'].map((t, i) => <li key={t} className="flex gap-4"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-bold text-white">{i + 1}</span><span className="pt-1">{t}</span></li>)}</ol>
          <h2 className="mt-12 text-lg font-bold text-navy">Reach V Pilot directly</h2>
          <ul className="mt-4 space-y-3">{channels.map(([l, e, ic]) => <li key={e} className="flex items-center gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-navy text-gold"><Icon name={ic} className="h-4 w-4" /></span><span><span className="block text-xs font-semibold uppercase tracking-wider text-mist">{l}</span><a href={`mailto:${e}`} className="font-semibold text-navy hover:text-gold">{e}</a></span></li>)}</ul>
          <address className="mt-6 not-italic text-sm text-mist">V Pilot Cyber Solutions LLP<br />{ADDRESS}</address>
        </Reveal>
        <Reveal delay={120} as="form" onSubmit={onSubmit} className="card grid gap-5 p-8 sm:grid-cols-2" aria-label="zPilot Cloud enquiry form">
          <label className="text-sm font-medium text-navy">Name<input name="name" required className={FIELD} autoComplete="name" /></label>
          <label className="text-sm font-medium text-navy">Work email<input name="email" type="email" required className={FIELD} autoComplete="email" /></label>
          <label className="text-sm font-medium text-navy">Organisation<input name="company" required className={FIELD} autoComplete="organization" /></label>
          <label className="text-sm font-medium text-navy">People<select name="size" defaultValue={presetSize} className={FIELD}>{BANDS.map((b) => <option key={b.key}>{b.range}</option>)}</select></label>
          <label className="text-sm font-medium text-navy sm:col-span-2">Package of interest<select name="plan" defaultValue={presetPlan} className={FIELD}>{MODELS.map((m) => <option key={m.key}>{m.name}</option>)}<option>More than 300 people</option><option>Not sure yet</option></select></label>
          <label className="text-sm font-medium text-navy sm:col-span-2">What would you like V Pilot to run for you?<textarea name="message" rows="4" className={FIELD} /></label>
          <label className="flex items-start gap-3 text-sm text-ink sm:col-span-2"><input type="checkbox" required className="mt-1 h-4 w-4 accent-[#102F51]" /><span>I consent to V Pilot using these details to respond to my enquiry, as described in the <Link to="/privacy" className="font-semibold text-navy underline decoration-gold/60 underline-offset-4">privacy notice</Link>.</span></label>
          <div className="sm:col-span-2"><button type="submit" className="btn-gold w-full sm:w-auto">Send enquiry</button><p role="status" className="mt-3 text-sm text-mist">{sent ? 'Your email app should open with your enquiry addressed to info@vpilot.org.' : 'Submitting opens your email app addressed to info@vpilot.org. Nothing is stored on this website.'}</p></div>
        </Reveal>
      </div></section>
    </>
  );
}
