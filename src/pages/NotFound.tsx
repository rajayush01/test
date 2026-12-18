import { Link } from 'react-router-dom';
import { site } from '../content/site';
import { useTitle } from '../lib/hooks';
import { SearchBox } from '../components/SearchBox';

export function NotFound() {
  const n = site.notFound;
  useTitle(n.metaTitle);
  return (
    <section className="not-found">
      <h1>{n.title}</h1>
      <p>{n.body}</p>
      <SearchBox />
      <ul className="not-found__links">
        {site.nav.map((s) => <li key={s.to}><Link to={s.to}>{s.label}</Link></li>)}
      </ul>
      <p><Link to={n.home.href} className="btn btn--primary">{n.home.label}</Link></p>
    </section>
  );
}
