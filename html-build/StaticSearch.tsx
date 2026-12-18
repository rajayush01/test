import { Link } from 'react-router-dom';
import { site } from '../src/content/site';
import { SearchBox } from '../src/components/SearchBox';

/** search.html: the results list is filled in by client.ts from ?q=. */
export function StaticSearch() {
  const s = site.search;
  return (
    <section className="search-page" aria-labelledby="search-page-h" data-search-page>
      <h1 id="search-page-h">{s.page.title}</h1>
      <SearchBox />
      <p className="search-page__count" role="status" data-search-count>{s.page.prompt}</p>
      <ol className="search-page__list" data-search-list hidden />
      <p data-search-request hidden><a href={site.footer.request.href}>{s.request}</a></p>
      <h2 className="search-page__browse">{s.page.browse}</h2>
      <ul className="search-page__sections">
        {site.nav.map((n) => (
          <li key={n.to}><Link to={n.to}><span className="search-page__name">{n.label}</span><span className="search-page__detail">{n.detail}</span></Link></li>
        ))}
      </ul>
    </section>
  );
}
