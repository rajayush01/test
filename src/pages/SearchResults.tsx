import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { site } from '../content/site';
import { search } from '../lib/search';
import { useTitle } from '../lib/hooks';
import { SearchBox } from '../components/SearchBox';
import { SmartLink } from '../components/SmartLink';

/** Full results page: /search?q=... (the search box's "See all results" and Enter go here). */
export function SearchResults() {
  const s = site.search;
  useTitle(s.page.metaTitle);
  const [params] = useSearchParams();
  const q = (params.get('q') ?? '').trim();
  const results = useMemo(() => (q.length > 1 ? search(q, 200) : []), [q]);

  return (
    <section className="search-page" aria-labelledby="search-page-h">
      <h1 id="search-page-h">{s.page.title}</h1>
      <SearchBox initial={q} />
      {q.length > 1 ? (
        <>
          <p className="search-page__count" role="status">{results.length ? s.page.count(results.length, q) : s.noResults(q)}</p>
          {results.length > 0 ? (
            <ol className="search-page__list">
              {results.map((r) => (
                <li key={r.to + r.title}>
                  <SmartLink href={r.to}>{r.title}</SmartLink>
                  <span className="search-page__context">{r.context}</span>
                </li>
              ))}
            </ol>
          ) : (
            <p><SmartLink href={site.footer.request.href}>{s.request}</SmartLink></p>
          )}
        </>
      ) : (
        <p className="search-page__count">{s.page.prompt}</p>
      )}
      <h2 className="search-page__browse">{s.page.browse}</h2>
      <ul className="search-page__sections">
        {site.nav.map((n) => (
          <li key={n.to}><Link to={n.to}><span className="search-page__name">{n.label}</span><span className="search-page__detail">{n.detail}</span></Link></li>
        ))}
      </ul>
    </section>
  );
}
