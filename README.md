# prodsecops.com — zPilot Cloud by V Pilot (v4.0, release candidate)

Provider: V Pilot Cyber Solutions LLP · Offering: zPilot Cloud, a managed zero-trust workspace.
Stack: React 18 · React Router 6 · Vite 5 · Tailwind CSS 3 · GitHub Pages (GitHub Actions).

## What changed in v4.0
- Leader's problem: large consolidation stage (10 scattered tools converge → zPilot core → 4 package parts orbit in). Mobile shows a 2×2 grid.
- AppSec Governance: smooth lemniscate infinity, 8 gradient segments with perpendicular dividers, travelling light pulse, breathing SEC hub, phase chips.
- Header: top bar shows only sibling links (right-aligned); compact 11.5px menu, right-aligned with buttons.
- Footer: © year line "© 2026 V Pilot Cyber Solutions LLP. zPilot Cloud is a service of V Pilot Cyber Solutions LLP."; social icons (LinkedIn, GitHub, email); contact emails.
- Emails moved to vpilot.org: info@, support@, privacy@ (Grievance Officer), security@.
- SEO: per-route titles/descriptions/canonical/OG, JSON-LD (Organization, Service, WebSite, FAQPage), sitemap.xml, robots.txt, 1200×630 og-image.png, semantic headings, table captions.
- SEO-friendly URLs: /zpilot-cloud, /zpilot-cloud/onboarding, /zpilot-cloud/appsec-governance (old /platform URLs redirect).

## Configure before publishing
1. `src/data/content.js` → `SOCIAL`: add X/YouTube URLs if vpilot.org uses them (empty = hidden).
2. Make sure info@, support@, privacy@ and security@vpilot.org mailboxes exist.
3. Legal review of /privacy, /terms, /cookies. Confirm package contents and sizing bands.
4. After deployment: verify prodsecops.com in Google Search Console and submit /sitemap.xml.

## Deploy
Branch `zpilot-redesign` → replace repository contents (keep `.git`) → review → merge to `main`.
Settings > Pages > Source: GitHub Actions. Custom domain: prodsecops.com (CNAME included).
