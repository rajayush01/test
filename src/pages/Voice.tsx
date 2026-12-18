import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { voice } from '../content/voice';
import { slug } from '../lib/media';
import { useTitle } from '../lib/hooks';
import { PageHero } from '../components/PageHero';
import { Picture } from '../components/Picture';
import { DownloadButton } from '../components/DownloadButton';

export function Voice() {
  useTitle(voice.metaTitle);
  const { hash } = useLocation();
  // Footer deep links: /the-good-voice#tone-of-voice, #brand-voice.
  useEffect(() => {
    const el = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
    if (el) requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }));
  }, [hash]);
  return (
    <>
      <PageHero hero={voice.hero} />
      {/* Layout matches the live test build (3 Dec 2026): full-width cards, teal text panel + image, alternating sides. */}
      <div className="guides">
        {voice.guides.map((g, i) => (
          <article className={`guide${i % 2 ? ' guide--alt' : ''}`} key={g.title} id={slug(g.title)}>
            <div className="guide__body">
              <h2>{g.title}</h2>
              <p>{g.body}</p>
              <DownloadButton d={g.download} />
            </div>
            <Picture src={g.image} alt={g.imageAlt} className="guide__img" />
          </article>
        ))}
      </div>
    </>
  );
}
