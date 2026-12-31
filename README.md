# nativepilot.com — NativePilot by V Pilot (v1.1)

**Piloted Desktop Infrastructure.** Enterprise-grade security without enterprise infrastructure: the Windows desktops
people already use, engineered into zero-trust, audit-ready, integrity-validated endpoints — centrally controlled,
privacy-protected for India's DPDP Act and changed only with the customer's approval.

## What changed in v1.1
- **All references to the earlier brand removed** (top bar, FAQ, 404 page, redirects, code comments, README).
- **Brand story — the controlled-flight model**: an emergency parachute recovers after failure; a customised, piloted
  canopy travels short distances safely without an airport. Small businesses reach secure, audit-ready operations
  without first buying firewall appliances, running AD servers or funding a VDI farm (for in-scope desktops).
- **Cost-, resource- and security-optimised** narrative in the hero and the new `ControlledFlight` visual.
- **DPDP privacy protection** on the homepage (`#privacy`) and a new page `/dpdp-protection`:
  Map → Protect → Control → Monitor → Respond → Erase & prove, a live DPDP timeline (Rules notified Nov 2025;
  Data Fiduciary obligations from May 2027) and a safeguard map.
- **Delivery models**: `Platform` is now **NativePilot Essentials** — the DPDP-ready, centrally controlled desktop for SMBs
  (featured). Co-Managed and Managed build on it.
- New solution `/solutions/protect-personal-data`; `rationalise-vdi` re-titled "Replace servers and legacy VDI".

## New motion (src/components/FlightMotion.jsx + flight-motion.css)
| Component | What it explains |
|---|---|
| `ControlledFlight` | Reserve → steerable → piloted canopy story; infrastructure route (5 stations, moving token) vs piloted route (canopy glides along an arc steered by Identity, Device integrity, Personal data, Approval, Evidence); 5 vs 0 stat cards; cost/resource/security panel |
| `PrivacyCommand` | One privacy console pushing six safeguard stages to six endpoints; per-endpoint progress dots |
| `DpdpTimeline` | DPDP commencement milestones with a live "Today" marker |
SVG motion uses `<animateMotion>`, which is not rendered at all under `prefers-reduced-motion`; CSS loops are disabled there too.

## Home page order
Hero → four attributes → controlled-flight model → DPDP privacy protection → desktop models A/B/C → limits →
six controls → governed change → customer scope → leadership view → personas → delivery models → assurance →
pilot → PUDICA Autonomy → FAQ.

## Confirm before publishing
1. Essentials contents (privacy register, log review cadence, breach runbook) match what V Pilot will deliver.
2. Log retention: one-year retention for in-scope logs may need extra Microsoft licensing or log storage.
3. DPDP copy is orientation, not legal advice — legal review of `/dpdp-protection`, `/privacy`, `/terms`.
4. `CONSOLE_URL` (`https://native.vpilot.org`), the N monogram and the portfolio lines, as in v1.0.

## Build
```bash
npm ci && npm run build && npx vite preview
```
