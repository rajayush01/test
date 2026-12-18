import type { ShowcaseHub, LogoVersionsPanel, LockupsPanel, TintsPanel } from '../src/content/types';
import type { Colour } from '../src/content/colours';
import { site, requestMailto } from '../src/content/site';
import { alt } from '../src/content/alt';
import { hubId, itemId } from '../src/lib/search';
import { media } from '../src/lib/media';
import { Picture } from '../src/components/Picture';
import { DownloadButton } from '../src/components/DownloadButton';
import { ChooserOptions, ChooserResult } from '../src/components/LogoChooser';
import type { LogoChooser } from '../src/content/types';
import { SmartLink } from '../src/components/SmartLink';
import { Palette, Proportions, needsChip, swatchInk, INK } from '../src/components/ColourPanels';
import { TypeHierarchy, TypeSpecimen, TypeUsage } from '../src/components/TypePanels';
import { Annotated, FigureGrid, IconGrid } from '../src/components/IconPanels';
import { Principles } from '../src/components/PhotoPanels';
import type { PhotoDontsPanel } from '../src/content/types';

const c = site.common;

export function Controls({ n, many }: { n: number; many?: boolean }) {
  return (
    <div className="showcase__controls">
      <button type="button" className="icon-btn" aria-label={c.previous} data-prev>‹</button>
      {many && <span className="showcase__count" aria-hidden="true">1 / {n}</span>}
      <div className={`dots${many ? ' dots--many' : ''}`}>
        {Array.from({ length: n }, (_, k) => (
          <button key={k} type="button" className={`dot${k === 0 ? ' is-active' : ''}`} aria-label={c.slide(k + 1, n)} aria-current={k === 0} data-dot={k} />
        ))}
      </div>
      <button type="button" className="icon-btn" aria-label={c.next} data-next>›</button>
    </div>
  );
}

function Lockups({ panel }: { panel: LockupsPanel }) {
  const files = panel.lockups.map((l) => media(l.image));
  const widest = Math.max(...files.map((f) => f.w ?? 1));
  const rel = files.map((f) => (f.w ?? widest) / widest);
  const widths = rel.map((r) => Math.sqrt(r));
  const altOf = (name: string) => `${name} promise line lock-up: Good Energies That Work`;
  const tallest = Math.max(...files.map((f, k) => ((f.h ?? 1) / (f.w ?? 1)) * widths[k]));
  const n = panel.lockups.length;
  return (
    <>
      <div className="lockups lockups--slider">
        <p className="lockups__intro">{panel.intro}</p>
        <div aria-roledescription="carousel" aria-label="Promise line lock-ups" data-slider data-swipe>
          {panel.lockups.map((l, i) => (
            <div key={l.name} className="lockups__slide sl-item" hidden={i !== 0} role="group" aria-roledescription="slide" aria-label={`${l.name}, ${i + 1} of ${n}`}>
              <span className="lockups__name">{l.name}</span>
              <div className="lockups__frame" style={{ aspectRatio: `1 / ${tallest.toFixed(3)}` }}>
                <img src={files[i].src} width={files[i].w} height={files[i].h} alt={altOf(l.name)} draggable={false} style={{ width: `${widths[i] * 100}%` }} />
              </div>
            </div>
          ))}
          <Controls n={n} />
        </div>
      </div>
    </>
  );
}

function LogoVersions({ panel }: { panel: LogoVersionsPanel }) {
  return (
    <div className="logo-versions">
      <p className="logo-versions__intro">{panel.intro}</p>
      <div className="logo-versions__grid">
        {panel.versions.map((v) => (
          <figure key={v.name} className={`logo-versions__card logo-versions__card--${v.background}`}>
            <div className="logo-versions__art"><img src={v.logo} alt={`Suzlon logo, ${v.name.toLowerCase()}`} width={191} height={26} /></div>
            <figcaption><strong>{v.name}</strong><span>{v.usage}</span></figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

function Codes({ c: col }: { c: Colour }) {
  return (
    <dl className="codes">
      <div><dt>HEX</dt><dd>{col.hex} <button type="button" className="copy-btn" data-copy={col.hex} style={{ color: INK, borderColor: INK }} aria-label={`Copy ${col.name} HEX ${col.hex}`}><span aria-live="polite">Copy</span></button></dd></div>
      <div><dt>RGB</dt><dd>{col.rgb}</dd></div>
      <div><dt>CMYK</dt><dd>{col.cmyk}</dd></div>
    </dl>
  );
}

function Tints({ panel }: { panel: TintsPanel }) {
  return (
    <div className="colour-panel" data-tints>
      {panel.intro && <p className="colour-panel__intro">{panel.intro}</p>}
      {panel.families.map((f, fi) => (
        <section key={f.name} className="tints" aria-label={f.name}>
          <h3 className="tints__name">{f.name}</h3>
          <div className="tints__row">
            {f.steps.map((t, ti) => {
              const on = fi === 0 && ti === 0;
              return (
                <button key={t.hex} type="button" className={`tints__step${on ? ' is-active' : ''}${needsChip(t.hex) ? ' tints__step--chip' : ''}`} style={{ background: t.hex, color: swatchInk(t.hex) }} aria-pressed={on}
                  data-fam={fi} data-step={ti}>
                  <span className="tints__step-label">{t.pantone ? t.pantone.replace(/^Pantone /, '') : t.step}</span>
                  <span className="tints__step-hex">{t.hex}</span>
                  <span className="visually-hidden">, {f.name}{t.pantone ? ` ${t.step}` : ''}</span>
                </button>
              );
            })}
          </div>
        </section>
      ))}
      {panel.families.flatMap((f, fi) => f.steps.map((t, ti) => (
        <div key={`${fi}-${ti}`} className="tints__detail" hidden={!(fi === 0 && ti === 0)} data-detail-fam={fi} data-detail-step={ti} aria-live="polite">
          <div className="tints__detail-swatch" style={{ background: t.hex }} aria-hidden="true" />
          <div className="tints__detail-info">
            <h3 className="palette__name">{f.name} · {t.pantone ? `${t.pantone} ${t.step}` : t.step}</h3>
            <Codes c={t} />
          </div>
        </div>
      )))}
    </div>
  );
}

function PhotoDonts({ panel }: { panel: PhotoDontsPanel }) {
  const n = panel.pairs.length;
  return (
    <div className="photo-panel">
      <ul className="checklist">
        {panel.rules.map((r) => (
          <li key={r.title}><span className="checklist__tick" aria-hidden="true">✓</span><span><strong>{r.title}</strong> {r.text}</span></li>
        ))}
      </ul>
      <div className="pair-slider" data-slider data-swipe>
        {panel.pairs.map((p, i) => (
          <div key={p.dont.image} className="pair sl-item" hidden={i !== 0}>
            <figure>
              <Picture src={p.dont.image} alt={alt[p.dont.image] ?? ''} />
              <figcaption><span className="tag tag--dont">Don’t</span> {p.dont.caption}</figcaption>
            </figure>
            <figure>
              <Picture src={p.do.image} alt={alt[p.do.image] ?? ''} />
              <figcaption><span className="tag tag--do">Do</span> {p.do.caption}</figcaption>
            </figure>
          </div>
        ))}
        <Controls n={n} />
      </div>
    </div>
  );
}

/** Same layout as the React Showcase, but every tab and slide is in the HTML; plain JS toggles `hidden`. */
export function StaticShowcase({ hub, eager = false }: { hub: ShowcaseHub; eager?: boolean }) {
  const id = hubId(hub.title);
  return (
    <section className="showcase" id={id} aria-labelledby={`${id}-h`} data-showcase>
      <div className="showcase__head">
        <h2 id={`${id}-h`}>{hub.title}</h2>
        <p>{hub.description}</p>
      </div>

      {hub.items.map((item, idx) => {
        const iid = itemId(hub.title, item.label);
        const total = item.media.length;
        const p = item.panel;
        const common = { className: 'showcase__media', role: 'tabpanel', id: `${iid}-panel`, 'aria-labelledby': `${iid}-tab`, hidden: idx !== 0, 'data-panel': idx } as const;
        let body;
        if (p?.kind === 'lockups') body = <Lockups panel={p} />;
        else if (p?.kind === 'palette') body = <Palette panel={p} />;
        else if (p?.kind === 'tints') body = <Tints panel={p} />;
        else if (p?.kind === 'type-specimen') body = <TypeSpecimen panel={p} />;
        else if (p?.kind === 'type-usage') body = <TypeUsage panel={p} />;
        else if (p?.kind === 'type-hierarchy') body = <TypeHierarchy panel={p} />;
        else if (p?.kind === 'icon-grid') body = <IconGrid panel={p} />;
        else if (p?.kind === 'annotated') body = <Annotated panel={p} />;
        else if (p?.kind === 'figure-grid') body = <FigureGrid panel={p} />;
        else if (p?.kind === 'principles') body = <Principles panel={p} />;
        else if (p?.kind === 'photo-donts') body = <PhotoDonts panel={p} />;
        else if (p) body = <LogoVersions panel={p} />;
        else if (total > 0) {
          body = (
            <>
              {item.media.map((m, slide) => {
                const intro = Array.isArray(item.intro) ? item.intro[slide] : item.intro;
                return (
                  <div key={m} className="sl-item" hidden={slide !== 0}>
                    {intro && (
                      <div className="showcase__intro">
                        {(intro.eyebrow || intro.title) && (
                          <h3>{intro.eyebrow && <span className="showcase__intro-eyebrow">{intro.eyebrow}</span>}{intro.title}</h3>
                        )}
                        {intro.paragraphs.map((t) => <p key={t}>{t}</p>)}
                        {intro.bullets && <ul>{intro.bullets.map((t) => <li key={t}>{t}</li>)}</ul>}
                      </div>
                    )}
                    {item.bars?.[slide] && <Proportions bar={item.bars[slide]} />}
                    <div className="showcase__stage">
                      <Picture eager={eager && idx === 0 && slide === 0} src={m} alt={alt[m] ?? c.imageAlt(hub.title, item.label, slide + 1, total)} />
                    </div>
                    {item.captions?.[slide] && <p className="showcase__caption">{(item.captionTag ?? 'Don’t') && <><span className="showcase__caption-tag">{item.captionTag ?? 'Don’t'}</span> </>}{item.captions[slide]}</p>}
                  </div>
                );
              })}
              {total > 1 && <Controls n={total} many={total > 6} />}
            </>
          );
        } else {
          body = (
            <div className="showcase__pending">
              <p className="showcase__pending-title">{c.pendingTitle}</p>
              <p>{item.pendingNote}</p>
              <SmartLink href={requestMailto(`Brand Centre: ${hub.title}, ${item.label}`)} className="btn btn--ghost btn--small">{c.pendingCta} <span aria-hidden="true">✉</span></SmartLink>
            </div>
          );
        }
        return <div key={iid} {...common} {...(!p && total > 0 ? { 'data-slider': '', 'data-swipe': '' } : {})}>{body}</div>;
      })}

      <div className="showcase__list" role="tablist" aria-orientation="vertical" aria-label={hub.title}>
        {hub.items.map((it, i) => (
          <div key={it.label} className={`showcase__row${i === 0 ? ' is-active' : ''}`} id={itemId(hub.title, it.label)} data-row={i}>
            <button type="button" role="tab" id={`${itemId(hub.title, it.label)}-tab`} aria-selected={i === 0} aria-controls={`${itemId(hub.title, it.label)}-panel`} tabIndex={i === 0 ? 0 : -1} data-tab={i}>
              {it.label}
            </button>
          </div>
        ))}
      </div>

      {hub.items.map((item, i) => (item.download || item.chooser || item.note) && (
        <div key={item.label} className="showcase__extra" aria-label={item.label} role="group" hidden={i !== 0} data-extra={i}>
          {item.chooser && <StaticChooser c={item.chooser} />}
          {item.download && <DownloadButton d={item.download} />}
          {item.note && <p className="showcase__note">{item.note}</p>}
        </div>
      ))}
      {hub.download && <div className="showcase__extra"><div className="showcase__hub-pdf"><DownloadButton d={hub.download} /></div></div>}
    </section>
  );
}

/** All four results are rendered; client.ts shows the one matching the checked radios. */
function StaticChooser({ c }: { c: LogoChooser }) {
  return (
    <div className="chooser" data-chooser>
      <p className="chooser__heading">{c.heading}</p>
      <ChooserOptions name="logo-bg" legend={c.backgroundLabel} options={c.backgrounds} value="light" />
      <ChooserOptions name="logo-use" legend={c.useLabel} options={c.uses} value="screen" />
      <div aria-live="polite">
        {(['light', 'dark'] as const).flatMap((bg) => (['screen', 'print'] as const).map((use) => (
          <ChooserResult key={`${bg}-${use}`} c={c} bg={bg} use={use} hidden={!(bg === 'light' && use === 'screen')} />
        )))}
      </div>
      <div className="chooser__pack"><DownloadButton d={c.pack} /></div>
    </div>
  );
}
