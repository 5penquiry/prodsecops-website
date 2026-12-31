import { Link } from 'react-router-dom';
import LegalLayout from '../components/LegalLayout';
import { PRIVACY_EMAIL } from '../data/content';

const S = [['summary', 'Summary'], ['third', 'Third-party requests'], ['console', 'The NativePilot application'], ['changes', 'Changes and consent']];
export default function CookiesPage() {
  return (
    <LegalLayout eyebrow="Privacy" title="Cookie notice" lede="This website does not use cookies or tracking technologies." sections={S}>
      <h2 id="summary">Summary</h2><p>nativepilot.com sets no cookies, uses no local storage and has no analytics, advertising or social-media trackers. The enquiry form opens your own email app. Social icons are plain links.</p>
      <h2 id="third">Third-party requests</h2><p>Your browser requests files from GitHub Pages and Google Fonts, which receive technical data such as your IP address. See the <Link to="/privacy#sharing">privacy notice</Link>.</p>
      <h2 id="console">The NativePilot application</h2><p>The signed-in NativePilot application runs on a separate host and uses strictly necessary cookies to keep you signed in, described in its own notice. Signing in to the application does not set cookies on this website.</p>
      <h2 id="changes">Changes and consent</h2><p>We will ask for consent before adding any non-essential cookies. Questions: <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>.</p>
    </LegalLayout>
  );
}
