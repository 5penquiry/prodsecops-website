// NativePilot site copy (v1.1) — single source of truth. Plain ESM (also read by scripts/postbuild.mjs).
// Category:    Piloted Desktop Infrastructure (PDI)
// Brand story: an emergency parachute recovers after failure; a customised, steerable canopy flies short
//              distances safely without an airport. NativePilot engineers the native desktop into a
//              zero-trust, audit-ready, integrity-validated endpoint — no airport (servers, firewalls, VDI) required.
// Optimised:   cost · resource · security.  Privacy: DPDP-ready protection in the Essentials delivery model.
// Claims guardrails (keep when editing):
//   • Model A runs locally; residual local-OS risk remains. It is not remote-compute isolation.
//   • Model B isolation depends on session configuration (redirection, clipboard, drives, printing).
//   • VPN provides network connectivity. It is not application authorisation or zero trust by itself.
//   • Endpoint and admin audit logs are not session video recording.
//   • NativePilot supports DPDP compliance; the customer remains the Data Fiduciary.
//   • "No servers" applies to in-scope desktops working mainly through Microsoft 365, SaaS and cloud apps.

export const SITE_URL = 'https://nativepilot.com';
export const CONTACT_EMAIL = 'info@vpilot.org';
export const PRIVACY_EMAIL = 'privacy@vpilot.org';
export const SECURITY_EMAIL = 'security@vpilot.org';
export const SUPPORT_EMAIL = 'support@vpilot.org';
// Authenticated NativePilot application (separate host from this marketing site). Confirm before go-live.
export const CONSOLE_URL = 'https://native.vpilot.org';
export const COMPANY = 'V Pilot Cyber Solutions LLP';
export const ADDRESS = 'Suite No. 12, PulseBay 64, South Boulevard, opposite the railway station, Puducherry 605001, India';
export const LEGAL_UPDATED = '29 December 2026';
export const BRAND = 'NativePilot';
export const PROMISE = 'We Pilot Your Security Operations.';
export const DESCRIPTOR = 'Your cybersecurity operating partner';
export const TAGLINE = 'Every desktop. Natively piloted.';
export const CATEGORY = 'Piloted Desktop Infrastructure';
export const ONE_LINE = 'NativePilot is Piloted Desktop Infrastructure: the Windows desktops your people already use, engineered into zero-trust, audit-ready, integrity-validated endpoints, centrally controlled, privacy-protected for the DPDP Act and changed only with your approval.';
export const RESPONSIBILITY_LINE = 'V Pilot operates the agreed service scope. Your organisation approves material changes and remains the Data Fiduciary, responsible for its business data, risk acceptance, legal obligations and management accountability.';
export const PILOT_CTA = 'Book a desktop pilot';

export const SOCIAL = [
  { key: 'linkedin', label: 'V Pilot on LinkedIn', href: 'https://www.linkedin.com/company/vpilotcyber' },
  { key: 'github', label: 'V Pilot on GitHub', href: 'https://github.com/V-Pilot-Cyber-Solutions' },
  { key: 'x', label: 'V Pilot on X', href: '' },
  { key: 'youtube', label: 'V Pilot on YouTube', href: '' },
  { key: 'mail', label: 'Email V Pilot', href: 'mailto:info@vpilot.org' },
];

/* ======================= Hero: five steering lines under one canopy ======================= */
export const HERO_PILLARS = [
  { key: 'identity', label: 'Verified identity', body: 'Every session starts with a known person: Entra ID accounts, multi-factor authentication and Conditional Access, operated to an agreed baseline.' },
  { key: 'device', label: 'Integrity-validated device', body: 'Intune compliance checks encryption, secure boot, protection and patch state before a laptop is trusted to reach business or personal data.' },
  { key: 'data', label: 'Protected personal data', body: 'Customer and employee personal data stays encrypted, inside approved applications and under centrally enforced handling policy.' },
  { key: 'approval', label: 'Approved change', body: 'Policies, groups and assignments change only after an impact preview and the customer approver\u2019s decision.' },
  { key: 'evidence', label: 'Audit-ready evidence', body: 'Every request, approval, deployment and verification is kept as an operational record for leaders, customers and assessors.' },
];

export const CATEGORY_STRIP = [
  { title: 'Zero trust by default', body: 'No device, user or session is trusted because of where it sits. Identity and device posture are verified on every access.', icon: 'key' },
  { title: 'Integrity-validated', body: 'Encryption, secure boot, endpoint protection and patch compliance are checked continuously, not assumed.', icon: 'shield' },
  { title: 'Audit-ready', body: 'Approvals, changes and safeguards produce the evidence auditors and customers ask for, as work happens.', icon: 'doc' },
  { title: 'Privacy-protected', body: 'DPDP-ready safeguards for the personal data your people handle every day, centrally enforced on every endpoint.', icon: 'lock' },
];

/* ======================= The infrastructure burden (used by ProblemStage in Signature.jsx) ======================= */
export const PROBLEM_LINES = ['Laptops leave the building.', 'Personal data travels with them.', 'A server room was built for one audit.', 'Customers ask who can see their data.', 'Every change arrives by email.'];
export const SCATTERED = ['Firewall appliance', 'AD domain controllers', 'VDI server farm', 'VPN concentrator', 'Shared admin accounts', 'Unencrypted laptops', 'Changes by email', 'Screenshot evidence', 'Personal data on USB', 'Unknown apps'];

/* ======================= Brand story: from reserve parachute to piloted canopy ======================= */
export const FLIGHT_STORY = [
  { key: 'reserve', label: 'The reserve parachute', title: 'Built for emergencies.', body: 'Most security is bought like a reserve chute: deployed after something fails, to recover what is left.' },
  { key: 'canopy', label: 'The steerable canopy', title: 'Customised for controlled flight.', body: 'Engineer the same canopy for control and it becomes a way to travel short distances safely, without an airport.' },
  { key: 'piloted', label: 'The piloted canopy', title: 'Instruments, route and landing zone.', body: 'Add a flight plan, instruments and a pilot, and every journey is controlled, recorded and repeatable. That is NativePilot.' },
];
export const FLIGHT_ROUTES = {
  heavy: { label: 'The infrastructure route', short: 'Build the airport first', body: 'Before a small business can travel, it is told to buy and run an airport: firewall appliances, Active Directory servers, VPN concentrators and a VDI farm, each with licences, refresh cycles and specialists.',
    stations: [['Firewall', 'appliance', 'Procure · configure · refresh'], ['AD domain', 'controllers', 'Patch · back up · replicate'], ['VPN', 'concentrator', 'License · scale · monitor'], ['VDI', 'server farm', 'Image · host · capacity'], ['Specialist', 'admins', 'Hire · retain · cover']] },
  piloted: { label: 'The piloted route', short: 'Fly the canopy', body: 'NativePilot engineers the native desktop your people already use into a governed endpoint, steered by five lines of control from one console, and lands directly on secure, audit-ready operations.',
    lines: ['Identity', 'Device integrity', 'Personal data', 'Approval', 'Evidence'] },
};
export const FLIGHT_OPT = [
  { key: 'cost', title: 'Cost-optimised', icon: 'chart',
    heavy: 'Capital spend on appliances, servers and VDI capacity, then the same spend again at every refresh cycle.',
    piloted: 'Microsoft-native controls included in plans many small businesses already license, such as Microsoft 365 Business Premium, with predictable per-user service.' },
  { key: 'resource', title: 'Resource-optimised', icon: 'layers',
    heavy: 'Server rooms, hypervisors, backups and the specialist skills needed to keep every layer running.',
    piloted: 'No customer-managed servers for in-scope desktops. One console, one operating team, one record of what changed.' },
  { key: 'security', title: 'Security-optimised', icon: 'shield',
    heavy: 'A strong perimeter around an office network your people increasingly work outside of.',
    piloted: 'Controls travel with the person and the device: verified identity, integrity-validated endpoint, protected data and approved change.' },
];

/* ======================= DPDP privacy protection ======================= */
export const PRIVACY_ENDPOINTS = ['Owner\u2019s laptop', 'Finance laptop', 'HR laptop', 'Sales laptop', 'Front-desk PC', 'Contractor Cloud PC'];
export const PRIVACY_STAGES = [
  { key: 'map', title: 'Map', head: 'Know where personal data lives.', body: 'Identify which people, devices and applications handle customer and employee personal data, and record it in a privacy register with an owner and a purpose.', safeguard: 'The basis for proportionate safeguards', icon: 'layers' },
  { key: 'protect', title: 'Protect', head: 'Encrypt and contain.', body: 'Disk encryption, approved applications and data-handling policy keep personal data inside managed devices and business apps, not personal drives and chat tools.', safeguard: 'Data security: encryption and similar measures', icon: 'lock' },
  { key: 'control', title: 'Control', head: 'Least access, centrally enforced.', body: 'Multi-factor authentication, device-compliance access and prompt leaver removal, set once in the console and enforced on every endpoint.', safeguard: 'Access control over computer resources', icon: 'key' },
  { key: 'monitor', title: 'Monitor', head: 'See who accessed what.', body: 'Sign-in, device and administrative logs are retained and reviewed so unusual access can be detected and investigated.', safeguard: 'Logs, monitoring and log retention', icon: 'chart' },
  { key: 'respond', title: 'Respond', head: 'Be ready before a breach.', body: 'Lock or wipe a lost device, contain the incident and assemble the facts needed to inform the Data Protection Board and affected people.', safeguard: 'Breach intimation readiness', icon: 'alert' },
  { key: 'erase', title: 'Erase & prove', head: 'Close the loop.', body: 'Retire personal data and devices when the purpose ends, and keep the evidence that every safeguard was operating.', safeguard: 'Erasure and proof that safeguards work', icon: 'doc' },
];
export const DPDP_TIMELINE = [
  { date: '2023-08-11', label: 'Aug 2023', title: 'DPDP Act enacted' },
  { date: '2025-11-13', label: 'Nov 2025', title: 'DPDP Rules notified; phased start' },
  { date: '2026-11-13', label: 'Nov 2026', title: 'Consent Manager provisions' },
  { date: '2027-05-13', label: 'May 2027', title: 'Data Fiduciary obligations in force', key: true },
];
export const DPDP_SAFEGUARDS = [
  ['Data security', 'Encryption, masking or similar protection of personal data', 'BitLocker-encrypted endpoints, app protection, data kept in approved business applications'],
  ['Access control', 'Control access to the computer resources that process personal data', 'MFA, Conditional Access, device compliance, least-privilege groups, prompt leaver removal'],
  ['Visibility', 'Logs, monitoring and review to detect and investigate unauthorised access', 'Sign-in, device and admin logs reviewed in the monthly privacy and endpoint report'],
  ['Continuity', 'Continued processing if data or access is lost, such as backups', 'Business data held in managed cloud storage; a lost laptop is wiped and replaced, not rebuilt'],
  ['Log retention', 'Retain logs for investigation, for one year unless another law requires otherwise', 'Retention configured for in-scope logs; longer-term log storage may need an additional licence or workspace'],
  ['Processor contracts', 'Contracts that oblige processors to maintain safeguards', 'V Pilot acts as your Data Processor under a written agreement'],
  ['Effectiveness', 'Measures that verify the safeguards are working', 'Change ledger, compliance status and evidence pack for the agreed scope'],
];

/* ======================= Piloted Desktop Infrastructure: three models ======================= */
export const PDI_MODELS = [
  { key: 'local', code: 'A', name: 'Managed Local Desktop', short: 'Managed local', icon: 'devices',
    line: 'Work runs on a managed Windows device.',
    body: 'Applications and data are processed on the user\u2019s Entra-joined, Intune-managed laptop. Identity, compliance, encryption, application control and data-protection policies decide what that device may do.',
    runs: 'On the managed endpoint', data: 'On the device, under encryption and data-protection policy', access: 'Entra ID sign-in, MFA and device-compliance Conditional Access',
    controls: ['Intune enrolment and compliance', 'Disk encryption and endpoint protection', 'Approved applications only', 'App protection and data-handling policy', 'Remote lock and wipe'],
    fit: 'Office, sales, finance and knowledge workers using Microsoft 365 and SaaS applications.',
    residual: 'Local operating-system risk remains. A compromised or misused endpoint can still expose data that is processed on it.' },
  { key: 'cloud', code: 'B', name: 'Microsoft Cloud Desktop', short: 'Microsoft cloud', icon: 'cloud',
    line: 'Work runs in Windows 365 or Azure Virtual Desktop.',
    body: 'The desktop executes in Microsoft\u2019s cloud. The user\u2019s device displays the session, while redirection, clipboard, drive and printing policies decide what may leave it.',
    runs: 'In a Windows 365 Cloud PC or Azure Virtual Desktop session', data: 'In the cloud session, subject to redirection policy', access: 'Entra ID sign-in, MFA and Conditional Access on the access device and the session',
    controls: ['Cloud PC or host-pool provisioning', 'Session redirection policy', 'Managed images and patching', 'Access-device trust requirements', 'Persona-based assignment'],
    fit: 'Contractors, offshore teams, bring-your-own-device users and higher-risk data handling.',
    residual: 'Isolation depends on configuration. Clipboard, drive and printer redirection must be set deliberately, and the access device still matters.' },
  { key: 'datacenter', code: 'C', name: 'Secure Customer Data Center Access', short: 'Data-centre access', icon: 'building',
    line: 'Model A or B, connected to your data centre.',
    body: 'A managed local or Microsoft cloud desktop reaches resources in your data centre through VPN or private connectivity, or through VDI you already own. NativePilot governs the desktop side; your network and server controls still decide what each user may reach.',
    runs: 'On Model A or Model B, reaching data-centre resources', data: 'In your data centre and on the governing desktop model', access: 'Desktop-model controls, plus VPN or private connectivity and your application authorisation',
    controls: ['Model A or B as the starting point', 'VPN or private connectivity profiles', 'Per-persona network reach, agreed with you', 'Customer-owned VDI where it already exists', 'Connection and change records'],
    fit: 'Teams that still need line-of-business systems, file servers or regulated data held on-premises.',
    residual: 'A VPN provides connectivity, not authorisation. Application permissions, segmentation and server hardening in your data centre remain explicit decisions.' },
];
export const PDI_COMPARE = [
  { feature: 'Where the desktop executes', values: ['Managed endpoint', 'Microsoft cloud session', 'Model A or B'] },
  { feature: 'Where business data is processed', values: ['On the device', 'In the session', 'Data centre, via A or B'] },
  { feature: 'Identity and Conditional Access', values: [true, true, true] },
  { feature: 'Device compliance required', values: [true, 'For the access device', true] },
  { feature: 'Separates compute from the user\u2019s device', values: [false, 'Depends on configuration', 'Depends on model'] },
  { feature: 'Reaches data-centre resources', values: [false, false, 'VPN or private connectivity'] },
  { feature: 'Approval-governed changes', values: [true, true, true] },
  { feature: 'Operational evidence', values: [true, true, true] },
];
export const PDI_LIMITS = [
  ['A managed laptop is not an isolated desktop.', 'Model A reduces risk on the endpoint. It does not move processing away from it.'],
  ['A VPN is not zero trust.', 'Network connectivity still needs identity, device trust and application authorisation behind it.'],
  ['Audit logs are not session recordings.', 'NativePilot records administrative and operational events. It does not film user sessions.'],
  ['Support is not compliance.', 'NativePilot supports your DPDP obligations. Your organisation remains the Data Fiduciary.'],
];

/* ======================= Operating model (five responsibilities) ======================= */
export const OPERATING = [
  { key: 'identity', title: 'Identity operations', body: 'Accounts, groups, authentication methods, Conditional Access and joiner, mover and leaver events, run to an agreed baseline.', icon: 'identity' },
  { key: 'device', title: 'Device operations', body: 'Intune enrolment, compliance, configuration profiles, updates, endpoint protection and remote actions for managed devices.', icon: 'devices' },
  { key: 'privacy', title: 'Privacy operations', body: 'Personal-data map, privacy register, data-handling policy, log review and breach-response readiness for the agreed scope.', icon: 'lock' },
  { key: 'change', title: 'Change governance', body: 'Every material change is scoped, previewed, approved by the customer and verified after deployment.', icon: 'flow' },
  { key: 'evidence', title: 'Evidence and assurance', body: 'Records of what was operated, changed, excepted and decided, ready for leadership reviews, customer questionnaires and audits.', icon: 'doc' },
];

/* ======================= How NativePilot works: six controls ======================= */
export const STEPS = [
  { n: '01', key: 'person', title: 'Verify the person', body: 'Entra ID identity, multi-factor authentication and Conditional Access establish who is asking before anything else happens.', icon: 'identity' },
  { n: '02', key: 'device', title: 'Validate device integrity', body: 'Intune compliance checks encryption, secure boot, protection and updates before a device can reach business or personal data.', icon: 'devices' },
  { n: '03', key: 'desktop', title: 'Assign the desktop model', body: 'Each persona receives Model A, B or C, based on the data it handles and the risk the business accepts.', icon: 'desktop' },
  { n: '04', key: 'data', title: 'Protect personal data', body: 'Approved applications, app protection and data-handling policy follow the person into every model.', icon: 'lock' },
  { n: '05', key: 'approve', title: 'Approve every change', body: 'Policies and assignments change only through a scoped preview and a recorded customer approval.', icon: 'check' },
  { n: '06', key: 'evidence', title: 'Preserve evidence', body: 'Requests, approvals, deployments and verifications are kept as audit-ready records, tenant by tenant.', icon: 'doc' },
];

/* ======================= Governed administration: the change flow ======================= */
export const CHANGE_FLOW = [
  { key: 'request', title: 'Request', actor: 'Administrator', body: 'A change is raised against a named customer workspace: a policy, a group assignment, a desktop or a connectivity profile.', record: 'Change requested, with reason and requester' },
  { key: 'scope', title: 'Scope', actor: 'NativePilot', body: 'The change is resolved against that customer\u2019s own groups and devices only. Groups from other customers are never in the picker.', record: 'Target scope resolved to customer groups' },
  { key: 'preview', title: 'Preview', actor: 'NativePilot', body: 'Approvers see what will change, for whom and on how many devices, before anything is applied.', record: 'Impact preview attached' },
  { key: 'approve', title: 'Approve', actor: 'Customer approver', body: 'A named approver in the customer organisation accepts or rejects. Whoever requested a change cannot approve it.', record: 'Decision recorded with approver identity' },
  { key: 'deploy', title: 'Deploy', actor: 'Bounded execution', body: 'Only the approved change is applied to Intune or Entra ID. Anything outside the approval is refused.', record: 'Deployment applied within approved scope' },
  { key: 'verify', title: 'Verify', actor: 'V Pilot operations', body: 'Status is checked after rollout. Failures and exceptions are visible, assigned and followed up.', record: 'Outcome verified, exceptions logged' },
];

/* ======================= Customer-scoped delivery ======================= */
export const SCOPE_CUSTOMERS = [
  { key: 'abc', name: 'Customer ABC', team: 'ABC delivery team', people: 12, model: 'Model B · Cloud PC', approver: 'ABC security lead', reach: 'ABC applications only' },
  { key: 'def', name: 'Customer DEF', team: 'DEF delivery team', people: 7, model: 'Model C · via Model A', approver: 'DEF IT manager', reach: 'DEF data centre over VPN' },
  { key: 'ghi', name: 'Customer GHI', team: 'GHI delivery team', people: 20, model: 'Model A · managed laptop', approver: 'GHI compliance officer', reach: 'GHI Microsoft 365 tenant' },
];
export const SCOPE_ARTEFACTS = [
  { key: 'policies', title: 'Desktop and device policies', icon: 'devices' },
  { key: 'approvals', title: 'Customer approvers', icon: 'check' },
  { key: 'dashboard', title: 'Customer dashboard', icon: 'chart' },
  { key: 'evidence', title: 'Evidence pack', icon: 'doc' },
];
export const DELIVERY_POINTS = [
  'Each customer engagement gets its own groups, policies, desktop model and approvers',
  'Staff working for Customer ABC never see Customer DEF assignments, dashboards or evidence',
  'Unrelated internal groups of the service provider are never exposed to a customer',
  'Customers receive their own operational evidence for questionnaires and audits',
];

/* ======================= Visible operations (dashboard) ======================= */
export const DASH_TILES = [
  { key: 'people', title: 'Identities', body: 'Who has access, by persona, and what changed.', metric: 'Access reviewed', icon: 'identity' },
  { key: 'devices', title: 'Device integrity', body: 'Which devices are compliant, drifting or need attention.', metric: 'Compliance', icon: 'devices' },
  { key: 'privacy', title: 'Personal data', body: 'Where personal data is handled and which safeguards apply.', metric: 'Privacy register', icon: 'lock' },
  { key: 'changes', title: 'Changes', body: 'Requested, approved, deployed and verified.', metric: 'Change ledger', icon: 'flow' },
  { key: 'exceptions', title: 'Exceptions', body: 'What cannot meet the baseline yet, and why.', metric: 'Open exceptions', icon: 'alert' },
  { key: 'decisions', title: 'Decisions', body: 'What needs your approver or risk owner.', metric: 'Awaiting you', icon: 'check' },
];
export const DASH_BARS = [
  { label: 'Devices compliant with baseline', w: '88%' },
  { label: 'Changes approved before deployment', w: '100%' },
  { label: 'Devices encrypted', w: '96%' },
];

/* ======================= Personas ======================= */
export const TEAMS = [
  { title: 'Owners and office teams', body: 'Model A on a managed laptop with Microsoft 365, approved apps and DPDP-ready data handling.', icon: 'devices' },
  { title: 'Contractors and partners', body: 'Model B on a Cloud PC, so the work stays in the session when the engagement ends.', icon: 'cloud' },
  { title: 'Offshore delivery teams', body: 'Customer-scoped desktops, approvers and evidence for every client you serve.', icon: 'layers' },
  { title: 'Finance and HR', body: 'Tighter handling of salary, identity and customer records, and faster leaver handling.', icon: 'lock' },
  { title: 'Engineers and administrators', body: 'Privileged work on separate, approved desktops with recorded changes.', icon: 'key' },
  { title: 'Teams on legacy systems', body: 'Model C reaches your data centre without pretending the VPN is the control.', icon: 'building' },
];

/* ======================= Delivery models (packages) ======================= */
export const MODELS = [
  { key: 'essentials', name: 'NativePilot Essentials', short: 'Essentials', icon: 'lock', featured: true, badge: 'Built for SMBs', line: 'A DPDP-ready, centrally controlled desktop.', goal: 'Privacy-protected essentials',
    for: 'For small businesses that handle customer or employee personal data and need secure, centrally controlled endpoints without buying servers, firewall appliances or VDI.',
    message: 'Endpoint security and privacy protection, set up and centrally watched by V Pilot. Your nominated owner approves.',
    highlights: ['Zero-trust baseline: MFA and device-compliance access', 'Integrity-validated, encrypted Windows endpoints', 'One central console for every device', 'Personal-data map and privacy register', 'Breach-response runbook and lost-device wipe', 'Leaver access removal and device retirement', 'Monthly privacy and endpoint report'] },
  { key: 'comanaged', name: 'NativePilot Co-Managed', short: 'Co-Managed', icon: 'flow', line: 'We operate together. You approve.', goal: 'Shared operations',
    for: 'For organisations that want V Pilot engineers to design and run changes while their own team keeps approval and day-to-day ownership.',
    message: 'V Pilot proposes and operates. Your approvers decide.',
    highlights: ['Everything in Essentials', 'Desktop model design per persona (A, B, C)', 'V Pilot engineers prepare and deploy changes', 'Monthly operations, privacy and exception review', 'Joint runbooks and breach coordination', 'Leadership operations report'] },
  { key: 'managed', name: 'NativePilot Managed', short: 'Managed', icon: 'shield', line: 'V Pilot operates the desktop estate.', goal: 'Fully managed',
    for: 'For organisations that want V Pilot to operate identities, devices, desktops and privacy safeguards as an extended team, within the scope you approve.',
    message: 'An extended team that operates, records and reports.',
    highlights: ['Everything in Co-Managed', 'Day-to-day identity, device and desktop operations', 'Joiner, mover and leaver handling', 'Patching, updates and compliance remediation', 'Service desk for in-scope users', 'Priority service levels'] },
];
export const BANDS = [
  { key: 'team', name: 'Team', range: '10 to 70 users' },
  { key: 'growth', name: 'Growth', range: '71 to 200 users' },
  { key: 'scale', name: 'Scale', range: '201 to 300 users' },
  { key: 'beyond', name: 'Beyond 300', range: 'More than 300 users' },
];
export const NEEDS = [
  { key: 'essentials', title: 'Protect our devices and personal data', body: 'We handle customer or employee data and need DPDP-ready protection without an IT team or servers.' },
  { key: 'comanaged', title: 'Operate it together with us', body: 'We have some IT capacity and want V Pilot engineers on the changes, with our people approving.' },
  { key: 'managed', title: 'Operate it for us', body: 'We want an extended team to run identities, devices, desktops and privacy safeguards in our approved scope.' },
];
export const PLAN_MATRIX = [
  { group: 'Zero-trust, integrity-validated endpoints' },
  { feature: 'MFA and device-compliance Conditional Access', values: [true, true, true] },
  { feature: 'Encryption, secure boot and protection checks', values: [true, true, true] },
  { feature: 'Central console for every enrolled device', values: [true, true, true] },
  { feature: 'Lost-device lock and wipe', values: [true, true, true] },
  { group: 'DPDP privacy protection' },
  { feature: 'Personal-data map and privacy register', values: [true, true, true] },
  { feature: 'Data-handling policy on endpoints', values: [true, true, true] },
  { feature: 'Sign-in, device and admin log review', values: ['Monthly', 'Monthly', 'Monthly, with alerting'] },
  { feature: 'Breach-response readiness', values: ['Runbook', 'Runbook and coordination', 'V Pilot coordinates'] },
  { feature: 'Erasure and device-retirement records', values: [true, true, true] },
  { group: 'Piloted Desktop Infrastructure' },
  { feature: 'Model A managed local desktop', values: [true, true, true] },
  { feature: 'Model B cloud desktops and Model C data-centre access', values: ['Add-on', true, true] },
  { feature: 'Persona-based desktop model design', values: ['Standard baseline', true, true] },
  { group: 'Governed administration' },
  { feature: 'Customer approval before material change', values: [true, true, true] },
  { feature: 'Separation of requester and approver', values: [true, true, true] },
  { feature: 'Post-deployment verification', values: ['V Pilot', 'With V Pilot', 'V Pilot'] },
  { group: 'Operations' },
  { feature: 'Identity and joiner, mover, leaver operations', values: ['Standard changes', 'Shared', true] },
  { feature: 'Updates and compliance remediation', values: ['Monitored', 'Shared', true] },
  { feature: 'Service desk for in-scope users', values: [false, false, true] },
  { group: 'Service' },
  { feature: 'Service levels', values: ['Standard', 'Standard', 'Priority'] },
];
export const PRICING_SIGNAL = 'Predictable per-user pricing. A tailored proposal within two business days of your scope review.';

/* ======================= Desktop pilot ======================= */
export const PILOT = {
  name: 'NativePilot Desktop Pilot',
  promise: 'Prove the piloted desktop before you move everyone.',
  lede: 'Run NativePilot with a representative group of users, devices and personas. We map where personal data lives, assign each persona the right desktop model, establish the controls, operate them through real changes and approvals, and give leadership a clear recommendation.',
  notThis: 'This is not a free trial or a product demonstration. It is a bounded operational engagement that produces evidence for a business decision.',
};
export const PILOT_STAGES = [
  { n: '01', key: 'understand', title: 'Understand', head: 'How your people work today', body: 'We review personas, devices, identities, applications, where personal data is handled, existing servers, VPN or VDI, and who approves change today.', deliverable: 'Current-State & Privacy Brief', detail: 'Personas, personal-data touchpoints, dependencies and responsibilities, in one brief.' },
  { n: '02', key: 'design', title: 'Design', head: 'Assign the right desktop model', body: 'Each persona is mapped to Model A, B or C with its controls, its privacy safeguards, its residual risk and the approver who accepts it.', deliverable: 'Desktop Model & Safeguard Map', detail: 'Persona → model → controls → safeguards → residual risk → approver.' },
  { n: '03', key: 'establish', title: 'Establish', head: 'Bring the pilot estate under control', body: 'We establish the identity, device-integrity, data-protection and desktop baseline for the pilot cohort, with every change passing through approval.', deliverable: 'Configured Pilot Estate', detail: 'Enrolled devices, encrypted endpoints, approved policies, open dependencies and exceptions.' },
  { n: '04', key: 'operate', title: 'Operate', head: 'Run it as NativePilot would', body: 'We operate the pilot: joiners and leavers, policy changes, compliance drift, log review, desktop requests and escalations, all through the governed change flow.', deliverable: 'Change & Operations Ledger', detail: 'What was requested, approved, deployed and verified, and by whom.' },
  { n: '05', key: 'evidence', title: 'Evidence', head: 'Show leadership what happened', body: 'A concise leadership view of identities, device integrity, personal-data safeguards, changes, exceptions and the decisions that remain yours.', deliverable: 'Leadership Assurance Report', detail: 'Endpoints, privacy safeguards and changes on a single leadership view.' },
  { n: '06', key: 'decide', title: 'Decide', head: 'Choose the operating path', body: 'We recommend the next step honestly: Essentials, Co-Managed or Managed, or an alternative where another architecture fits better.', deliverable: 'Recommended Operating Path', detail: 'Delivery model, desktop model mix and rollout plan, or an honest alternative.' },
];
export const PILOT_OUTCOMES = [
  { key: 'essentials', title: 'Proceed with Essentials', body: 'DPDP-ready, centrally controlled endpoints for a small business, watched by V Pilot.' },
  { key: 'comanaged', title: 'Proceed with Co-Managed', body: 'V Pilot engineers run changes with you; your approvers keep the decisions.' },
  { key: 'managed', title: 'Proceed with Managed', body: 'V Pilot operates the desktop estate as an extended team.' },
  { key: 'alternative', title: 'Alternative architecture', body: 'Some workloads belong on retained infrastructure, existing VDI or another PUDICA Autonomy domain. We will say so.' },
];
export const PILOT_FIT = [
  'Handle customer or employee personal data on laptops and in Microsoft 365',
  'Want DPDP-ready safeguards in place before the obligations apply',
  'Would rather not buy servers, firewall appliances or VDI to protect desktops',
  'Have contractors, offshore teams or customer-dedicated delivery staff',
  'Need approvals and evidence for administrative change',
];
export const PILOT_NOT_FIT = [
  'Desktop estates that are not Windows-based',
  'Workloads that require specialised, certified VDI configurations',
  'Environments where Microsoft cloud services are not permitted',
  'Organisations without a named owner for approvals and privacy',
];

/* ======================= Assurance ======================= */
export const ASSURANCE_USES = ['DPDP safeguard evidence', 'Customer security questionnaires', 'Change-management evidence', 'Access reviews', 'Risk decisions', 'ISO/IEC 27001-based management processes'];
export const RESPONSIBILITY = [
  ['Provide the NativePilot platform and desktop model catalogue', 'V Pilot', ''],
  ['Configure and centrally monitor the endpoint and privacy baseline', 'V Pilot', ''],
  ['Operate identities, devices and desktops in the agreed scope', 'V Pilot', ''],
  ['Keep operational, change and safeguard records for the agreed scope', 'V Pilot', ''],
  ['Approve material changes and accept residual risk', '', 'You'],
  ['Act as Data Fiduciary: notices, consent, rights requests and legal obligations', '', 'You'],
];
export const TRUST = [
  { title: 'Customer-scoped workspaces', body: 'Every record, group and policy is scoped to one customer workspace and checked on every request.' },
  { title: 'Single sign-on', body: 'Named accounts and multi-factor authentication. No shared administrator passwords.' },
  { title: 'Customer approval', body: 'Material changes are deployed only after a recorded approval by the customer\u2019s approver.' },
  { title: 'Separation of duties', body: 'Whoever requests a change cannot approve it.' },
  { title: 'Bounded execution', body: 'Deployment applies only what was approved, to the scope that was approved.' },
  { title: 'Recorded operations', body: 'Requests, approvals, deployments and verifications are time-stamped for the agreed scope.' },
];

/* ======================= Solutions ======================= */
export const SOLUTIONS = [
  { slug: 'protect-personal-data', menu: 'Protect personal data under DPDP', plan: 'essentials', model: 'local', icon: 'lock', title: 'DPDP-ready protection for the personal data on every desktop.',
    voice: '"We hold customer and employee records on a dozen laptops. The DPDP obligations are coming, and I can\'t afford a security team or a server room."',
    problem: 'Personal data sits on unencrypted laptops, personal drives and chat apps. Leavers keep access, and nobody can show which safeguards are operating.',
    answer: 'NativePilot Essentials maps where personal data is handled, encrypts and controls every endpoint from one console, reviews access logs and keeps a breach-response runbook ready, supporting your obligations as Data Fiduciary.',
    outcomes: ['A personal-data map and privacy register', 'Encrypted, integrity-validated endpoints', 'Access only from compliant devices with MFA', 'Lost devices locked or wiped centrally', 'Evidence that safeguards are operating'], proof: 'A privacy and endpoint baseline across a representative group of users and laptops.' },
  { slug: 'secure-managed-laptops', menu: 'Secure managed laptops', plan: 'essentials', model: 'local', icon: 'devices', title: 'Laptops that are trusted before they reach business data.',
    voice: '"Our people work from laptops everywhere. I need to know each one is managed, encrypted and compliant, without building a server room to prove it."',
    problem: 'Devices drift from their baseline, leavers keep access, and nobody can show which laptops are actually compliant.',
    answer: 'NativePilot runs Model A: Entra-joined, Intune-managed laptops with compliance-based Conditional Access, encryption, approved applications and data-handling policy, changed only through approval.',
    outcomes: ['Only compliant devices reach business data', 'Encryption and endpoint protection verified', 'Approved applications only', 'Leavers lose access promptly', 'Residual local risk stated, not hidden'], proof: 'A pilot cohort of laptops brought to the agreed baseline with every change approved.' },
  { slug: 'adopt-cloud-desktops', menu: 'Adopt Microsoft cloud desktops', plan: 'managed', model: 'cloud', icon: 'cloud', title: 'Cloud desktops for the people who should not hold the data.',
    voice: '"Contractors and offshore staff need our systems for a few months. I don\'t want our data on devices we\'ll never see again."',
    problem: 'Temporary and external users receive full access from unmanaged devices, and data leaves with them.',
    answer: 'NativePilot runs Model B: Windows 365 Cloud PCs or Azure Virtual Desktop sessions assigned by persona, with redirection policy set deliberately and access-device requirements enforced.',
    outcomes: ['Desktops assigned by persona', 'Clipboard, drive and print redirection set deliberately', 'Access removed with the engagement', 'Managed images and patching', 'Configuration-dependent isolation, stated clearly'], proof: 'One contractor or offshore persona moved to Cloud PCs with an agreed redirection policy.' },
  { slug: 'reach-your-data-center', menu: 'Reach your data centre securely', plan: 'comanaged', model: 'datacenter', icon: 'building', title: 'Data-centre access that does not pretend the VPN is the control.',
    voice: '"Our core application still runs in our own data centre. We can\'t move it this year, but we can\'t keep a flat VPN either."',
    problem: 'Every user receives the same broad VPN reach, and nobody can say who can access which server.',
    answer: 'NativePilot runs Model C: a Model A or B desktop that reaches your data centre through VPN, private connectivity or your existing VDI, with per-persona reach agreed with you and recorded.',
    outcomes: ['Model A or B as the trusted starting point', 'Per-persona connectivity profiles', 'Your application authorisation kept in place', 'Customer-owned VDI used where it already exists', 'Connection changes approved and recorded'], proof: 'One persona reaching one data-centre application through an approved connectivity profile.' },
  { slug: 'serve-customers-securely', menu: 'Serve customers from scoped desktops', plan: 'managed', model: 'cloud', icon: 'layers', title: 'One delivery team. Every customer kept separate.',
    voice: '"We deliver for six clients from the same office. Each one asks how we keep their data and approvals apart from everyone else\'s."',
    problem: 'Delivery staff share devices, jump boxes and admin groups across clients, and evidence is assembled by hand.',
    answer: 'NativePilot gives each customer engagement its own workspace: scoped groups, policies, desktop model, approvers, dashboard and evidence, without exposing your unrelated internal groups.',
    outcomes: ['Customer-scoped policies and groups', 'Customer approvers for customer changes', 'A separate dashboard per customer', 'Evidence packs per engagement', 'No cross-customer visibility'], proof: 'One client engagement operated in its own NativePilot workspace for the pilot period.' },
  { slug: 'govern-intune-changes', menu: 'Govern Intune and Entra changes', plan: 'comanaged', model: 'local', icon: 'flow', title: 'Administrative change your customers can approve and audit.',
    voice: '"One wrong assignment can lock out half the company. I need a preview and an approval before anyone touches production policy."',
    problem: 'Policy and group changes are made directly in admin portals, with no preview, approval or reliable record.',
    answer: 'NativePilot puts every material Intune and Entra ID change through request, scope, preview, approval, bounded deployment and verification, and keeps the ledger.',
    outcomes: ['Impact preview before approval', 'Requester and approver separated', 'Only approved scope is deployed', 'Verification after rollout', 'A complete change ledger'], proof: 'A month of real changes run through the governed change flow.' },
  { slug: 'rationalise-vdi', menu: 'Replace servers and legacy VDI', plan: 'comanaged', model: 'cloud', icon: 'server', title: 'Keep infrastructure where it earns its place. Retire it where it doesn\'t.',
    voice: '"We built a VDI farm and a domain controller for one audit. Now they are our most expensive way to open email."',
    problem: 'Servers, VDI and VPN appliances are applied to everyone, regardless of the data each persona actually handles.',
    answer: 'NativePilot maps each persona to Model A, B or C. Whether that reduces, replaces or retains existing servers and VDI is decided through assessment and recorded as a risk decision you approve.',
    outcomes: ['Persona-by-persona model assessment', 'Residual risk stated for every model', 'Decisions recorded and approved by you', 'Existing infrastructure retained where justified', 'A phased, reversible rollout plan'], proof: 'A Desktop Model Map for a representative part of the business.' },
];

export const FAQS = [
  ['What is NativePilot?', 'NativePilot is Piloted Desktop Infrastructure: the Windows desktops your people already use, engineered into zero-trust, audit-ready, integrity-validated endpoints, centrally controlled, privacy-protected and changed only with your approval. It is the Workspace and Identity domain of PUDICA Autonomy, provided by V Pilot.'],
  ['Why a parachute?', 'Most people think of a parachute as an emergency system. Customised and steered, the same canopy becomes a safe, controlled way to travel short distances without an airport. NativePilot does the same for small businesses: controlled, secure operations without first building server, firewall and VDI infrastructure.'],
  ['Do we still need a firewall appliance, AD servers or VDI?', 'For in-scope desktops that work mainly through Microsoft 365, SaaS and cloud applications, NativePilot does not require customer-managed servers, VDI or a VPN appliance. Your internet connection and any on-premises systems still need appropriate protection, and some workloads genuinely need infrastructure. We assess that honestly.'],
  ['How does NativePilot help with the DPDP Act?', 'NativePilot Essentials puts reasonable security safeguards in place on your endpoints: a personal-data map, encryption, access control, log review, breach-response readiness and erasure records, with evidence that they are operating. It supports your compliance; your organisation remains the Data Fiduciary.'],
  ['When do the DPDP obligations apply?', 'The DPDP Rules were notified in November 2025 with phased commencement. The main Data Fiduciary obligations, including security safeguards and breach intimation, apply from May 2027. Organisations are using the time before then to put safeguards in place and test them.'],
  ['Does NativePilot replace our VDI?', 'Sometimes. Each persona is assessed against Models A, B and C. Some VDI is replaced, some is retained, and the decision is recorded as a risk decision you approve.'],
  ['Do you record user sessions?', 'No. NativePilot keeps administrative and operational records. Audit logs are not session video recordings.'],
];

/* ======================= SEO per route ======================= */
export const SEO = {
  '/': ['NativePilot | Piloted Desktop Infrastructure by V Pilot', 'Zero-trust, audit-ready, integrity-validated desktops with DPDP-ready privacy protection, centrally controlled. No servers, firewall appliances or VDI required for in-scope desktops.'],
  '/dpdp-protection': ['DPDP Privacy Protection for SMB Desktops | NativePilot', 'DPDP-ready safeguards on every endpoint: personal-data map, encryption, access control, log review, breach readiness and erasure, centrally controlled.'],
  '/desktop-models': ['Desktop Models A, B and C | NativePilot', 'Managed local desktop, Microsoft cloud desktop and secure data-centre access: where each model runs, what it controls and the risk it leaves.'],
  '/governed-administration': ['Governed Intune & Entra Administration | NativePilot', 'Request, scope, preview, approve, deploy and verify: approval-governed changes to Intune and Entra ID, with a complete change ledger.'],
  '/delivery-teams': ['Customer-Scoped Delivery Teams | NativePilot', 'Serve every customer from scoped desktops, policies, approvers, dashboards and evidence, without exposing unrelated groups.'],
  '/how-it-works': ['How NativePilot Works | Six Controls', 'Verify the person, validate device integrity, assign the desktop model, protect personal data, approve every change and preserve evidence.'],
  '/pilot': ['Desktop Pilot | NativePilot by V Pilot', 'Prove the piloted desktop with a representative group of personas. Six stages, six deliverables and an honest recommendation.'],
  '/packages': ['Delivery Models & Pricing | NativePilot', 'NativePilot Essentials, Co-Managed and Managed: DPDP-ready desktops for SMBs, with as much V Pilot operation as you need.'],
  '/solutions': ['Solutions | NativePilot by V Pilot', 'Protect personal data under DPDP, secure managed laptops, adopt cloud desktops, reach your data centre, serve customers securely and replace legacy VDI.'],
  '/assurance': ['Assurance & Responsibility | NativePilot', 'Operational evidence, DPDP safeguard records, approval records and a clear model of what V Pilot operates and what you decide.'],
  '/contact': ['Book a Desktop Pilot | NativePilot', 'Tell V Pilot about your people, devices and personal data and book a NativePilot desktop pilot.'],
  '/privacy': ['Privacy Notice (DPDP Act, 2023) | V Pilot', 'How V Pilot Cyber Solutions LLP processes personal data under India\'s Digital Personal Data Protection Act, 2023.'],
  '/trust': ['Trust Centre | NativePilot', 'Customer-scoped workspaces, approval-governed change, separation of duties, bounded execution and recorded operations.'],
  '/terms': ['Terms of Use | nativepilot.com', 'Terms that apply when you use the NativePilot website operated by V Pilot Cyber Solutions LLP.'],
  '/cookies': ['Cookie Notice | nativepilot.com', 'This website sets no cookies and uses no analytics or advertising trackers.'],
};

/* ======================= Navigation ======================= */
const S = (slug) => { const s = SOLUTIONS.find((x) => x.slug === slug); return { label: s.menu, to: `/solutions/${s.slug}`, desc: s.title, icon: s.icon }; };
const M = (key) => { const m = PDI_MODELS.find((x) => x.key === key); return { label: `Model ${m.code} · ${m.name}`, to: `/desktop-models#${m.key}`, desc: m.line, icon: m.icon }; };
export const NAV = [
  { label: 'Platform', to: '/how-it-works', intro: 'Piloted Desktop Infrastructure: native desktops engineered into zero-trust, audit-ready, integrity-validated endpoints, centrally controlled and privacy-protected.',
    columns: [
      { title: 'NativePilot', items: [
        { label: 'The controlled-flight model', to: '/#flight', desc: 'Secure operations without building the airport', icon: 'arrow' },
        { label: 'How NativePilot works', to: '/how-it-works', desc: 'Six controls, from identity to evidence', icon: 'shield' },
        { label: 'Governed administration', to: '/governed-administration', desc: 'Request, scope, preview, approve, deploy, verify', icon: 'flow' },
        { label: 'Customer-scoped delivery', to: '/delivery-teams', desc: 'Serve every customer without crossing boundaries', icon: 'layers' } ] },
      { title: 'Protect', items: [
        { label: 'DPDP privacy protection', to: '/dpdp-protection', desc: 'Personal-data safeguards on every endpoint', icon: 'lock' },
        { label: 'Visible operations', to: '/#visible', desc: 'The leadership view of your desktop estate', icon: 'chart' },
        { label: 'PUDICA Autonomy', to: '/#portfolio', desc: 'NativePilot is the Workspace & Identity domain', icon: 'cloud' } ] } ],
    feature: { kicker: 'DPDP-ready', title: 'Privacy protection, built into the desktop.', body: 'Map, protect, control, monitor, respond and erase, from one console. Data Fiduciary obligations apply from May 2027.', to: '/dpdp-protection', cta: 'See DPDP protection' } },
  { label: 'Desktop models', to: '/desktop-models', intro: 'Three honest desktop models. Each states where work runs, where data lives and the risk it leaves behind.',
    columns: [
      { title: 'Three models', items: [M('local'), M('cloud'), M('datacenter')] },
      { title: 'Decide', items: [
        { label: 'Compare the models', to: '/desktop-models#compare', desc: 'Execution, data, access and isolation side by side', icon: 'chart' },
        { label: 'What each model does not do', to: '/desktop-models#limits', desc: 'VPN, isolation and recording, stated plainly', icon: 'alert' } ] } ],
    feature: { kicker: 'Per persona', title: 'Not everyone needs VDI. Some people do.', body: 'Map each persona to Model A, B or C in a desktop pilot.', to: '/pilot', cta: 'Plan a pilot' } },
  { label: 'Solutions', to: '/solutions', intro: 'Start from the problem in your own words. NativePilot brings the model, the controls and the evidence.',
    columns: [{ title: 'Protect', items: [S('protect-personal-data'), S('secure-managed-laptops'), S('adopt-cloud-desktops'), S('reach-your-data-center')] }, { title: 'Operate', items: [S('serve-customers-securely'), S('govern-intune-changes'), S('rationalise-vdi')] }],
    feature: { kicker: 'For small businesses', title: 'No server room. No firewall appliance. No VDI farm.', body: 'Secure, DPDP-ready desktops with Essentials.', to: '/solutions/protect-personal-data', cta: 'See how' } },
  { label: 'Delivery & pricing', to: '/packages', intro: 'Choose how much V Pilot operates. Your approvers keep the decisions in every model.',
    columns: [
      { title: 'Delivery models', items: MODELS.map((m) => ({ label: m.name, to: `/packages#${m.key}`, desc: m.line, icon: m.icon })) },
      { title: 'Start', items: [
        { label: 'Desktop pilot', to: '/pilot', desc: 'Six stages, six deliverables, one recommendation', icon: 'check' },
        { label: 'Find your delivery model', to: '/packages#selector', desc: 'Two questions, one recommendation', icon: 'arrow' },
        { label: 'Compare delivery models', to: '/packages#compare', desc: 'Everything included, side by side', icon: 'layers' } ] } ],
    feature: { kicker: 'Pricing', title: 'Predictable per-user pricing.', body: 'A tailored proposal within two business days of your scope review.', to: '/contact', cta: 'Request a proposal' } },
  { label: 'Assurance', to: '/assurance', intro: 'Evidence should come from operations, not an audit scramble.',
    columns: [
      { title: 'Assurance', items: [
        { label: 'Evidence from operations', to: '/assurance', desc: 'What the records support', icon: 'doc' },
        { label: 'DPDP safeguards', to: '/dpdp-protection#safeguards', desc: 'How endpoint controls map to safeguards', icon: 'lock' },
        { label: 'Responsibility model', to: '/assurance#responsibility', desc: 'V Pilot operates; you decide', icon: 'layers' } ] },
      { title: 'Trust', items: [
        { label: 'Trust centre', to: '/trust', desc: 'How workspaces and changes are protected', icon: 'shield' },
        { label: 'Privacy notice', to: '/privacy', desc: 'Under the DPDP Act, 2023', icon: 'lock' } ] } ],
    feature: { kicker: 'Your data, your decisions', title: 'V Pilot operates. You stay in charge.', body: 'You keep your data, your approvals and every risk decision.', to: '/assurance#responsibility', cta: 'See the model' } },
];
