# Apply the v1.1 update on top of nativepilot-website v1.0

1. Copy every file in this folder over the v1.0 repository root, keeping the same paths (overwrite when asked).
   New files: src/components/FlightMotion.jsx, src/components/flight-motion.css, src/pages/DpdpPage.jsx
2. Update the package description (removes the last mention of the earlier brand):
   npm pkg set description="NativePilot by V Pilot Cyber Solutions - Piloted Desktop Infrastructure (nativepilot.com)"
3. Check nothing of the earlier brand remains (should print nothing):
   PowerShell:  Get-ChildItem -Recurse -File -Exclude *.png | Where-Object { $_.FullName -notmatch 'node_modules|dist' } | Select-String -Pattern 'zpilot' -List
   bash:        grep -rli zpilot --exclude-dir=node_modules --exclude-dir=dist .
4. npm ci && npm run build   (expect: "pre-rendered 22 routes")
5. npx vite preview and check /, /dpdp-protection, /packages, /how-it-works, then push to a staging branch first.
