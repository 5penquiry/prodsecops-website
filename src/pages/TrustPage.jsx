import { Link } from 'react-router-dom';
import LegalLayout from '../components/LegalLayout';
import { TRUST, SECURITY_EMAIL, PRIVACY_EMAIL } from '../data/content';

const S = [['commitments', 'Our commitments'], ['controls', 'Controls'], ['data', 'Your data'], ['incidents', 'Incident response'], ['claims', 'How we describe assurance'], ['disclosure', 'Reporting a vulnerability']];
export default function TrustPage() {
  return (
    <LegalLayout eyebrow="Trust centre" title="How V Pilot protects your business." lede="We operate NativePilot on the same controls we ask our customers to adopt." sections={S}>
      <h2 id="commitments">Our commitments</h2><ul><li><strong>You own your tenant and data.</strong> V Pilot operates the agreed scope; your approvers decide on material change.</li><li><strong>Nothing is trusted by default.</strong> Identities and devices are verified before access.</li><li><strong>Operations are recorded.</strong> Changes are tested and approved by the right person.</li></ul>
      <h2 id="controls">Controls</h2><ul>{TRUST.map((t) => <li key={t.title}><strong>{t.title}.</strong> {t.body}</li>)}</ul>
      <h2 id="data">Your data</h2><ul><li>NativePilot governs Microsoft services in your own tenant; regions for NativePilot records are agreed in your contract.</li><li>Each customer workspace is separate; delivery staff see only the workspaces they are assigned to.</li><li>Data is encrypted in transit and at rest.</li><li>V Pilot staff access your environment only to deliver the service, with named accounts, MFA and logging.</li><li>For customer data V Pilot acts as a Data Processor under the DPDP Act, 2023. See the <Link to="/privacy">privacy notice</Link>.</li></ul>
      <h2 id="incidents">Incident response</h2><p>We detect, contain and coordinate recovery using agreed procedures, and notify you without undue delay where personal data is affected.</p>
      <h2 id="claims">How we describe assurance</h2><ul><li>NativePilot applies zero-trust principles; zero trust is an approach, not a certificate.</li><li>Model A (managed local desktop) leaves local operating-system risk on the endpoint; it is not remote-compute isolation.</li><li>Model B (Microsoft cloud desktop) isolation depends on session configuration.</li><li>Model C uses VPN or private connectivity; a VPN provides connectivity, not application authorisation.</li><li>Audit and operational logs are not session video recordings.</li><li>Whether NativePilot reduces or replaces VDI is decided through assessment and your approval, not assumed.</li><li>NativePilot supports your DPDP compliance; you remain the Data Fiduciary.</li></ul>
      <h2 id="disclosure">Reporting a vulnerability</h2><p>Email <a href={`mailto:${SECURITY_EMAIL}`}>{SECURITY_EMAIL}</a>. Privacy concerns: <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>.</p>
    </LegalLayout>
  );
}
