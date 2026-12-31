import { PageHero, CTA } from '../components/UI';
import { useSeo } from '../lib/seo';

export default function NotFound() {
  useSeo(['Page not found | NativePilot', 'This page has moved. Find NativePilot desktop models, DPDP privacy protection, solutions and the desktop pilot from the menu.']);
  return <PageHero eyebrow="404" title="This page has moved." lede="nativepilot.com is the home of NativePilot: Piloted Desktop Infrastructure by V Pilot."><CTA to="/">Go to the homepage</CTA><CTA to="/dpdp-protection" variant="ghost">DPDP privacy protection</CTA></PageHero>;
}
