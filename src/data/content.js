// zPilot Cloud site copy (v4.0) — single source of truth.
// Provider: V Pilot Cyber Solutions LLP. Offering: zPilot Cloud, V Pilot's managed zero-trust workspace.
// Name: z = zero trust · Pilot = piloted by V Pilot experts · Cloud = serverless core.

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
export const PRINCIPLE = 'Risk prioritises. Experts orchestrate. Leaders approve.';

// Same social profiles as vpilot.org. Leave a URL empty to hide that icon.
export const SOCIAL = [
  { key: 'linkedin', label: 'V Pilot on LinkedIn', href: 'https://www.linkedin.com/company/vpilotcyber' },
  { key: 'github', label: 'V Pilot on GitHub', href: 'https://github.com/V-Pilot-Cyber-Solutions' },
  { key: 'x', label: 'V Pilot on X', href: '' },
  { key: 'youtube', label: 'V Pilot on YouTube', href: '' },
  { key: 'mail', label: 'Email V Pilot', href: 'mailto:info@vpilot.org' },
];

// Per-route SEO (title ≤ 60 chars where possible, description ≤ 160).
export const SEO = {
  '/': ['zPilot Cloud | Managed Zero-Trust Workspace by V Pilot', 'Serverless zero-trust workspace with managed IT support, cyber operations and DPDP and ISO/IEC 27001 compliance operations for teams of 10 to 300.'],
  '/zpilot-cloud': ['What is zPilot Cloud? | Managed Zero-Trust Workspace', 'zPilot Cloud is V Pilot\'s serverless zero-trust core with IT support, cyber operations and compliance operations delivered as one managed package.'],
  '/zpilot-cloud/onboarding': ['Onboarding: Assess, Set up, Prove, Pilot | zPilot Cloud', 'How V Pilot moves your organisation onto zPilot Cloud: assessment, workspace set-up, a pilot group, then day-to-day operations without disruption.'],
  '/zpilot-cloud/appsec-governance': ['AppSec Governance & Managed WAF | zPilot Assured', 'DevSecOps aligned with ISO/IEC 27034: pipeline gates, release approvals in 5Pilot and a managed WAF with virtual patching, operated by V Pilot.'],
  '/plans': ['Packages & Pricing Bands | zPilot Managed, Governed, Assured', 'Compare zPilot Cloud packages for 10 to 300 people: workspace, IT support, cyber operations, compliance operations and application security.'],
  '/solutions': ['Solutions | Outsource IT, Zero Trust, DPDP, ISO 27001', 'Start from your business need: outsource IT, secure devices, meet DPDP obligations, prepare for ISO/IEC 27001 or secure your applications.'],
  '/services': ['Managed IT & Cyber Operations Services | V Pilot', 'Workspace set-up, service desk, endpoint and patch management, change and incident management, DPDP privacy operations and vendor assessment.'],
  '/assurance': ['Assurance, ISO/IEC 27001 & DPDP Support | zPilot Cloud', 'Evidence-ready operations, ISO/IEC 27001-based processes, DPDP privacy operations and certification readiness support from V Pilot.'],
  '/contact': ['Start a Pilot | Contact V Pilot about zPilot Cloud', 'Talk to V Pilot about a zPilot Cloud pilot for a small group of your users and devices, and receive a package recommendation.'],
  '/privacy': ['Privacy Notice (DPDP Act, 2023) | V Pilot', 'How V Pilot Cyber Solutions LLP processes personal data under India\'s Digital Personal Data Protection Act, 2023, and how to exercise your rights.'],
  '/trust': ['Trust Centre | How V Pilot Protects Your Data', 'Tenant isolation, encryption, separation of duties, incident response and how V Pilot describes assurance claims precisely.'],
  '/terms': ['Terms of Use | prodsecops.com', 'Terms that apply when you use the zPilot Cloud website operated by V Pilot Cyber Solutions LLP.'],
  '/cookies': ['Cookie Notice | prodsecops.com', 'This website sets no cookies and uses no analytics or advertising trackers.'],
};

export const DEFINITION = 'zPilot Cloud is V Pilot\'s managed zero-trust workspace: a serverless core for your people, devices and data, with IT support, cyber operations and compliance operations in one package.';

export const NAME_MEANING = [
  { letter: 'z', word: 'Zero trust', body: 'Every user, device and application is verified before it is trusted, every single time.' },
  { letter: 'Pilot', word: 'Piloted by V Pilot', body: 'Our specialists operate your workspace, IT support, cyber and compliance operations day to day.' },
  { letter: 'Cloud', word: 'Serverless core', body: 'Built entirely on the Microsoft cloud. No servers to buy, host, patch or replace.' },
];

export const PACKAGE = [
  { key: 'workspace', title: 'Secure workspace', body: 'Identities, devices, email, files and business apps set up on a serverless, zero-trust core.', icon: 'layers' },
  { key: 'it', title: 'IT support', body: 'Service desk, joiners and leavers, software, patching and everyday requests from one team.', icon: 'desk' },
  { key: 'cyber', title: 'Cyber operations', body: 'Endpoint protection, monitoring, incident response and recovery, run continuously.', icon: 'shield' },
  { key: 'compliance', title: 'Compliance operations', body: 'Risk, privacy (DPDP), vendor assessment and audit evidence, governed in 5Pilot.', icon: 'doc' },
];

export const HERO_PILLARS = [
  { key: 'provision', label: 'Workspace set up', body: 'Your secure workspace, users and devices set up on the serverless zero-trust core.' },
  { key: 'secure', label: 'Devices secured', body: 'Every laptop enrolled, protected, patched and kept compliant by V Pilot.' },
  { key: 'support', label: 'People supported', body: 'One V Pilot service desk for every request, from day one.' },
  { key: 'govern', label: 'Data governed', body: 'Risk, privacy (DPDP) and vendors governed with 5Pilot.' },
  { key: 'prove', label: 'Assurance proven', body: 'Evidence and audit support your customers can trust.' },
];

export const PAINS = [
  { title: 'No one owns IT', body: 'Support is improvised, new joiners wait for laptops and leavers keep access longer than they should.', icon: 'team' },
  { title: 'Expectations keep rising', body: 'Customers, insurers, tenders and the DPDP Act all now ask how you protect data, and for proof.', icon: 'shield' },
  { title: 'Tools nobody runs', body: 'Antivirus, patching and backups are bought separately, configured once and managed by no one.', icon: 'layers' },
  { title: 'Cost without control', body: 'Spend grows with every new tool, yet nobody can say whether the business is actually protected.', icon: 'doc' },
];
export const SCATTERED = ['Part-time IT', 'Antivirus licence', 'Patching tool', 'Shared passwords', 'Spreadsheets', 'VPN', 'Ad-hoc backups', 'Unmanaged laptops', 'Audit scramble', 'Unknown vendors'];

export const DIFFERENTIATORS = [
  { title: 'One accountable team', body: 'Workspace, IT support, cyber and compliance operations from one V Pilot team, with one point of contact and one monthly report.' },
  { title: 'Proven before rollout', body: 'Changes are tested with a pilot group and approved by your named owners before they reach everyone.' },
  { title: 'Evidence as a by-product', body: 'Every patch, change, incident and decision is recorded, so audits and customer questionnaires stop being projects.' },
  { title: 'You keep the decisions', body: 'V Pilot operates; you own your tenant, your data and every material approval.' },
];

export const MODELS = [
  { key: 'managed', name: 'zPilot Managed', short: 'Managed', line: 'Workspace, IT support and cyber operations.', for: 'Businesses that want a secure, supported workspace without formal compliance obligations.', message: 'No ISO paperwork. Just a secure workspace that works.',
    highlights: ['Secure workspace on the serverless zero-trust core', 'Zero-trust endpoint: baselines, browser security, antivirus, encryption', 'Patch and software management', 'Identity, user lifecycle and multi-factor sign-in', 'V Pilot service desk and monthly operations report'] },
  { key: 'governed', name: 'zPilot Governed', short: 'Governed', featured: true, line: 'Everything in Managed, plus compliance operations.', for: 'Businesses facing customer audits, tenders, DPDP obligations or certification goals.', message: 'Every decision governed, every control evidenced.',
    highlights: ['Everything in Managed', 'ISO/IEC 27001-based operations with 5Pilot Govern', 'Risk, change, incident management and BIA', 'Privacy operations aligned with India\'s DPDP Act, 2023', 'Vendor assessment for critical suppliers', 'Audit support with your certification body'] },
  { key: 'assured', name: 'zPilot Assured', short: 'Assured', line: 'Everything in Governed, plus secure application operations.', for: 'Businesses that build or run their own applications.', message: 'From the laptop to the application, one governed operation.',
    highlights: ['Everything in Governed', 'AppSec Governance: DevSecOps gates aligned with ISO/IEC 27034', 'Managed WAF with custom rules and virtual patching', 'Application risk and release approvals in 5Pilot', 'Priority service levels'] },
];
export const BANDS = [
  { key: 'team', name: 'Team', range: '10 to 70 people' },
  { key: 'growth', name: 'Growth', range: '71 to 200 people' },
  { key: 'scale', name: 'Scale', range: '201 to 300 people' },
  { key: 'beyond', name: 'Beyond 300', range: 'More than 300 people' },
];
export const NEEDS = [
  { key: 'managed', title: 'A secure workspace with IT support and cyber operations', body: 'Devices, patching, software, security and support, run by V Pilot. No formal compliance needed.' },
  { key: 'governed', title: 'Also compliance operations: risk, privacy, vendors and audits', body: 'Customers, tenders, the DPDP Act or certification goals need ISO/IEC 27001-based operations.' },
  { key: 'assured', title: 'Also secure the applications we build', body: 'We build or run our own applications and need secure delivery and a managed WAF.' },
];
export const PLAN_MATRIX = [
  { group: 'Secure workspace' },
  { feature: 'Workspace on the serverless zero-trust core', values: [true, true, true] },
  { feature: 'Device enrolment and approved baselines', values: [true, true, true] },
  { feature: 'Browser security and allow-lists', values: [true, true, true] },
  { feature: 'Antivirus, threat protection and encryption', values: [true, true, true] },
  { group: 'IT support' },
  { feature: 'V Pilot service desk, one point of contact', values: [true, true, true] },
  { feature: 'Patch and software management', values: [true, true, true] },
  { feature: 'Identity, user lifecycle and multi-factor sign-in', values: [true, true, true] },
  { group: 'Cyber operations' },
  { feature: 'Endpoint monitoring and response', values: ['Alerting', true, true] },
  { feature: 'Device isolation and rebuild', values: ['On request', true, true] },
  { feature: 'Incident management', values: ['Coordination', true, 'Rehearsed playbooks'] },
  { group: 'Compliance operations with 5Pilot' },
  { feature: 'ISO/IEC 27001-based operating process', values: [false, true, true] },
  { feature: 'Risk management and business impact analysis', values: [false, true, true] },
  { feature: 'Privacy operations aligned with the DPDP Act', values: [false, true, true] },
  { feature: 'Vendor assessment', values: [false, true, true] },
  { feature: 'Change management with approvals', values: ['Standard changes', true, true] },
  { feature: 'Audit support with your certification body', values: [false, true, true] },
  { group: 'Application security' },
  { feature: 'AppSec Governance pipeline gates', values: [false, false, true] },
  { feature: 'Managed WAF', values: [false, false, true] },
  { group: 'Service' },
  { feature: 'Certification readiness (value-added)', values: ['Add-on', 'Value-added', 'Value-added'] },
  { feature: 'Service levels', values: ['Standard', 'Standard', 'Priority'] },
];

export const ENDPOINT_STEPS = [
  { n: '01', title: 'Enrol', body: 'Each laptop and mobile is enrolled and built from an approved baseline.', control: 'Device baseline' },
  { n: '02', title: 'Verify', body: 'Sign-in requires multi-factor authentication from a compliant device, every time.', control: 'Identity + device trust' },
  { n: '03', title: 'Restrict', body: 'Browser allow-lists, application control and least privilege open only approved apps.', control: 'Least privilege' },
  { n: '04', title: 'Protect', body: 'Antivirus, encryption and data policies keep business data safe and in approved places.', control: 'Data protection' },
  { n: '05', title: 'Monitor & respond', body: 'Threats are detected and a compromised device can be isolated and rebuilt.', control: 'Detection and isolation' },
  { n: '06', title: 'Prove', body: 'Compliance, drift and patch status become evidence you can show.', control: 'Continuous evidence' },
];
export const ENDPOINT_ASSURANCE = [
  ['Continuous management', 'Patched on cadence, corrected when devices drift, re-checked every day.'],
  ['Your data stays protected', 'Encrypted on every device. Lost devices can be wiped remotely.'],
  ['Nothing trusted by default', 'A device that falls out of compliance loses access until it is fixed.'],
];
export const ONBOARDING = [
  { n: '01', title: 'Assess', body: 'We review your people, devices, applications, personal data and obligations, and agree your package.' },
  { n: '02', title: 'Set up', body: 'We set up your workspace on the serverless zero-trust core and prepare your devices.' },
  { n: '03', title: 'Prove', body: 'A pilot group moves first. Everything is tested before everyone moves.' },
  { n: '04', title: 'Pilot', body: 'V Pilot operates your workspace, IT support, cyber and compliance operations day to day.' },
];
export const GOVERNANCE_POINTS = [
  ['Risk & BIA', 'Risks owned and treated; critical processes ranked by business impact.', 'doc'],
  ['Privacy & DPDP', 'Personal data inventory, notice and consent support, rights requests, breach response and processor agreements.', 'lock'],
  ['Vendor assessment', 'Suppliers tiered, assessed and monitored by the services they support.', 'identity'],
  ['Audit support', 'Change and incident records, evidence packs and support with your certification body.', 'check'],
];

export const DEVSECOPS_PHASES = [{ label: 'Plan', n: '01-02' }, { label: 'Build', n: '03-04' }, { label: 'Release', n: '05-06' }, { label: 'Run', n: '07-08' }];
export const DEVSECOPS_STEPS = [
  { n: '01', t: 'Plan', d: 'Security requirements set from application risk and the targeted level of trust.' },
  { n: '02', t: 'Code', d: 'Secure coding standards, secrets scanning and dependency checks on every commit.' },
  { n: '03', t: 'Build', d: 'Container and infrastructure-as-code checks inside the pipeline.' },
  { n: '04', t: 'Test', d: 'Security testing against the targeted level of trust before release.' },
  { n: '05', t: 'Release', d: 'Release approved in 5Pilot, with evidence from every gate.' },
  { n: '06', t: 'Deploy', d: 'Deployed behind a managed WAF with custom rules for the application.' },
  { n: '07', t: 'Operate', d: 'Virtual patching shields known weaknesses while fixes are prepared.' },
  { n: '08', t: 'Monitor', d: 'Attacks and findings feed back into requirements and WAF rules.' },
];
export const WAF_POINTS = [
  ['Custom rule sets', 'WAF rules designed for each application, not left on defaults.'],
  ['Tested before go-live', 'Rules validated against the attacks they target.'],
  ['Virtual patching', 'Known weaknesses shielded while the code fix is prepared.'],
  ['Operated and tuned', 'We monitor, tune false positives and report blocked threats.'],
];
export const APPSEC_ROWS = [
  ['Organization Normative Framework', 'Policy in 5Pilot Govern', 'Organisation-wide application security policies and approved controls'],
  ['Application Normative Framework', 'AppSec Governance', 'The subset of controls that applies to each application'],
  ['Targeted Level of Trust', 'Approved by the application owner', 'Assurance each application needs, based on business risk'],
  ['Application Security Controls', 'Pipeline gates and managed WAF', 'Code, dependency, secrets, container, IaC, release and edge checks'],
  ['Verification', 'Pipeline evidence, plus vSecApps in PUDICA', 'Proof the targeted level of trust was reached'],
];

export const RESPONSIBILITY = [
  ['Set up and operate your workspace on the zero-trust core', 'V Pilot', ''],
  ['IT support: service desk, patching, software, identity', 'V Pilot', ''],
  ['Cyber operations: protection, monitoring, incident response', 'V Pilot', ''],
  ['Compliance operations: risk, privacy, vendors, evidence', 'V Pilot', ''],
  ['Approve material changes and accept residual risk', '', 'You'],
  ['Own your tenant, data and obligations as Data Fiduciary', '', 'You'],
];
export const TRUST = [
  { title: 'Tenant isolation', body: 'Every record is scoped to your organisation and checked on every request.' },
  { title: 'Single sign-on', body: 'Named accounts, multi-factor authentication and no shared passwords.' },
  { title: 'Proven before rollout', body: 'Changes are tested first and delivered only when approved.' },
  { title: 'Separation of duties', body: 'Whoever requests a change cannot approve it.' },
  { title: 'Recorded evidence', body: 'Actions are recorded, time-stamped and mapped to ISO/IEC 27001.' },
  { title: 'Expert-reviewed knowledge', body: 'Templates are reviewed by V Pilot experts and never act on their own.' },
];

export const SOLUTIONS = [
  { slug: 'outsource-my-it', menu: 'Outsource my IT', plan: 'managed', icon: 'desk', title: 'Your IT department, without building one.',
    voice: '"We\'re 40 people. I don\'t want to hire an IT team, but I can\'t keep relying on whoever knows computers best."',
    problem: 'Support is improvised, new joiners wait for laptops, leavers keep access, and nobody knows whether devices are patched.',
    answer: 'V Pilot sets up your secure workspace on zPilot Cloud and becomes your IT team: support, devices, users, software and patching, with one monthly report.',
    outcomes: ['One point of contact for every request', 'Joiners ready on day one; leavers removed the same day', 'Every device patched and protected', 'Software installed from an approved catalogue', 'A predictable monthly cost'], proof: 'A pilot group supported for a month, with a report of every request, change and patch.' },
  { slug: 'secure-my-devices', menu: 'Secure my devices', plan: 'managed', icon: 'devices', title: 'Zero trust on every laptop.',
    voice: '"Our people work from home, the office and client sites. I need to know a lost laptop doesn\'t mean lost data."',
    problem: 'Devices are trusted because they are on the network, antivirus is unmanaged, and business data lives wherever people saved it.',
    answer: 'V Pilot enrols, verifies, restricts and protects every device, then keeps it compliant. Access requires a healthy device and a verified user, every time.',
    outcomes: ['Multi-factor sign-in from compliant devices only', 'Browser allow-lists instead of VDI', 'Antivirus, encryption and data protection managed for you', 'Lost devices locked or wiped remotely', 'Daily compliance evidence'], proof: 'A pilot device group running under baseline, allow-list and compliance controls.' },
  { slug: 'meet-dpdp-obligations', menu: 'Meet DPDP obligations', plan: 'governed', icon: 'lock', title: 'Privacy operations, without a privacy team.',
    voice: '"We handle customer data every day. I need to know we\'re meeting the DPDP Act without hiring a privacy team."',
    problem: 'Nobody knows exactly what personal data is held, consent is informal, there is no breach process, and data-processing suppliers were never assessed.',
    answer: 'With zPilot Governed, V Pilot runs privacy operations aligned with India\'s DPDP Act, 2023, recorded in 5Pilot Govern alongside risk and supplier decisions.',
    outcomes: ['Personal data inventory and records of processing', 'Notice and consent support', 'Rights-request handling', 'Breach response playbook and notification support', 'Processor agreements and vendor assessment'], proof: 'A personal data inventory and a DPDP gap report.' },
  { slug: 'prepare-for-iso-27001', menu: 'Prepare for ISO/IEC 27001', plan: 'governed', icon: 'doc', title: 'Certification readiness, from daily operations.',
    voice: '"Our biggest customer wants ISO/IEC 27001. I can\'t stop the business for a year of documentation."',
    problem: 'Certification is treated as a documentation project, evidence is gathered in a rush, and nothing is maintained after the audit.',
    answer: 'With zPilot Governed, V Pilot runs your operations as an ISO/IEC 27001-based process in 5Pilot Govern, so readiness is a by-product of daily work.',
    outcomes: ['Risk register with owners and treatments', 'Change and incident records with approvals', 'Business impact analysis and recovery priorities', 'Privacy operations and vendor assessment', 'Audit support with your certification body'], proof: 'A gap assessment and a Statement of Applicability baseline.' },
  { slug: 'secure-my-applications', menu: 'Secure my applications', plan: 'assured', icon: 'apps', title: 'Build securely. Run protected.',
    voice: '"We build our own platform. Customers ask how we secure it, and I don\'t have a clear answer."',
    problem: 'Security checks happen late or not at all, nobody owns application risk, and the application is exposed at the edge.',
    answer: 'zPilot Assured adds V Pilot-operated AppSec Governance aligned with ISO/IEC 27034: gates on every build, release approvals in 5Pilot and a managed WAF.',
    outcomes: ['Targeted level of trust for every application', 'Code, dependency, secrets, container and IaC gates', 'Release approvals recorded in 5Pilot', 'Managed WAF with custom rules and virtual patching', 'Evidence for customer security questionnaires'], proof: 'One application released through governed gates and protected by a tuned WAF.' },
];
export const SERVICES = [
  { id: 'workspace', title: 'Workspace set-up', icon: 'layers', body: 'Your secure workspace, users and devices set up on the serverless zero-trust core, with the right Microsoft subscriptions confirmed at onboarding.' },
  { id: 'service-desk', title: 'IT support & service desk', icon: 'desk', body: 'One V Pilot point of contact for requests, access, devices and problems.' },
  { id: 'endpoint', title: 'Endpoint & patch management', icon: 'devices', body: 'Devices enrolled, baselined, protected with antivirus and encryption, and patched on an agreed cadence.' },
  { id: 'software', title: 'Software management', icon: 'apps', body: 'People install from an approved catalogue. New software is checked for risk and licensing first.' },
  { id: 'change', title: 'Change & incident management', icon: 'shield', body: 'Changes requested, tested and approved by your named owners. Incidents detected, contained, restored and reviewed.' },
  { id: 'risk', title: 'Risk & business impact analysis', icon: 'doc', body: 'Risks owned and treated, and critical processes ranked by business impact, in 5Pilot Govern.' },
  { id: 'privacy', title: 'Privacy & DPDP operations', icon: 'lock', body: 'Data inventory, consent support, rights requests, breach response and processor agreements, aligned with the DPDP Act, 2023.' },
  { id: 'vendor', title: 'Vendor assessment', icon: 'identity', body: 'Suppliers tiered by the services they support, assessed and monitored.' },
  { id: 'appsec', title: 'AppSec & WAF operations', icon: 'waf', body: 'DevSecOps pipeline gates, release approvals and a managed web application firewall.' },
  { id: 'audit', title: 'Audit & certification support', icon: 'check', body: 'Value-added support for ISO/IEC 27001 and, on request, other frameworks, built from the evidence your operations produce.' },
];
export const FAQS = [
  ['Who provides zPilot Cloud?', 'V Pilot Cyber Solutions LLP. zPilot Cloud is our managed zero-trust workspace: we set it up on a serverless Microsoft cloud core and our experts run your IT support, cyber operations and compliance operations as one package.'],
  ['Why is it called zPilot Cloud?', 'z for zero trust, Pilot because V Pilot experts operate it for you, and Cloud because the core is serverless: no servers to buy, host or patch.'],
  ['We\'re only 15 people. Is this for us?', 'Yes. zPilot starts at 10 people. Smaller teams usually start on zPilot Managed.'],
  ['Do you help us comply with the DPDP Act?', 'Yes. zPilot Governed includes privacy operations aligned with the DPDP Act, 2023. You remain the Data Fiduciary; we support your compliance.'],
  ['What happens to our existing laptops and data?', 'We enrol your existing devices and move them onto the zero-trust core during onboarding, starting with a pilot group.'],
  ['Can we move up a package later?', 'Yes. Move from Managed to Governed or Assured at any time. Your records and evidence carry forward.'],
];

const S = (i) => ({ label: SOLUTIONS[i].menu, to: `/solutions/${SOLUTIONS[i].slug}`, desc: SOLUTIONS[i].title, icon: SOLUTIONS[i].icon });
export const NAV = [
  { label: 'zPilot Cloud', to: '/zpilot-cloud', intro: 'V Pilot\'s managed zero-trust workspace: a serverless core with IT support, cyber operations and compliance operations in one package.',
    columns: [
      { title: 'The package', items: [
        { label: 'What zPilot Cloud is', to: '/zpilot-cloud', desc: 'Workspace, IT support, CyberOps, compliance', icon: 'layers' },
        { label: 'Zero-trust endpoint', to: '/zpilot-cloud#endpoint', desc: 'How every laptop becomes a governed control', icon: 'devices' },
        { label: 'Onboarding', to: '/zpilot-cloud/onboarding', desc: 'Assess, set up, prove, pilot', icon: 'arrow' } ] },
      { title: 'Governance and applications', items: [
        { label: 'Compliance with 5Pilot', to: '/zpilot-cloud#governance', desc: 'Risk, privacy (DPDP), vendors, audit', icon: 'doc' },
        { label: 'AppSec Governance', to: '/zpilot-cloud/appsec-governance', desc: 'DevSecOps aligned with ISO/IEC 27034', icon: 'apps' },
        { label: 'Managed WAF', to: '/zpilot-cloud/appsec-governance#waf', desc: 'Custom rules, virtual patching, tuning', icon: 'waf' } ] } ],
    feature: { kicker: 'The name', title: 'Zero trust. Piloted. Serverless.', body: 'z for zero trust, Pilot for V Pilot\'s experts, Cloud for the serverless core.', to: '/zpilot-cloud#name', cta: 'Why zPilot Cloud' } },
  { label: 'Solutions', to: '/solutions', intro: 'Start from what you need. V Pilot brings the workspace, the team and the evidence.',
    columns: [{ title: 'I need to...', items: [S(0), S(1), S(2)] }, { title: 'I also need to...', items: [S(3), S(4)] }],
    feature: { kicker: 'Find your package', title: 'Two questions. One recommendation.', body: 'Tell us how many people you have and what you need V Pilot to run.', to: '/plans#selector', cta: 'Find your package' } },
  { label: 'Services', to: '/services', intro: 'Everything V Pilot sets up, operates and supports, from one integrated team.',
    columns: [
      { title: 'Workspace & IT support', items: [
        { label: 'Workspace set-up', to: '/services#workspace', desc: 'Your secure workspace, set up for you', icon: 'layers' },
        { label: 'IT support & service desk', to: '/services#service-desk', desc: 'One point of contact', icon: 'desk' },
        { label: 'Endpoint & patch management', to: '/services#endpoint', desc: 'Secure, patched, compliant devices', icon: 'devices' } ] },
      { title: 'Cyber & compliance operations', items: [
        { label: 'Change, incident & risk', to: '/services#change', desc: 'Approved, recorded, reviewed', icon: 'shield' },
        { label: 'Privacy & DPDP operations', to: '/services#privacy', desc: 'Aligned with the DPDP Act, 2023', icon: 'lock' },
        { label: 'Vendor assessment', to: '/services#vendor', desc: 'Critical suppliers assessed', icon: 'identity' } ] } ],
    feature: { kicker: 'With 5Pilot', title: 'Risk · Privacy · Vendors · Audit', body: 'Every decision recorded with an owner, an approval and the evidence behind it.', to: '/services', cta: 'Explore services' } },
  { label: 'Assurance', to: '/assurance', intro: 'Confidence your customers, auditors and board can verify.',
    columns: [
      { title: 'Trust', items: [
        { label: 'Trust centre', to: '/trust', desc: 'How we protect your tenant and data', icon: 'shield' },
        { label: 'Privacy & DPDP', to: '/privacy', desc: 'Our notice under the DPDP Act, 2023', icon: 'lock' } ] },
      { title: 'Standards', items: [
        { label: 'Responsibility model', to: '/assurance#responsibility', desc: 'Who runs what, who decides what', icon: 'layers' },
        { label: 'Standards & certification', to: '/assurance#certification', desc: 'ISO/IEC 27001 support as a value-add', icon: 'doc' } ] } ],
    feature: { kicker: 'Your data, your decisions', title: 'V Pilot operates. You stay in charge.', body: 'You own your tenant and data and approve every material decision.', to: '/assurance#responsibility', cta: 'See the model' } },
  { label: 'Plans', to: '/plans', intro: 'Choose the package V Pilot operates for you, sized to your people.',
    columns: [
      { title: 'Packages', items: MODELS.map((m) => ({ label: m.name, to: `/plans#${m.key}`, desc: m.line, icon: m.key === 'managed' ? 'devices' : m.key === 'governed' ? 'doc' : 'apps' })) },
      { title: 'Choose', items: [
        { label: 'Find your package', to: '/plans#selector', desc: 'Two questions, one recommendation', icon: 'check' },
        { label: 'Compare packages', to: '/plans#compare', desc: 'Everything included, side by side', icon: 'layers' } ] } ],
    feature: { kicker: 'From 10 to 300 people', title: 'A package for every stage.', body: 'Team, Growth or Scale. Move up at any time; your records carry forward.', to: '/plans', cta: 'See plans' } },
];
