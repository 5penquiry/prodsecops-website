import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { useSeo } from '../lib/seo';

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) { const el = document.getElementById(hash.slice(1)); if (el) { setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60); return; } }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}
export default function Layout() {
  useSeo();
  return (<><a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-navy">Skip to content</a><ScrollManager /><Header /><main id="main"><Outlet /></main><Footer /></>);
}
