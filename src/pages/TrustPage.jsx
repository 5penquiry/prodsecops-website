import { Link } from 'react-router-dom';
import LegalLayout from '../components/LegalLayout';
import { TRUST, SECURITY_EMAIL, PRIVACY_EMAIL } from '../data/content';

const S = [['commitments', 'Our commitments'], ['controls', 'Controls'], ['data', 'Your data'], ['incidents', 'Incident response'], ['claims', 'How we describe assurance'], ['disclosure', 'Reporting a vulnerability']];
export default function TrustPage() {
  return (
    <LegalLayout eyebrow="Trust centre" title="How V Pilot protects your business." lede="We operate zPilot Cloud on the same controls we ask our customers to adopt." sections={S}>
      <h2 id="commitments">Our commitments</h2><ul><li><strong>You own your tenant and data.</strong> V Pilot operates the agreed scope; you approve material decisions.</li><li><strong>Nothing is trusted by default.</strong> Identities and devices are verified before access.</li><li><strong>Operations are recorded.</strong> Changes are tested and approved by the right person.</li></ul>
      <h2 id="controls">Controls</h2><ul>{TRUST.map((t) => <li key={t.title}><strong>{t.title}.</strong> {t.body}</li>)}</ul>
      <h2 id="data">Your data</h2><ul><li>zPilot Cloud runs on Microsoft cloud services; the region is agreed in your contract.</li><li>Data is encrypted in transit and at rest.</li><li>V Pilot staff access your environment only to deliver the service, with named accounts, MFA and logging.</li><li>For customer data V Pilot acts as a Data Processor under the DPDP Act, 2023. See the <Link to="/privacy">privacy notice</Link>.</li></ul>
      <h2 id="incidents">Incident response</h2><p>We detect, contain and coordinate recovery using agreed procedures, and notify you without undue delay where personal data is affected.</p>
      <h2 id="claims">How we describe assurance</h2><ul><li>zPilot Cloud is designed and operated according to zero-trust principles; zero trust is an approach, not a certificate.</li><li>Whether zPilot reduces or replaces VDI for a workload is decided through assessment, not assumed.</li><li>zPilot Governed and Assured operate through ISO/IEC 27001-based processes; certificates are issued only by accredited bodies.</li><li>zPilot supports your DPDP compliance; you remain the Data Fiduciary.</li><li>Application security governance in zPilot Assured is aligned with ISO/IEC 27034.</li></ul>
      <h2 id="disclosure">Reporting a vulnerability</h2><p>Email <a href={`mailto:${SECURITY_EMAIL}`}>{SECURITY_EMAIL}</a>. Privacy concerns: <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>.</p>
    </LegalLayout>
  );
}
