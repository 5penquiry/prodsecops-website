// PUDICA Autonomy: one platform from V Pilot, five domains. NativePilot is the Workspace & Identity domain.
// Domain descriptions are short positioning lines; confirm with product owners before publication.
export const PROVIDER = {
  name: 'V Pilot Cyber Solutions LLP', role: 'The provider', line: 'Your cybersecurity operating partner.',
  body: 'V Pilot designs, delivers and operates PUDICA Autonomy and its domains, so each organisation has one accountable team.',
  href: 'https://vpilot.org',
};
export const UMBRELLA = { name: 'PUDICA Autonomy', href: 'https://pudica.io', line: '5-Dimensional threat-informed CyberOps, with ATSM orchestrating cases, approvals, specialists and evidence across every domain.' };
export const PLATFORMS = [
  { key: 'native', name: 'NativePilot', icon: 'desktop', tag: 'Workspace & Identity', current: true,
    title: 'Piloted Desktop Infrastructure.', body: 'Identities, devices and desktop models, changed only with customer approval.', href: '/', cta: 'You are here' },
  { key: 'compass', name: 'CompassPilot', icon: 'doc', tag: 'Governance & direction',
    title: 'Risk, privacy and compliance direction.', body: 'Governance that sets the course the other domains operate to.', href: 'https://pudica.io', cta: 'pudica.io' },
  { key: '5pilot', name: '5PilotSecOps', icon: 'shield', tag: 'Security operations',
    title: '5-Dimensional threat-informed operations.', body: 'Detection, response and threat intelligence across five dimensions.', href: 'https://5pilot.com', cta: '5pilot.com' },
  { key: 'prodsecops', name: 'ProdSecOps', icon: 'apps', tag: 'Product security',
    title: 'Security across the software lifecycle.', body: 'Governed security for the applications you build and run.', href: 'https://prodsecops.com', cta: 'prodsecops.com' },
  { key: 'seclab', name: 'SecLab', icon: 'flow', tag: 'Validation',
    title: 'Validate before you execute.', body: 'Changes and responses tested before they reach production.', href: 'https://pudica.io', cta: 'pudica.io' },
];
