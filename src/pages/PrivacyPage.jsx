import { Link } from 'react-router-dom';
import LegalLayout from '../components/LegalLayout';
import { COMPANY, ADDRESS, PRIVACY_EMAIL, CONTACT_EMAIL } from '../data/content';

const S = [['who', 'Who we are'], ['data', 'Personal data we process'], ['purpose', 'Why we process it'], ['basis', 'Consent'], ['sharing', 'Who we share it with'], ['transfer', 'Processing outside India'], ['retention', 'How long we keep it'], ['security', 'How we protect it'], ['rights', 'Your rights'], ['grievance', 'Grievance redressal'], ['children', 'Children'], ['customers', 'Customer data in NativePilot'], ['changes', 'Changes']];
export default function PrivacyPage() {
  return (
    <LegalLayout eyebrow="Privacy" title="Privacy notice" lede="How V Pilot handles personal data on nativepilot.com and in our enquiries, in line with India's Digital Personal Data Protection Act, 2023 and its rules." sections={S}>
      <h2 id="who">Who we are</h2><p>{COMPANY} ("V Pilot") provides NativePilot and is the Data Fiduciary for personal data collected through this website. Registered office: {ADDRESS}.</p>
      <h2 id="data">Personal data we process</h2><ul><li>Enquiry details you send: name, work email, organisation, role, size, interest and message.</li><li>Correspondence about your enquiry.</li><li>Technical data such as IP address, processed by our hosting and font providers.</li></ul><p>This website uses no cookies, analytics or advertising trackers. See the <Link to="/cookies">cookie notice</Link>.</p>
      <h2 id="purpose">Why we process it</h2><ul><li>To respond, qualify a pilot and prepare a proposal.</li><li>To manage our relationship if you become a customer.</li><li>To deliver and secure the website and meet legal obligations.</li></ul><p>We do not sell personal data.</p>
      <h2 id="basis">Consent</h2><p>We process enquiry details with your consent, given when you tick the consent box. Withdraw it any time at <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>.</p>
      <h2 id="sharing">Who we share it with</h2><p>Only Data Processors that help us operate, under protective contracts: our business email provider, GitHub Pages and Google Fonts. We may disclose data where the law requires.</p>
      <h2 id="transfer">Processing outside India</h2><p>Only as permitted by the DPDP Act and any restrictions notified by the Government of India.</p>
      <h2 id="retention">How long we keep it</h2><p>Normally deleted within 24 months of our last contact, unless you become a customer or the law requires longer retention.</p>
      <h2 id="security">How we protect it</h2><p>Reasonable security safeguards, including access control, multi-factor authentication, encryption and logging. We will notify the Data Protection Board of India and affected individuals of a breach as the law requires.</p>
      <h2 id="rights">Your rights</h2><p>You may request a summary of your personal data and processing, correction, completion, updating or erasure, withdraw consent, and nominate another person to exercise your rights. Email <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>.</p>
      <h2 id="grievance">Grievance redressal</h2><p>Contact our Grievance Officer at <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a> or by post at {ADDRESS}. If unsatisfied, you may complain to the Data Protection Board of India.</p>
      <h2 id="children">Children</h2><p>Our services are for organisations. We do not knowingly collect data from anyone under 18.</p>
      <h2 id="customers">Customer data in NativePilot</h2><p>For personal data in a customer's tenant, the customer is the Data Fiduciary and V Pilot acts as a Data Processor under a written agreement. NativePilot keeps administrative and operational records for the agreed scope; it does not record user sessions. Where privacy governance is contracted through PUDICA Autonomy, it supports the customer's own compliance.</p>
      <h2 id="changes">Changes</h2><p>We will update this notice when our processing changes. Questions: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
    </LegalLayout>
  );
}
