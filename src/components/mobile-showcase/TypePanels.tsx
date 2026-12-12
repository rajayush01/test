import type { TypeHierarchyPanel, TypeSpecimenPanel, TypeUsagePanel } from '../../content/types';
import { Picture } from '../Picture';
import { alt } from './alt';

const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER = 'abcdefghijklmnopqrstuvwxyz';
const SYMBOLS = '!@#$%^&*()-+{}[];:‘“?,.<>\\|=~`0123456789';

function Head({ eyebrow, title, paragraphs }: { eyebrow: string; title: string; paragraphs: string[] }) {
  return (
    <div className="msm-type-panel__head">
      <h3>
        <span className="msm-showcase__intro-eyebrow">{eyebrow}</span>
        {title}
      </h3>
      {paragraphs.map((p) => <p key={p}>{p}</p>)}
    </div>
  );
}

/** Typeface specimen set in the live font: display word, weights and character set. */
export function TypeSpecimen({ panel }: { panel: TypeSpecimenPanel }) {
  const family = panel.family === 'Monda' ? "'Monda', sans-serif" : "Tahoma, Verdana, 'Segoe UI', sans-serif";
  return (
    <div className="msm-type-panel">
      <Head eyebrow={panel.eyebrow} title={panel.title} paragraphs={panel.paragraphs} />
      <div className="msm-specimen" style={{ fontFamily: family }}>
        <div className="msm-specimen__top">
          <p className="msm-specimen__display" aria-hidden="true">{panel.display}</p>
          <ul className="msm-specimen__weights">
            {panel.weights.map((w) => <li key={w.label} style={{ fontWeight: w.weight }}>{w.label}</li>)}
          </ul>
        </div>
        <p className="msm-specimen__chars" aria-label={`${panel.family} character set`}>
          <span>{UPPER.split('').join(' ')}</span>
          <span>{LOWER.split('').join(' ')}</span>
          <span>{SYMBOLS}</span>
        </p>
      </div>
      {panel.fontNote && <p className="msm-type-panel__note">{panel.fontNote}</p>}
    </div>
  );
}

/** Which typeface to use where, as a real table. */
export function TypeUsage({ panel }: { panel: TypeUsagePanel }) {
  return (
    <div className="msm-type-panel">
      <Head eyebrow={panel.eyebrow} title={panel.title} paragraphs={panel.paragraphs} />
      <table className="msm-usage-table">
        <thead>
          <tr><th scope="col">Platforms</th>{panel.typefaces.map((t) => <th key={t} scope="col">{t}</th>)}</tr>
        </thead>
        <tbody>
          {panel.rows.map((r) => (
            <tr key={r.platform}>
              <th scope="row">{r.platform}</th>
              {panel.typefaces.map((t) => (
                <td key={t}>{r.use === t ? <><span aria-hidden="true">✓</span><span className="msm-sr-only">Yes</span></> : <span className="msm-sr-only">No</span>}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Type hierarchy: levels as live text, the sample layout as an image, and the size ratios set in Monda. */
export function TypeHierarchy({ panel }: { panel: TypeHierarchyPanel }) {
  return (
    <div className="msm-type-panel">
      <Head eyebrow={panel.eyebrow} title={panel.title} paragraphs={panel.paragraphs} />
      <ul className="msm-levels">
        {panel.levels.map((l) => (
          <li key={l.label}>{l.label} - <strong style={{ fontWeight: l.weight }}>{l.font}</strong></li>
        ))}
      </ul>
      <div className="msm-type-panel__image"><Picture src={panel.image} alt={alt[panel.image] ?? ''} /></div>
      <ul className="msm-scale">
        {panel.scale.map((s) => (
          <li key={s.sub + s.size}>
            <span className="msm-scale__label">{s.label}<br />{s.sub}</span>
            <span className="msm-scale__sample" style={{ fontSize: `${s.size}em` }} aria-hidden="true">Lorem</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
