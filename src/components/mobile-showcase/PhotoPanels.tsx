import { useRef, useState } from 'react';
import type { PhotoDontsPanel, PrinciplesPanel } from '../../content/types';
import { site } from '../../content/site';
import { Picture } from '../Picture';
import { alt } from './alt';

/** Photography principles as colour cards with live text. */
export function Principles({ panel }: { panel: PrinciplesPanel }) {
  return (
    <div className="msm-photo-panel">
      <ul className="msm-principles">
        {panel.principles.map((p) => (
          <li key={p.title} className="msm-principle" style={{ background: p.colour }}>
            <h3 className="msm-principle__title">{p.title}</h3>
            <p className="msm-principle__label">What it means:</p>
            <p>{p.means}</p>
            <p className="msm-principle__label">Photography should:</p>
            <ol type="a">{p.should.map((s) => <li key={s}>{s}</li>)}</ol>
            <p className="msm-principle__feel"><strong>Feel: {p.feel}</strong></p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Photo rules as a checklist, then one slide per don't / do example pair (like the other Don'ts sections). */
export function PhotoDonts({ panel }: { panel: PhotoDontsPanel }) {
  const c = site.common;
  const [i, setI] = useState(0);
  const total = panel.pairs.length;
  const go = (n: number) => setI((n + total) % total);
  const startX = useRef<number | null>(null);
  const p = panel.pairs[i];
  return (
    <div className="msm-photo-panel">
      <ul className="msm-checklist">
        {panel.rules.map((r) => (
          <li key={r.title}>
            <span className="msm-checklist__tick" aria-hidden="true">✓</span>
            <span><strong>{r.title}</strong> {r.text}</span>
          </li>
        ))}
      </ul>
      <div
        className="msm-pair-slider"
        onPointerDown={(e) => { startX.current = e.clientX; }}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          startX.current = null;
          if (Math.abs(dx) > 40) go(dx < 0 ? i + 1 : i - 1);
        }}
      >
        <div className="msm-pair" aria-live="polite">
          <figure>
            <Picture src={p.dont.image} alt={alt[p.dont.image] ?? ''} />
            <figcaption><span className="msm-tag msm-tag--dont">Don’t</span> {p.dont.caption}</figcaption>
          </figure>
          <figure>
            <Picture src={p.do.image} alt={alt[p.do.image] ?? ''} />
            <figcaption><span className="msm-tag msm-tag--do">Do</span> {p.do.caption}</figcaption>
          </figure>
        </div>
        <div className="msm-showcase__controls">
          <button type="button" className="msm-icon-btn" aria-label={c.previous} onClick={() => go(i - 1)}>‹</button>
          <div className="msm-dots">
            {panel.pairs.map((x, n) => (
              <button key={x.dont.image} type="button" className={`msm-dot${n === i ? ' msm-is-active' : ''}`} aria-label={c.slide(n + 1, total)} aria-current={n === i} onClick={() => go(n)} />
            ))}
          </div>
          <button type="button" className="msm-icon-btn" aria-label={c.next} onClick={() => go(i + 1)}>›</button>
        </div>
      </div>
    </div>
  );
}
