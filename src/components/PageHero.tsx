import type { PageHero as Hero } from '../content/types';
import { bg } from './Picture';

export function PageHero({ hero }: { hero: Hero }) {
  return (
    <section className="page-hero" style={bg(hero.image)}>
      <div className="page-hero__content">
        <h1>{hero.title}</h1>
        <p>{hero.subtitle}</p>
      </div>
    </section>
  );
}
