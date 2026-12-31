import { Link } from 'react-router-dom';
import LegalLayout from '../components/LegalLayout';
import { COMPANY, ADDRESS, CONTACT_EMAIL } from '../data/content';

const S = [['acceptance', 'Acceptance'], ['use', 'Using this website'], ['info', 'Information'], ['services', 'Our services'], ['ip', 'Intellectual property'], ['liability', 'Liability'], ['law', 'Governing law'], ['contact', 'Contact']];
export default function TermsPage() {
  return (
    <LegalLayout eyebrow="Legal" title="Terms of use" lede="The terms that apply when you use nativepilot.com." sections={S}>
      <h2 id="acceptance">Acceptance</h2><p>This website is operated by {COMPANY}, the provider of NativePilot. By using it, you agree to these terms.</p>
      <h2 id="use">Using this website</h2><ul><li>Do not use it unlawfully or in a way that could damage it.</li><li>Do not probe for vulnerabilities except through our <Link to="/trust#disclosure">disclosure route</Link>.</li><li>Do not scrape content in bulk without permission.</li></ul>
      <h2 id="info">Information</h2><p>Content is general information, not professional, legal or compliance advice. Package and pilot contents are confirmed only in a signed agreement.</p>
      <h2 id="services">Our services</h2><p>NativePilot is provided by V Pilot under a separate written agreement, which prevails over these terms.</p>
      <h2 id="ip">Intellectual property</h2><p>NativePilot, PUDICA, CompassPilot, 5Pilot, ProdSecOps and SecLab are trademarks or pending trademarks of {COMPANY}. Microsoft, Entra, Intune, Windows 365 and Azure are trademarks of the Microsoft group of companies.</p>
      <h2 id="liability">Liability</h2><p>The website is provided "as is". To the extent permitted by law, we exclude liability for loss arising from its use.</p>
      <h2 id="law">Governing law</h2><p>Laws of India; courts at Puducherry, India.</p>
      <h2 id="contact">Contact</h2><p>{COMPANY}, {ADDRESS}. <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
    </LegalLayout>
  );
}
