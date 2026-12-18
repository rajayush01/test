import { Link } from 'react-router-dom';
import { home } from '../content/home';
import { site } from '../content/site';
import { useTitle } from '../lib/hooks';
import { bg } from '../components/Picture';
import { media } from '../lib/media';
import { SearchBox } from '../components/SearchBox';
import { SmartLink } from '../components/SmartLink';
import { Manifesto } from '../components/Manifesto';
import { Framework } from '../components/Framework';

export function Home() {
  useTitle(home.metaTitle);
  return (
    <>
      <section className="home-hero" style={bg(home.hero.image)}>
        <div className="home-hero__content">
          <h1>{home.hero.title.map((l) => <span key={l}>{l}</span>)}</h1>
          <p>{home.hero.subtitle}</p>
        </div>
      </section>
      <div className="home-search">
        <SearchBox />
        <p className="popular">
          <span>{site.search.popularLabel}</span>
          {home.popular.map((p) => <SmartLink key={p.label} href={p.href}>{p.label}</SmartLink>)}
        </p>
      </div>
      <section className="tasks" aria-labelledby="tasks-h">
        <h2 id="tasks-h" className="visually-hidden">{home.tasksHeading}</h2>
        <ul className="tasks__grid">
          {home.tasks.map((t) => (
            <li key={t.to}>
              <Link to={t.to} className="task-card">
                <span className="task-card__title">{t.title}<span aria-hidden="true" className="task-card__arrow">→</span></span>
                <span className="task-card__need">{t.need}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <Manifesto />
      <Framework />
      <section className="brand-film" aria-labelledby="brand-film-h">
        <h2 id="brand-film-h" className="brand-film__heading">{home.brandFilm.heading}</h2>
        <div className="brand-film__frame"><video className="brand-film__video" src={media(home.brandFilm.video).src} poster={media(home.brandFilm.poster).src} controls playsInline preload="none" aria-label={home.brandFilm.label} /></div>
      </section>
    </>
  );
}
