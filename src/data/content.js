// zPilot Cloud site copy (v6.0) — single source of truth. Plain ESM (also read by scripts/postbuild.mjs).
// Category:   the managed secure workspace
// Descriptor: built on a serverless zero-trust core
// Operator:   provisioned, secured, supported and operated by V Pilot
// Narrative layers: business outcome → operated workspace → architecture → evidence → pilot.

export const SITE_URL = 'https://prodsecops.com';
export const CONTACT_EMAIL = 'info@vpilot.org';
export const PRIVACY_EMAIL = 'privacy@vpilot.org';
export const SECURITY_EMAIL = 'security@vpilot.org';
export const SUPPORT_EMAIL = 'support@vpilot.org';
export const CONSOLE_URL = 'https://console.prodsecops.com';
export const COMPANY = 'V Pilot Cyber Solutions LLP';
export const ADDRESS = 'Suite No. 12, PulseBay 64, South Boulevard, opposite the railway station, Puducherry 605001, India';
export const LEGAL_UPDATED = '13 December 2026';
export const PROMISE = 'We Pilot Your Security Operations.';
export const DESCRIPTOR = 'Your cybersecurity operating partner';
export const TAGLINE = 'Zero trust. Securely piloted.';
export const CATEGORY = 'The managed secure workspace';
export const ONE_LINE = 'The managed secure workspace for growing businesses, built on a serverless zero-trust core and operated by V Pilot.';
export const RESPONSIBILITY_LINE = 'V Pilot operates the agreed service scope. Your organisation remains responsible for its business data, material risk decisions, legal obligations and management accountability.';
export const PILOT_CTA = 'Book a secure workspace pilot';

export const SOCIAL = [
  { key: 'linkedin', label: 'V Pilot on LinkedIn', href: 'https://www.linkedin.com/company/vpilotcyber' },
  { key: 'github', label: 'V Pilot on GitHub', href: 'https://github.com/V-Pilot-Cyber-Solutions' },
  { key: 'x', label: 'V Pilot on X', href: '' },
  { key: 'youtube', label: 'V Pilot on YouTube', href: '' },
  { key: 'mail', label: 'Email V Pilot', href: 'mailto:info@vpilot.org' },
];

/* ======================= Hero ======================= */
export const HERO_PILLARS = [
  { key: 'workspace', label: 'Workspace management', body: 'V Pilot provisions and manages business identities, enrolled devices and approved applications.' },
  { key: 'it', label: 'IT operations', body: 'A managed service desk, user lifecycle, software, patching and day-to-day IT changes.' },
  { key: 'security', label: 'Security operations', body: 'Identity, endpoint, access and incident controls are monitored and operated within the agreed scope.' },
  { key: 'assurance', label: 'Operational assurance', body: 'Leadership receives records of control status, exceptions, changes and decisions requiring attention.' },
  { key: 'compliance', label: 'Compliance operations', body: 'Risk, privacy, supplier and ISMS processes are supported according to your selected package and obligations.' },
];

export const CATEGORY_STRIP = [
  { title: 'Managed workspace', body: 'Devices, identities and applications brought under an agreed operating baseline.', icon: 'layers' },
  { title: 'Secure operations', body: 'Day-to-day IT and cybersecurity operations delivered by V Pilot.', icon: 'shield' },
  { title: 'Serverless core', body: 'Designed for cloud-first organisations without a customer-managed server core for in-scope services.', icon: 'cloud' },
  { title: 'Operational evidence', body: 'See what is being operated, what changed and where decisions are required.', icon: 'doc' },
];

/* ======================= The business problem ======================= */
export const PROBLEM_LINES = ['People join.', 'Devices multiply.', 'More SaaS applications appear.', 'Customer data spreads across laptops, email and cloud storage.', 'Security tools accumulate.'];
export const SCATTERED = ['Part-time IT', 'Antivirus licence', 'Patching tool', 'Shared passwords', 'Spreadsheets', 'Unmanaged laptops', 'VPN', 'Audit scramble', 'Personal USB drives', 'Unknown apps'];

/* ======================= One operating partner ======================= */
export const OPERATING = [
  { key: 'workspace', title: 'Workspace management', body: 'Provision and manage identities, enrolled devices, approved applications and the everyday secure workspace.', icon: 'layers' },
  { key: 'it', title: 'IT operations', body: 'Run the service desk, user lifecycle, software, patching and routine changes through one accountable team.', icon: 'desk' },
  { key: 'security', title: 'Security operations', body: 'Operate the agreed identity, endpoint, access, monitoring and incident-response controls.', icon: 'shield' },
  { key: 'assurance', title: 'Operational assurance', body: 'Produce evidence of operating controls, changes, exceptions and actions so leadership can review the service.', icon: 'doc' },
  { key: 'compliance', title: 'Compliance operations', body: 'Support risk, privacy, supplier and ISMS governance, including DPDP and ISO/IEC 27001-based processes where included in the package. The customer retains legal accountability.', icon: 'check' },
];

/* ======================= How zPilot works (six steps) ======================= */
export const STEPS = [
  { n: '01', key: 'person', title: 'Verify the person', body: 'Establish trusted identity and appropriate authentication before access is granted.', icon: 'identity' },
  { n: '02', key: 'device', title: 'Trust the device', body: 'Bring supported business devices under an agreed security and compliance baseline.', icon: 'devices' },
  { n: '03', key: 'apps', title: 'Control the applications', body: 'Define which applications and software are appropriate for the operating environment.', icon: 'apps' },
  { n: '04', key: 'data', title: 'Protect business data', body: 'Apply agreed controls to how company information is accessed and handled.', icon: 'lock' },
  { n: '05', key: 'operate', title: 'Operate continuously', body: 'Patch, support, monitor and correct the environment as part of normal operations.', icon: 'cycle' },
  { n: '06', key: 'evidence', title: 'Preserve evidence', body: 'Maintain operational records so important actions and exceptions can be reviewed.', icon: 'doc' },
];

/* ======================= Visible operations (dashboard) ======================= */
export const DASH_TILES = [
  { key: 'people', title: 'People', body: 'Who has access and what changed.', metric: 'Access reviewed', icon: 'identity' },
  { key: 'devices', title: 'Devices', body: 'What is managed, compliant or needs attention.', metric: 'Baseline status', icon: 'devices' },
  { key: 'protection', title: 'Protection', body: 'The status of agreed security controls.', metric: 'Controls operating', icon: 'shield' },
  { key: 'operations', title: 'Operations', body: 'Support, patching, changes and security activity.', metric: 'Activity recorded', icon: 'desk' },
  { key: 'exceptions', title: 'Exceptions', body: 'What cannot currently meet the agreed baseline.', metric: 'Open exceptions', icon: 'alert' },
  { key: 'decisions', title: 'Decisions', body: 'What needs leadership or risk-owner approval.', metric: 'Awaiting you', icon: 'check' },
];

/* ======================= Built around your people ======================= */
export const TEAMS = [
  { title: 'Finance', body: 'Protect access to financial systems and business information while devices stay managed and supported.', icon: 'doc' },
  { title: 'HR', body: 'Manage employee access and devices through joiner, mover and leaver events.', icon: 'identity' },
  { title: 'Sales', body: 'Give teams secure access to customer and business applications wherever they work.', icon: 'arrow' },
  { title: 'Operations', body: 'Keep approved software, devices and everyday support under one consistent process.', icon: 'layers' },
  { title: 'Leadership', body: 'See exceptions, operational status and the decisions that need your attention.', icon: 'check' },
  { title: 'Remote teams', body: 'Support secure work from managed native devices without automatically adding another infrastructure layer.', icon: 'cloud' },
];

/* ======================= Packages ======================= */
export const MODELS = [
  { key: 'managed', name: 'zPilot Managed', short: 'Managed', line: 'Operate the secure workspace.', goal: 'Secure daily operations',
    for: 'For organisations that need their everyday workspace, devices and IT and security operations professionally managed.',
    message: 'Secure daily operations without requiring a formal ISMS programme.',
    highlights: ['Secure workspace', 'IT support and service desk', 'Device operations and patching', 'Identity and access operations', 'Endpoint security', 'Operational reporting'] },
  { key: 'governed', name: 'zPilot Governed', short: 'Governed', featured: true, line: 'Add structured governance.', goal: 'Customer, privacy and assurance requirements',
    for: 'For organisations facing stronger customer, privacy, contractual or assurance requirements.',
    message: 'The Managed foundation, with governance delivered through 5Pilot Govern.',
    highlights: ['Everything in Managed', 'Risk governance', 'Privacy governance supporting DPDP compliance', 'Supplier governance', 'ISMS processes and evidence management', 'ISO/IEC 27001-based operating support'] },
  { key: 'assured', name: 'zPilot Assured', short: 'Assured', line: 'Extend assurance into applications and delivery.', goal: 'Application and delivery assurance',
    for: 'For organisations whose applications, software delivery or customer commitments require deeper assurance.',
    message: 'Governance extended into how software is built and released.',
    highlights: ['Everything in Governed', 'Application security governance aligned with ISO/IEC 27034', 'Secure-delivery pipeline gates', 'Managed web application firewall', 'Release approvals recorded in 5Pilot'] },
];
export const BANDS = [
  { key: 'team', name: 'Team', range: '10 to 70 people' },
  { key: 'growth', name: 'Growth', range: '71 to 200 people' },
  { key: 'scale', name: 'Scale', range: '201 to 300 people' },
  { key: 'beyond', name: 'Beyond 300', range: 'More than 300 people' },
];
export const NEEDS = [
  { key: 'managed', title: 'Operate our workspace securely', body: 'We need devices, access, support and security run professionally, without building a team.' },
  { key: 'governed', title: 'Meet customer, privacy or assurance requirements', body: 'Customers, contracts or privacy obligations now ask for structured governance and evidence.' },
  { key: 'assured', title: 'Also assure the applications we build', body: 'We build or run our own applications and need governed, secure delivery.' },
];
export const PLAN_MATRIX = [
  { group: 'Managed secure workspace' },
  { feature: 'Identities, devices and approved applications under an agreed baseline', values: [true, true, true] },
  { feature: 'Authentication and device-based access controls', values: [true, true, true] },
  { feature: 'Business-data handling controls on managed devices', values: [true, true, true] },
  { feature: 'Endpoint protection, encryption and patching', values: [true, true, true] },
  { group: 'IT and secure operations' },
  { feature: 'V Pilot service desk, one point of contact', values: [true, true, true] },
  { feature: 'Joiner, mover and leaver operations', values: [true, true, true] },
  { feature: 'Security monitoring and response coordination', values: ['Alerting', true, true] },
  { feature: 'Change management', values: ['Standard changes', 'With approvals', 'With approvals'] },
  { feature: 'Leadership operations report', values: ['Monthly', 'Monthly', 'Monthly'] },
  { group: 'Governance (5Pilot Govern)' },
  { feature: 'Risk register, owners and treatments', values: [false, true, true] },
  { feature: 'Privacy governance supporting DPDP compliance', values: ['Add-on', true, true] },
  { feature: 'Supplier governance', values: [false, true, true] },
  { feature: 'ISO/IEC 27001-based ISMS processes', values: [false, true, true] },
  { feature: 'Certification-readiness support', values: ['Add-on', 'Add-on', 'Included'] },
  { group: 'Applications and delivery' },
  { feature: 'Application security governance aligned with ISO/IEC 27034', values: [false, false, true] },
  { feature: 'Secure-delivery pipeline gates', values: [false, false, true] },
  { feature: 'Managed web application firewall', values: [false, false, true] },
  { group: 'Service' },
  { feature: 'Service levels', values: ['Standard', 'Standard', 'Priority'] },
];
export const PRICING_SIGNAL = 'Predictable per-user pricing. A tailored proposal within two business days of your scope review.';

/* ======================= Secure Workspace Pilot ======================= */
export const PILOT = {
  name: 'zPilot Secure Workspace Pilot',
  promise: 'Start small. Prove the operating model. Decide with evidence.',
  lede: 'Evaluate a V Pilot-operated secure workspace with a representative group of your users and devices. We assess the environment, establish the agreed controls, operate them for the pilot period and give leadership a clear recommendation for what happens next.',
  notThis: 'This is not a free trial or a product demonstration. It is a bounded operational engagement that produces evidence for a business decision.',
};
export const PILOT_STAGES = [
  { n: '01', key: 'understand', title: 'Understand', head: 'How your business works today', body: 'We review the agreed scope: users and roles, devices, identities, applications, data handling, existing controls, support arrangements and any server, VPN or VDI dependencies.', deliverable: 'Current-State & Pilot Scope Brief', detail: 'What is included and excluded, dependencies, constraints, objectives, and who is responsible for what.' },
  { n: '02', key: 'design', title: 'Design', head: 'Define the secure workspace', body: 'We set the operating baseline for the pilot cohort: identity, authentication, device enrolment and compliance, endpoint protection, approved applications, patching, access, data handling and support.', deliverable: 'Secure Workspace Baseline', detail: 'Requirement → control → configuration → responsibility → evidence, for every item.' },
  { n: '03', key: 'establish', title: 'Establish', head: 'Bring the pilot workspace under management', body: 'We establish the agreed controls for your representative users and devices, so you experience zPilot as an operated service rather than a project.', deliverable: 'Configured Pilot Workspace', detail: 'Enrolled users and devices, controls established, applications configured, exceptions and open dependencies.' },
  { n: '04', key: 'operate', title: 'Operate', head: 'Run it as zPilot Cloud would', body: 'We operate the workspace day to day: user support, device health, patching, software requests, access changes, joiners and leavers, security alerts and escalation.', deliverable: 'Pilot Operations Record', detail: 'What V Pilot did, when, and with what outcome, throughout the pilot period.' },
  { n: '05', key: 'evidence', title: 'Evidence', head: 'Show leadership what happened', body: 'A concise leadership view of the workspace, security posture, operations and governance: what is in scope, what changed, open exceptions and decisions required.', deliverable: 'Leadership Assurance Report', detail: 'Workspace, security, operations and governance, on a single leadership view.' },
  { n: '06', key: 'decide', title: 'Decide', head: 'Choose the right operating path', body: 'We recommend the next step, honestly. Sometimes that is zPilot Managed, Governed or Assured; sometimes another architecture serves some workloads better.', deliverable: 'Recommended Operating Path', detail: 'Managed, Governed, Assured, or an alternative architecture where it fits better.' },
];
export const PILOT_OUTCOMES = [
  { key: 'managed', title: 'Proceed with zPilot Managed', body: 'The organisation mainly needs a secure workspace and managed IT and security operations.' },
  { key: 'governed', title: 'Proceed with zPilot Governed', body: 'The organisation also needs structured risk, privacy, supplier and ISMS governance.' },
  { key: 'assured', title: 'Proceed with zPilot Assured', body: 'The organisation needs deeper assurance around applications and secure delivery.' },
  { key: 'alternative', title: 'Alternative architecture', body: 'Some workloads are better served by PUDICA Autonomy, retained infrastructure or VDI. We will say so.' },
];
export const PILOT_FIT = [
  'Need stronger control over business devices, identities and data',
  'Rely mainly on Microsoft 365, SaaS and cloud applications',
  'Have limited internal IT or cybersecurity capacity',
  'Are considering reducing dependence on servers, VPN or VDI for suitable workloads',
  'Are preparing for customer, privacy, contractual or ISO/IEC 27001-related requirements',
];
export const PILOT_NOT_FIT = [
  'Legacy server applications or specialised infrastructure',
  'Complex hybrid environments',
  'Workloads that genuinely require traditional VDI',
  'Unsupported endpoint platforms',
];

/* ======================= Serverless + portfolio ======================= */
export const SERVERLESS_POINTS = [
  'Security controls applied close to the user, device, application and data',
  'No customer-managed server core for in-scope services',
  'Native cloud capabilities used first; additional tools only where justified',
];

/* ======================= Assurance ======================= */
export const ASSURANCE_USES = ['Internal reviews', 'Customer assurance requests', 'Risk decisions', 'Privacy governance', 'ISO/IEC 27001-based management processes', 'Certification-readiness activities'];
export const RESPONSIBILITY = [
  ['Provision and operate the managed secure workspace', 'V Pilot', ''],
  ['IT operations: service desk, devices, software, patching', 'V Pilot', ''],
  ['Secure operations: identity, endpoint, access, monitoring', 'V Pilot', ''],
  ['Operational records for the agreed scope', 'V Pilot', ''],
  ['Approve material changes and accept residual risk', '', 'You'],
  ['Own business data, legal obligations and management accountability', '', 'You'],
];
export const TRUST = [
  { title: 'Tenant isolation', body: 'Every record is scoped to your organisation and checked on every request.' },
  { title: 'Single sign-on', body: 'Named accounts, multi-factor authentication and no shared passwords.' },
  { title: 'Tested before rollout', body: 'Changes are tested with a pilot group and delivered only when approved.' },
  { title: 'Separation of duties', body: 'Whoever requests a change cannot approve it.' },
  { title: 'Recorded operations', body: 'Actions are recorded and time-stamped for the agreed scope.' },
  { title: 'Expert-reviewed knowledge', body: 'Templates are reviewed by V Pilot specialists and never act on their own.' },
];

/* ======================= Solutions ======================= */
export const SOLUTIONS = [
  { slug: 'secure-workspace', menu: 'Run a secure workspace', plan: 'managed', icon: 'layers', title: 'A secure, supported workspace, operated for you.',
    voice: '"We\'re 40 people. I don\'t want to build an IT and security team, but I can\'t keep relying on whoever knows computers best."',
    problem: 'Support is improvised, devices drift, leavers keep access longer than they should, and nobody can say whether controls are actually operating.',
    answer: 'zPilot Cloud brings identities, devices, applications and support into one managed operating model. V Pilot runs it and shows leadership what is operated, what changed and what needs a decision.',
    outcomes: ['One accountable operating partner', 'Devices and access under an agreed baseline', 'Support, patching and software handled', 'Joiners and leavers managed consistently', 'A monthly leadership view'], proof: 'A secure workspace pilot with a representative group of your users and devices.' },
  { slug: 'protect-business-data', menu: 'Protect business data', plan: 'managed', icon: 'lock', title: 'Business data that stays under company control.',
    voice: '"Our staff handle customer records every day, often on their own phones. If someone leaves or loses a device, I don\'t know where our customers\' data ends up."',
    problem: 'Data is downloaded to personal devices, shared through personal apps and kept by former employees, with no clear record of access.',
    answer: 'zPilot applies agreed controls to how company information is accessed and handled on managed devices, and V Pilot operates and records them. Privacy governance in zPilot Governed supports your DPDP compliance.',
    outcomes: ['Access only from managed, compliant devices', 'Company data kept in approved applications', 'Leavers lose access promptly', 'Lost devices can be locked or wiped', 'Access activity recorded'], proof: 'A data-handling review across a pilot group, then the same devices brought under the agreed controls.' },
  { slug: 'reduce-infrastructure', menu: 'Reduce server and VDI dependence', plan: 'governed', icon: 'server', title: 'A leaner core where your workloads allow it.',
    voice: '"We run servers and VDI mainly to keep data under control. If suitable work could be secured without them, we would."',
    problem: 'Server and VDI estates add cost and operational effort, often to enforce a handful of controls.',
    answer: 'For suitable workloads, zPilot applies the required access, device, software and data controls directly to managed native devices. Whether this reduces or replaces VDI is decided through a workload and risk assessment, and recorded.',
    outcomes: ['Workloads assessed against your risk criteria', 'Controls applied on managed native devices where suitable', 'Decisions recorded as risk treatments you approve', 'Unsuitable workloads identified honestly', 'PUDICA Autonomy where server estates remain'], proof: 'A workload assessment and a pilot group operating on managed native devices.' },
  { slug: 'meet-assurance-requirements', menu: 'Meet assurance requirements', plan: 'governed', icon: 'doc', title: 'Evidence from operations, not an audit scramble.',
    voice: '"Our largest customer now asks how we manage information security. We need a credible answer without stopping the business."',
    problem: 'Evidence is collected in a rush before each review, risks are discussed but not recorded, and nothing is maintained afterwards.',
    answer: 'zPilot Governed adds risk, privacy, supplier and ISMS governance through 5Pilot Govern, using ISO/IEC 27001-based processes, so evidence accumulates as work happens.',
    outcomes: ['Risk register with owners and treatments', 'Privacy governance supporting DPDP compliance', 'Supplier governance', 'ISO/IEC 27001-based processes', 'Certification-readiness support when required'], proof: 'A gap review against your assurance requirement with a prioritised roadmap.' },
  { slug: 'assure-applications', menu: 'Assure your applications', plan: 'assured', icon: 'apps', title: 'Governance extended into how software is built.',
    voice: '"We build our own platform. Customers ask how we secure it, and I don\'t have a clear answer."',
    problem: 'Security checks happen late or not at all, nobody owns application risk, and the application is exposed at the edge.',
    answer: 'zPilot Assured adds application security governance aligned with ISO/IEC 27034: pipeline gates, release approvals in 5Pilot and a managed web application firewall.',
    outcomes: ['A targeted level of trust per application', 'Code, dependency, secrets, container and IaC gates', 'Release approvals recorded', 'Managed web application firewall', 'Evidence for customer security questionnaires'], proof: 'One application released through governed gates.' },
];

export const FAQS = [
  ['What is zPilot Cloud?', 'The managed secure workspace for growing businesses. V Pilot provisions, secures, supports and operates your identities, devices, applications and security controls on a serverless zero-trust core.'],
  ['Who provides it?', 'V Pilot Cyber Solutions LLP. zPilot Cloud is V Pilot\'s platform for serverless, cloud-first organisations; PUDICA Autonomy serves server and hybrid estates, and 5Pilot Govern provides governance as a service.'],
  ['What happens in the secure workspace pilot?', 'We assess a representative group of users and devices, establish the agreed controls, operate them for the pilot period and give leadership six deliverables, ending with a recommended operating path.'],
  ['Does zPilot replace our VDI?', 'For suitable workloads, the required controls can be applied directly to managed native devices. Whether that reduces or replaces VDI is decided through a workload and risk assessment.'],
  ['Does zPilot make us DPDP compliant?', 'No service can do that on its own. zPilot applies agreed technical and operational safeguards, and zPilot Governed adds privacy governance that supports your compliance. You remain the Data Fiduciary.'],
  ['Do we still own our data and decisions?', 'Yes. V Pilot operates the agreed scope; your organisation owns its business data, material risk decisions and legal obligations.'],
];

/* ======================= SEO per route ======================= */
export const SEO = {
  '/': ['zPilot Cloud | The Managed Secure Workspace by V Pilot', 'The managed secure workspace for growing businesses, built on a serverless zero-trust core and operated by V Pilot. Start with a secure workspace pilot.'],
  '/pilot': ['Secure Workspace Pilot | zPilot Cloud by V Pilot', 'Evaluate a V Pilot-operated secure workspace with a representative group of users and devices. Six deliverables, ending with a recommended operating path.'],
  '/how-it-works': ['How zPilot Works | Serverless Zero-Trust Core', 'How zPilot Cloud verifies people, trusts devices, controls applications, protects data, operates continuously and preserves evidence.'],
  '/packages': ['Packages & Pricing | zPilot Managed, Governed, Assured', 'Three zPilot Cloud packages: operate the secure workspace, add structured governance, extend assurance into applications. Predictable per-user pricing.'],
  '/solutions': ['Solutions | zPilot Cloud by V Pilot', 'Run a secure workspace, protect business data, reduce server and VDI dependence, meet assurance requirements or assure your applications.'],
  '/assurance': ['Assurance & Responsibility | zPilot Cloud', 'Evidence from operations, ISO/IEC 27001-based processes, DPDP compliance support and a clear responsibility model.'],
  '/contact': ['Book a Secure Workspace Pilot | V Pilot', 'Tell V Pilot about your organisation and book a zPilot secure workspace pilot.'],
  '/privacy': ['Privacy Notice (DPDP Act, 2023) | V Pilot', 'How V Pilot Cyber Solutions LLP processes personal data under India\'s Digital Personal Data Protection Act, 2023.'],
  '/trust': ['Trust Centre | How V Pilot Protects Your Data', 'Tenant isolation, encryption, separation of duties, incident response and how V Pilot describes assurance.'],
  '/terms': ['Terms of Use | prodsecops.com', 'Terms that apply when you use the zPilot Cloud website operated by V Pilot Cyber Solutions LLP.'],
  '/cookies': ['Cookie Notice | prodsecops.com', 'This website sets no cookies and uses no analytics or advertising trackers.'],
};

/* ======================= Navigation ======================= */
const S = (slug) => { const s = SOLUTIONS.find((x) => x.slug === slug); return { label: s.menu, to: `/solutions/${s.slug}`, desc: s.title, icon: s.icon }; };
export const NAV = [
  { label: 'zPilot Cloud', to: '/', intro: 'The managed secure workspace for growing businesses, built on a serverless zero-trust core and operated by V Pilot.',
    columns: [
      { title: 'The workspace', items: [
        { label: 'One operating partner', to: '/#operating', desc: 'Workspace, IT, secure operations, assurance', icon: 'layers' },
        { label: 'Visible operations', to: '/#visible', desc: 'The leadership view of your workspace', icon: 'chart' },
        { label: 'Built around your people', to: '/#teams', desc: 'Finance, HR, Sales, Operations, Leadership', icon: 'identity' } ] },
      { title: 'Start', items: [
        { label: 'Secure workspace pilot', to: '/pilot', desc: 'Prove the operating model first', icon: 'check' },
        { label: 'The V Pilot portfolio', to: '/#portfolio', desc: 'zPilot, PUDICA and 5Pilot', icon: 'cloud' } ] } ],
    feature: { kicker: 'Start with evidence', title: 'Prove the operating model before you commit.', body: 'A representative pilot, six deliverables and an honest recommendation.', to: '/pilot', cta: 'See the pilot' } },
  { label: 'Solutions', to: '/solutions', intro: 'Start from your business need. V Pilot brings the workspace, the team and the evidence.',
    columns: [{ title: 'Operate and protect', items: [S('secure-workspace'), S('protect-business-data'), S('reduce-infrastructure')] }, { title: 'Govern and assure', items: [S('meet-assurance-requirements'), S('assure-applications')] }],
    feature: { kicker: 'Most asked', title: 'Business data that stays under company control.', body: 'Agreed controls on managed devices, operated and recorded by V Pilot.', to: '/solutions/protect-business-data', cta: 'Protect business data' } },
  { label: 'How it works', to: '/how-it-works', intro: 'Secure the work where it happens: person, device, applications and data, operated continuously.',
    columns: [
      { title: 'The model', items: [
        { label: 'Six steps', to: '/how-it-works#steps', desc: 'Verify, trust, control, protect, operate, evidence', icon: 'shield' },
        { label: 'Serverless by design', to: '/how-it-works#serverless', desc: 'A leaner core for cloud-first businesses', icon: 'cloud' } ] },
      { title: 'Operate', items: [
        { label: 'Pilot journey', to: '/pilot#journey', desc: 'Understand, design, establish, operate, evidence, decide', icon: 'arrow' },
        { label: 'Responsibility model', to: '/assurance#responsibility', desc: 'Who operates, who decides', icon: 'doc' } ] } ],
    feature: { kicker: 'Native-first', title: 'Secure the work where it happens.', body: 'Controls applied across identity, managed device, applications and data.', to: '/how-it-works', cta: 'How it works' } },
  { label: 'Packages & pricing', to: '/packages', intro: 'Start with secure operations. Add governance when the business needs it.',
    columns: [
      { title: 'Packages', items: MODELS.map((m) => ({ label: m.name, to: `/packages#${m.key}`, desc: m.line, icon: m.key === 'managed' ? 'layers' : m.key === 'governed' ? 'doc' : 'apps' })) },
      { title: 'Choose', items: [
        { label: 'Find your package', to: '/packages#selector', desc: 'Two questions, one recommendation', icon: 'check' },
        { label: 'Compare packages', to: '/packages#compare', desc: 'Everything included, side by side', icon: 'layers' } ] } ],
    feature: { kicker: 'Pricing', title: 'Predictable per-user pricing.', body: 'A tailored proposal within two business days of your scope review.', to: '/contact', cta: 'Request a proposal' } },
  { label: 'Assurance', to: '/assurance', intro: 'Evidence should come from operations, not an audit scramble.',
    columns: [
      { title: 'Assurance', items: [
        { label: 'Evidence from operations', to: '/assurance', desc: 'What operational records support', icon: 'doc' },
        { label: 'Responsibility model', to: '/assurance#responsibility', desc: 'V Pilot operates; you decide', icon: 'layers' } ] },
      { title: 'Trust', items: [
        { label: 'Trust centre', to: '/trust', desc: 'How we protect your tenant and data', icon: 'shield' },
        { label: 'Privacy notice', to: '/privacy', desc: 'Under the DPDP Act, 2023', icon: 'lock' } ] } ],
    feature: { kicker: 'Your data, your decisions', title: 'V Pilot operates. You stay in charge.', body: 'You keep ownership of your data and every material risk decision.', to: '/assurance#responsibility', cta: 'See the model' } },
];
