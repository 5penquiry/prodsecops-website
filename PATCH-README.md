# zPilot Cloud site — final patch v4.1.0

Copy these files over your zpilot4 folder (same paths), then run in PowerShell:

    Remove-Item -Recurse -Force node_modules, package-lock.json
    npm install
    npm audit          # expected: found 0 vulnerabilities
    npm run build
    npm run preview    # test the production build at http://localhost:4173

Files
- package.json                 react-router-dom ^6.30.6 -> ^7.18.7 (fixes GHSA-wrjc-x8rr-h8h6, GHSA-337j-9hxr-rhxg,
                               GHSA-7m2v-44vx-v55w, GHSA-x8j4-g9rr-8j87). No source changes needed: every API the
                               site uses (BrowserRouter, Routes, Route, Navigate, Link, Outlet, useLocation,
                               useParams, useSearchParams) is unchanged in v7.
- scripts/postbuild.mjs        Pre-renders title, description, canonical and Open Graph tags for every route into
                               dist/<route>/index.html (HTTP 200 for deep links on GitHub Pages), writes a noindex
                               404.html and regenerates sitemap.xml with today's date.
- src/components/Footer.jsx    Copyright bar reduced to "© <year> V Pilot Cyber Solutions LLP. All rights reserved."
- .github/workflows/static.yml Unchanged from v4.0.1 (Node 22 + npm audit gate).

Commit package-lock.json after installing.
After going live: Google Search Console -> add prodsecops.com -> submit https://prodsecops.com/sitemap.xml.
