import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { site } from './content/site';
import { identity } from './content/identity';
import { expression } from './content/expression';
import { touchpoints } from './content/touchpoints';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { ShowcasePageView } from './pages/ShowcasePageView';
import { Voice } from './pages/Voice';
import { People } from './pages/People';
import { NotFound } from './pages/NotFound';
import { Gallery } from './pages/Gallery';
import { SearchResults } from './pages/SearchResults';
import { Feedback } from './components/Feedback';

/** Scroll to top on page change; hash targets are handled by the section that owns them. */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
    else requestAnimationFrame(() => document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ block: 'start' }));
  }, [pathname, hash]);
  return null;
}

export function App() {
  const { pathname } = useLocation();
  return (
    <>
      <a href="#main" className="skip-link">{site.skipLink}</a>
      <ScrollManager />
      <Header />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          {[identity, expression, touchpoints].map((p) => (
            <Route key={p.path} path={p.path} element={<ShowcasePageView page={p} />} />
          ))}
          <Route path="/the-good-voice" element={<Voice />} />
          <Route path="/good-energy-people" element={<People />} />
          <Route path="/good-work-gallery" element={<Gallery />} />
          <Route path={site.search.page.path} element={<SearchResults />} />
          {/* Old link from the test build pointed "colour palette" here. */}
          <Route path="/visual-identity" element={<Navigate to="/the-good-identity#colours-of-good--primary-palette" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {/* Guideline pages ask "Was this page helpful?"; keyed by path so each page starts unanswered. */}
      {pathname !== '/' && <Feedback key={pathname} />}
      <Footer />
    </>
  );
}
