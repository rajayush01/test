import { renderToStaticMarkup } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import type { ReactElement } from 'react';
import { site } from '../src/content/site';
import { home } from '../src/content/home';
import { identity } from '../src/content/identity';
import { expression } from '../src/content/expression';
import { touchpoints } from '../src/content/touchpoints';
import { voice } from '../src/content/voice';
import { people } from '../src/content/people';
import { gallery } from '../src/content/gallery';
import type { ShowcasePage } from '../src/content/types';
import { Header } from '../src/components/Header';
import { Footer } from '../src/components/Footer';
import { Home } from '../src/pages/Home';
import { Voice } from '../src/pages/Voice';
import { People } from '../src/pages/People';
import { NotFound } from '../src/pages/NotFound';
import { PageHero } from '../src/components/PageHero';
import { SupportBand } from '../src/components/SupportBand';
import { StaticShowcase } from './StaticShowcase';
import { StaticGallery } from './StaticGallery';
import { StaticSearch } from './StaticSearch';
import { Feedback } from '../src/components/Feedback';

const showcase = (page: ShowcasePage) => (
  <>
    <PageHero hero={page.hero} />
    <div className="hubs">{page.hubs.map((h, i) => <StaticShowcase key={h.title} hub={h} eager={i === 0} />)}</div>
    <SupportBand band={page.support} />
  </>
);

export interface PageDef { route: string; file: string; title: string; el: ReactElement }

export const pages: PageDef[] = [
  { route: '/', file: 'index.html', title: home.metaTitle, el: <Home /> },
  ...[identity, expression, touchpoints].map((p) => ({ route: p.path, file: `${p.path.slice(1)}.html`, title: p.metaTitle, el: showcase(p) })),
  { route: voice.path, file: `${voice.path.slice(1)}.html`, title: voice.metaTitle, el: <Voice /> },
  { route: people.path, file: `${people.path.slice(1)}.html`, title: people.metaTitle, el: <People /> },
  { route: gallery.path, file: `${gallery.path.slice(1)}.html`, title: gallery.metaTitle, el: <StaticGallery /> },
  { route: site.search.page.path, file: 'search.html', title: site.search.page.metaTitle, el: <StaticSearch /> },
  { route: '/404', file: '404.html', title: site.notFound.metaTitle, el: <NotFound /> },
];

export function renderBody(p: PageDef): string {
  return renderToStaticMarkup(
    <StaticRouter location={p.route}>
      <a href="#main" className="skip-link">{site.skipLink}</a>
      <Header />
      <main id="main" tabIndex={-1}>{p.el}</main>
      {p.route !== '/' && <Feedback />}
      <Footer />
    </StaticRouter>,
  );
}
