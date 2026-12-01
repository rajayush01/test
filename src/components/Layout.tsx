import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { useAssetProtection } from '../hooks/useAssetProtection';

export default function Layout() {
  const { pathname, hash } = useLocation();
  useAssetProtection();

  // New page → start at the top, or jump to the #section the link points at (instant, so it lands exactly)
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
      return;
    }
    const id = decodeURIComponent(hash.slice(1));
    const jump = () => document.getElementById(id)?.scrollIntoView({ block: 'start', behavior: 'instant' as ScrollBehavior });
    jump();
    const t = window.setTimeout(jump, 150); // once more after fonts/layout settle
    return () => window.clearTimeout(t);
  }, [pathname, hash]);

  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}
