import { useEffect, useState } from 'react';
import { home } from '../content/home';
import { site } from '../content/site';
import { prefersReducedMotion } from '../lib/hooks';
import { bg } from './Picture';

/** Rotating manifesto. Pausable (WCAG 2.2.2) and static when reduced motion is preferred. */
export function Manifesto() {
  const slides = home.manifesto;
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(() => !prefersReducedMotion());

  useEffect(() => {
    if (!playing) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % slides.length), 7000);
    return () => window.clearInterval(t);
  }, [playing, slides.length]);

  return (
    <section className="manifesto" aria-roledescription="carousel" aria-label={home.manifestoLabel}>
      {slides.map((s, n) => (
        <div key={s.image} className={`manifesto__slide${n === i ? ' is-active' : ''}`} style={bg(s.image)} aria-hidden={n !== i} role="group" aria-roledescription="slide" aria-label={`${n + 1} of ${slides.length}`}>
          <div className="manifesto__text">
            <h2>{s.heading.map((l) => <span key={l.text} className={l.highlight ? 'hl' : undefined}>{l.text} </span>)}</h2>
            {s.body.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
      ))}
      <div className="manifesto__controls">
        <button type="button" className="icon-btn icon-btn--light" aria-label={playing ? site.common.pause : site.common.play} onClick={() => setPlaying((p) => !p)}>
          {playing ? '❚❚' : '▶'}
        </button>
        {slides.map((s, n) => (
          <button key={s.image} type="button" className={`dot dot--light${n === i ? ' is-active' : ''}`} aria-label={site.common.slide(n + 1, slides.length)} aria-current={n === i} onClick={() => { setI(n); setPlaying(false); }} />
        ))}
      </div>
    </section>
  );
}
