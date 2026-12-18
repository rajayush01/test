import { useState } from 'react';
import { people, type Poster } from '../content/people';
import { useTitle } from '../lib/hooks';
import { slug } from '../lib/media';
import { PageHero } from '../components/PageHero';
import { Picture } from '../components/Picture';
import { SmartLink } from '../components/SmartLink';
import { SupportBand } from '../components/SupportBand';

export function People() {
  useTitle(people.metaTitle);
  return (
    <>
      <PageHero hero={people.hero} />
      <section className="people-section">
        <h2>{people.evp.heading}</h2>
        <p className="people-section__intro">{people.evp.intro}</p>
        <Picture src={people.evp.image} alt={people.evp.imageAlt} className="people-evp" />
      </section>
      {people.sets.map((set) => (
        <section className="people-section" key={set.heading} id={slug(set.heading)}>
          <h2>{set.heading}</h2>
          <p className="people-section__intro">{set.intro}</p>
          <div className={`posters posters--${set.posters.length}`}>
            {set.posters.map((p) => <FlipPoster key={p.title} p={p} />)}
          </div>
        </section>
      ))}
      <section className="people-section" id={slug(people.film.heading)}>
        <h2>{people.film.heading}</h2>
        <div className="film">
          <iframe src={people.film.embed} title={people.film.embedTitle} loading="lazy" allow="encrypted-media; picture-in-picture" allowFullScreen />
        </div>
        <p><SmartLink href={people.film.link.href} external className="btn btn--primary">{people.film.link.label} <span aria-hidden="true">↗</span></SmartLink></p>
      </section>
      <SupportBand band={people.support} />
    </>
  );
}

/**
 * Flip card like the live test build: poster on the front, title and text on the back.
 * Wide screens flip on hover or keyboard focus; touch screens flip on tap. Under 900px the
 * text sits under the poster with no flip (also as on live). Both faces stay in the page for screen readers.
 */
function FlipPoster({ p }: { p: Poster }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <article className={`poster${flipped ? ' is-flipped' : ''}`} tabIndex={0} data-flip onClick={() => setFlipped((f) => !f)}>
      <div className="poster__inner">
        <div className="poster__front"><Picture src={p.image} alt={people.posterAlt(p.title)} className="poster__img" /></div>
        <div className="poster__back">
          <h3>{p.title}</h3>
          <p>{p.body}</p>
        </div>
      </div>
    </article>
  );
}
