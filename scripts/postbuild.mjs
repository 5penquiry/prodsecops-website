// Cross-platform post-build: pre-renders <head> for every route (HTTP 200 on GitHub Pages,
// correct titles/canonical/OG for crawlers), writes a noindex 404.html and regenerates sitemap.xml.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { SEO, SITE_URL, SOLUTIONS } from '../src/data/content.js';

const dist = resolve('dist');
const indexPath = join(dist, 'index.html');
if (!existsSync(indexPath)) { console.error('postbuild: dist/index.html not found.'); process.exit(1); }
const template = readFileSync(indexPath, 'utf8');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const routes = { ...SEO };
for (const s of SOLUTIONS) routes[`/solutions/${s.slug}`] = [`${s.menu} | NativePilot by V Pilot`, `${s.title} ${s.answer}`.slice(0, 158)];
const urlOf = (p) => `${SITE_URL}${p === '/' ? '/' : `${p}/`}`;

function render(path, [title, desc], { noindex = false } = {}) {
  const url = urlOf(path);
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(desc)}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(desc)}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${esc(desc)}$2`);
  if (noindex) html = html.replace(/(<meta name="robots" content=")[^"]*(")/, '$1noindex, follow$2');
  return html;
}
let count = 0;
for (const [path, meta] of Object.entries(routes)) {
  const out = path === '/' ? indexPath : join(dist, path.slice(1), 'index.html');
  mkdirSync(resolve(out, '..'), { recursive: true });
  writeFileSync(out, render(path, meta));
  count += 1;
}
writeFileSync(join(dist, '404.html'), render('/404', ['Page not found | NativePilot', 'This page has moved. Find NativePilot desktop models, DPDP privacy protection, solutions and the desktop pilot from the menu.'], { noindex: true }));
const today = new Date().toISOString().slice(0, 10);
const low = new Set(['/privacy', '/terms', '/cookies']);
const prio = (p) => (p === '/' ? '1.0' : ['/pilot', '/packages', '/dpdp-protection', '/how-it-works', '/desktop-models', '/governed-administration', '/delivery-teams', '/contact'].includes(p) ? '0.9' : low.has(p) ? '0.3' : '0.7');
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(routes).map((p) => `  <url><loc>${urlOf(p)}</loc><lastmod>${today}</lastmod><priority>${prio(p)}</priority></url>`).join('\n')}\n</urlset>\n`);
console.log(`postbuild: pre-rendered ${count} routes, wrote 404.html and sitemap.xml.`);
