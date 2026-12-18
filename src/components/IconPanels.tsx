import type { AnnotatedPanel, FigureGridPanel, IconGridPanel } from '../content/types';
import { Picture } from './Picture';
import { alt } from '../content/alt';

/** Icon set as a reflowing grid: each icon is its own image, its name is live text. */
export function IconGrid({ panel }: { panel: IconGridPanel }) {
  return (
    <div className="icon-panel">
      <h3 className="icon-panel__title">{panel.title}</h3>
      <ul className="icon-grid">
        {panel.icons.map((i) => (
          <li key={i.image}>
            <Picture src={i.image} alt="" />
            <span>{i.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Diagram with numbered markers; the notes are listed underneath as live text. */
export function Annotated({ panel }: { panel: AnnotatedPanel }) {
  return (
    <div className="icon-panel">
      {panel.title && <h3 className="icon-panel__title">{panel.title}</h3>}
      <div className="annotated">
        <Picture src={panel.image} alt={alt[panel.image] ?? ''} />
        {panel.notes.map((n, i) => (
          <span key={n.text} className="annotated__pin" style={{ left: `${n.x}%`, top: `${n.y}%` }} aria-hidden="true">{i + 1}</span>
        ))}
      </div>
      <ol className="annotated__notes">
        {panel.notes.map((n) => <li key={n.text}>{n.text}</li>)}
      </ol>
    </div>
  );
}

/** Steps or examples side by side (stacked on phones), each with a live caption. */
export function FigureGrid({ panel }: { panel: FigureGridPanel }) {
  return (
    <div className="icon-panel">
      {panel.title && <h3 className="icon-panel__title">{panel.title}</h3>}
      <ol className="figure-grid">
        {panel.figures.map((f) => (
          <li key={f.image}>
            <Picture src={f.image} alt={alt[f.image] ?? ''} />
            <span>{f.caption}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
