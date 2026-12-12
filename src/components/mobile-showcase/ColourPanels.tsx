import { useState } from 'react';
import type { Colour, ColourFamily } from '../../content/colours';
import type { PalettePanel, ProportionBar, TintsPanel } from '../../content/types';

export const INK = '#12242A';

function luminance(hex: string) {
  const v = hex.replace('#', '');
  const c = [0, 2, 4].map((i) => parseInt(v.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
/** White text where it passes WCAG AA (4.5:1) on the swatch, otherwise dark ink. */
export const textOn = (hex: string) => (contrast(hex, '#FFFFFF') >= 4.5 ? '#FFFFFF' : INK);
/** A few mid-tone brand colours reach 4.5:1 with neither white nor ink. Their text sits on a white chip (class `*--chip`) instead. */
export const needsChip = (hex: string) => Math.max(contrast(hex, '#FFFFFF'), contrast(hex, INK)) < 4.5;
export const swatchInk = (hex: string) => (needsChip(hex) ? INK : textOn(hex));

function CopyButton({ value, label, fg }: { value: string; label: string; fg: string }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setDone(true);
      setTimeout(() => setDone(false), 1500);
    } catch {
      /* Clipboard blocked: the value is still selectable as text. */
    }
  };
  return (
    <button type="button" className="msm-copy-btn" style={{ color: fg, borderColor: fg }} onClick={copy} aria-label={`Copy ${label} ${value}`}>
      <span aria-live="polite">{done ? 'Copied' : 'Copy'}</span>
    </button>
  );
}

function Codes({ c, fg }: { c: Colour; fg: string }) {
  return (
    <dl className="msm-codes">
      {c.pantone && (
        <div><dt>Pantone</dt><dd>{c.pantone.replace(/^Pantone /, '')}{c.note ? ` ${c.note}` : ''}</dd></div>
      )}
      <div><dt>HEX</dt><dd>{c.hex} <CopyButton value={c.hex} label={`${c.name} HEX`} fg={fg} /></dd></div>
      <div><dt>RGB</dt><dd>{c.rgb}</dd></div>
      <div><dt>CMYK</dt><dd>{c.cmyk}</dd></div>
    </dl>
  );
}

export function Palette({ panel }: { panel: PalettePanel }) {
  return (
    <div className="msm-colour-panel">
      {panel.intro && <p className="msm-colour-panel__intro">{panel.intro}</p>}
      <ul className="msm-palette">
        {panel.colours.map((c) => {
          return (
            <li key={c.hex} className="msm-palette__card">
              {/* Colour block on top; name and codes on a white strip in ink, so every swatch passes AA. */}
              <div className="msm-palette__swatch" style={{ background: c.hex }} aria-hidden="true" />
              <div className="msm-palette__info">
                <h3 className="msm-palette__name">{c.name}</h3>
                <Codes c={c} fg={INK} />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Tints({ panel }: { panel: TintsPanel }) {
  const [sel, setSel] = useState<[number, number]>([0, 0]);
  const fam: ColourFamily = panel.families[sel[0]];
  const c = fam.steps[sel[1]];
  return (
    <div className="msm-colour-panel">
      {panel.intro && <p className="msm-colour-panel__intro">{panel.intro}</p>}
      {panel.families.map((f, fi) => (
        <section key={f.name} className="msm-tints" aria-label={f.name}>
          <h3 className="msm-tints__name">{f.name}</h3>
          <div className="msm-tints__row">
            {f.steps.map((t, ti) => {
              const on = fi === sel[0] && ti === sel[1];
              return (
                <button
                  key={t.hex}
                  type="button"
                  className={`msm-tints__step${on ? ' msm-is-active' : ''}${needsChip(t.hex) ? ' msm-tints__step--chip' : ''}`}
                  style={{ background: t.hex, color: swatchInk(t.hex) }}
                  aria-pressed={on}
                  onClick={() => setSel([fi, ti])}
                >
                  <span className="msm-tints__step-label">{t.pantone ? t.pantone.replace(/^Pantone /, '') : t.step}</span>
                  <span className="msm-tints__step-hex">{t.hex}</span>
                  <span className="msm-visually-hidden">, {f.name}{t.pantone ? ` ${t.step}` : ''}</span>
                </button>
              );
            })}
          </div>
        </section>
      ))}
      <div className="msm-tints__detail" aria-live="polite">
        <div className="msm-tints__detail-swatch" style={{ background: c.hex }} aria-hidden="true" />
        <div className="msm-tints__detail-info">
          <h3 className="msm-palette__name">{fam.name} · {c.pantone ? `${c.pantone} ${c.step}` : c.step}</h3>
          <Codes c={{ ...c, pantone: undefined }} fg={INK} />
        </div>
      </div>
    </div>
  );
}

/** Colour proportions: a stacked bar plus a readable legend (labels never squeeze into thin segments). */
export function Proportions({ bar }: { bar: ProportionBar }) {
  return (
    <div className="msm-proportions">
      {bar.title && <h3 className="msm-proportions__title">{bar.title}</h3>}
      <p className="msm-proportions__set">{bar.set}</p>
      <div className="msm-proportions__bar" aria-hidden="true">
        {bar.segments.map((seg) => (
          <div key={seg.label} className="msm-proportions__seg" style={{ flexBasis: `${seg.pct}%` }}>
            {seg.colours.map((c) => <span key={c} style={{ background: c }} />)}
          </div>
        ))}
      </div>
      <ul className="msm-proportions__legend">
        {bar.segments.map((seg) => (
          <li key={seg.label}>
            <span className="msm-proportions__chips" aria-hidden="true">{seg.colours.map((c) => <span key={c} style={{ background: c }} />)}</span>
            <span className="msm-proportions__label">{seg.label}</span>
            <span className="msm-proportions__pct">{seg.pct}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
