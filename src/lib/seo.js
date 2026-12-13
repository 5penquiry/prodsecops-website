import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SEO, SITE_URL } from '../data/content';

function setMeta(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.setAttribute('content', value);
}

/** Sets title, description, canonical and social tags. Pages without a static SEO entry pass `override`. */
export function useSeo(override) {
  const { pathname } = useLocation();
  useEffect(() => {
    const clean = pathname.replace(/\/$/, '') || '/';
    const entry = override || SEO[clean];
    if (!entry) return;
    const [title, desc] = entry;
    const url = `${SITE_URL}${clean === '/' ? '/' : `${clean}/`}`;
    document.title = title;
    setMeta('name', 'description', desc);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', desc);
    setMeta('property', 'og:url', url);
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', desc);
    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link); }
    link.href = url;
  }, [pathname, override?.[0]]);
}
