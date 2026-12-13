import { PageHero, CTA } from '../components/UI';
import { useSeo } from '../lib/seo';

export default function NotFound() {
  useSeo(['Page not found | zPilot Cloud', 'This page has moved. Find zPilot Cloud packages, solutions and services from the menu.']);
  return <PageHero eyebrow="404" title="This page has moved." lede="prodsecops.com is now the home of zPilot Cloud by V Pilot."><CTA to="/">Go to the homepage</CTA></PageHero>;
}
