import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SEO, SITE_URL } from '../data/content';

function setMeta(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.setAttribute('content', value);
}

/** Updates title, description, canonical and social tags for every route. */
export function useSeo(override) {
  const { pathname } = useLocation();
  useEffect(() => {
    const clean = pathname.replace(/\/$/, '') || '/';
    const entry = override || SEO[clean];
    if (!entry) return; // pages without a static entry set their own (solution detail, 404)
    const [title, desc] = entry;
    document.title = title;
    setMeta('name', 'description', desc);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', desc);
    setMeta('property', 'og:url', `${SITE_URL}${clean === '/' ? '/' : clean}`);
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', desc);
    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link); }
    link.href = `${SITE_URL}${clean === '/' ? '/' : clean}`;
  }, [pathname, override]);
}
