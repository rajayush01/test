import { Fragment, useEffect, useRef, useState } from 'react';
import type { LockupsPanel, ShowcaseItem } from '../../content/types';
import { site } from '../../content/site';
import { media } from '../../lib/media';
import { prefersReducedMotion } from '../../lib/hooks';
import { Picture } from '../Picture';
import { alt } from './alt';
import { Palette, Proportions, Tints } from './ColourPanels';
import { TypeHierarchy, TypeSpecimen, TypeUsage } from './TypePanels';
import { Annotated, FigureGrid, IconGrid } from './IconPanels';
import { PhotoDonts, Principles } from './PhotoPanels';
import { LogoVersions } from './LogoPanels';
import './mobile-showcase.css';

/**
 * Promise line lock-ups slider. Sizes are "softened" proportions: width = sqrt(relative width), so the multi-tier
 * lock-ups grow for legibility but keep their order of size, and every slide has the same frame height.
 */
function Lockups({ panel }: { panel: LockupsPanel }) {
  const files = panel.lockups.map((l) => media(l.image));
  const widest = Math.max(...files.map((f) => f.w ?? 1));
  const rel = files.map((f) => (f.w ?? widest) / widest);
  const altOf = (name: string) => `${name} promise line lock-up: Good Energies That Work`;
  return (
    <div className="msm-lockups msm-lockups--slider">
      <p className="msm-lockups__intro">{panel.intro}</p>
      <LockupSlider panel={panel} files={files} widths={rel.map((r) => Math.sqrt(r))} altOf={altOf} />
    </div>
  );
}

function LockupSlider({ panel, files, widths, altOf }: { panel: LockupsPanel; files: ReturnType<typeof media>[]; widths: number[]; altOf: (n: string) => string }) {
  const c = site.common;
  const [i, setI] = useState(0);
  const startX = useRef<number | null>(null);
  const n = panel.lockups.length;
  const go = (k: number) => setI(((k % n) + n) % n);
  const l = panel.lockups[i];
  // Frame height fits the tallest slide, so all slides are the same height (no jumping).
  const tallest = Math.max(...files.map((f, k) => ((f.h ?? 1) / (f.w ?? 1)) * widths[k]));
  return (
    <div aria-roledescription="carousel" aria-label="Promise line lock-ups">
      <div
        className="msm-lockups__slide"
        role="group"
        aria-roledescription="slide"
        aria-label={`${l.name}, ${i + 1} of ${n}`}
        onPointerDown={(e) => { startX.current = e.clientX; }}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          startX.current = null;
          if (Math.abs(dx) > 40) go(dx < 0 ? i + 1 : i - 1);
        }}
      >
        <span className="msm-lockups__name">{l.name}</span>
        <div className="msm-lockups__frame" style={{ aspectRatio: `1 / ${tallest.toFixed(3)}` }}>
          <img key={files[i].src} src={files[i].src} width={files[i].w} height={files[i].h} alt={altOf(l.name)} draggable={false} style={{ width: `${widths[i] * 100}%` }} />
        </div>
      </div>
      <div className="msm-showcase__controls">
        <button type="button" className="msm-icon-btn" aria-label={c.previous} onClick={() => go(i - 1)}>‹</button>
        <div className="msm-dots">
          {panel.lockups.map((x, k) => (
            <button key={x.name} type="button" className={`msm-dot${k === i ? ' msm-is-active' : ''}`} aria-label={`Show ${x.name}`} aria-current={k === i} onClick={() => go(k)} />
          ))}
        </div>
        <button type="button" className="msm-icon-btn" aria-label={c.next} onClick={() => go(i + 1)}>›</button>
      </div>
    </div>
  );
}

interface Props {
  /** Hub title and tab label exactly as the (unchanged) right-hand side shows them. Used for alt text and announcements. */
  hubTitle: string;
  tabLabel: string;
  /** Mobile content for the active tab (see findMobileItem). */
  item: ShowcaseItem;
  /** Load the first image straight away instead of lazily. */
  eager?: boolean;
  /**
   * The images the existing slider shows for this tab (plain URLs). Some of the designed images are new files that may
   * not be in public/media yet; if one fails to load, these are shown instead so the tab is never blank.
   */
  fallback?: string[];
  /** Fill the hub's left grid cell and scroll inside it (desktop). Without it the block grows with its content (phones). */
  fill?: boolean;
}

const isVideo = (url: string) => url.toLowerCase().endsWith('.mp4');

/**
 * The left (media) side of a hub: live-text panels, intro copy, captions and image slides for the active tab.
 * Replaces the image slider (.showcase-canvas); the right-hand title and tab list are untouched.
 */
export default function MobileShowcaseMedia({ hubTitle, tabLabel, item, eager = false, fallback = [], fill = false }: Props) {
  const c = site.common;
  const itemKey = `${hubTitle}/${tabLabel}`;
  const rootRef = useRef<HTMLDivElement>(null);

  // Tabs whose designed images could not be loaded switch to the images the existing slider shows.
  const [failed, setFailed] = useState<string[]>([]);
  const useFallback = !item.panel && fallback.length > 0 && failed.includes(itemKey);
  const onFail = () => setFailed((f) => (f.includes(itemKey) ? f : [...f, itemKey]));
  const slides = useFallback ? fallback : item.media;
  const total = slides.length;

  // Slide position belongs to one tab; a different tab starts again at slide 1.
  const [pos, setPos] = useState({ key: itemKey, slide: 0 });
  const slide = pos.key === itemKey ? Math.min(pos.slide, Math.max(total - 1, 0)) : 0;
  const go = (next: number) => setPos({ key: itemKey, slide: ((next % total) + total) % total });

  // A media key that is not in the manifest has no file at all: treat it like a failed load.
  const ref = slides[slide];
  useEffect(() => {
    if (!useFallback && !item.panel && ref && !isVideo(ref) && !media(ref).src) onFail();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itemKey, ref, useFallback]);

  // The tab list sits below this block on a phone: after a tab change, bring the new content into view.
  const lastKey = useRef(itemKey);
  useEffect(() => {
    if (lastKey.current === itemKey) return;
    lastKey.current = itemKey;
    if (fill) return;
    const box = rootRef.current?.getBoundingClientRect();
    if (box && (box.top < 0 || box.bottom > window.innerHeight)) {
      rootRef.current?.scrollIntoView({ block: 'nearest', behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
  }, [itemKey, fill]);

  // Fallback images carry no per-image copy, so only a single intro (not one per slide) is kept.
  const intro = Array.isArray(item.intro) ? (useFallback ? undefined : item.intro[slide]) : item.intro;
  const bar = useFallback ? undefined : item.bars?.[slide];
  const caption = useFallback ? undefined : item.captions?.[slide];
  const p = item.panel;

  const stageAlt = (!useFallback && alt[ref]) || c.imageAlt(hubTitle, tabLabel, slide + 1, total);
  let stage: JSX.Element | null = null;
  if (ref) {
    if (useFallback) {
      stage = isVideo(ref)
        ? <video key={ref} src={ref} muted loop autoPlay={!prefersReducedMotion()} playsInline controls aria-label={stageAlt} />
        : <img key={ref} src={ref} alt={stageAlt} draggable={false} />;
    } else if (isVideo(ref)) {
      stage = <Picture key={ref} eager={eager} src={ref} alt={stageAlt} />;
    } else {
      const m = media(ref);
      stage = <img key={ref} src={m.src} width={m.w} height={m.h} alt={stageAlt} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={onFail} />;
    }
  }

  let body: JSX.Element | null = null;
  if (p?.kind === 'lockups') body = <Lockups panel={p} />;
  else if (p?.kind === 'logo-versions') body = <LogoVersions panel={p} />;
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
  else if (!p && total > 0) {
    body = (
      <>
        {intro && (
          <div className="msm-showcase__intro" aria-live="polite">
            {(intro.eyebrow || intro.title) && (
              <h3>
                {intro.eyebrow && <span className="msm-showcase__intro-eyebrow">{intro.eyebrow}</span>}
                {intro.title}
              </h3>
            )}
            {intro.paragraphs.map((t) => <p key={t}>{t}</p>)}
            {intro.bullets && <ul>{intro.bullets.map((t) => <li key={t}>{t}</li>)}</ul>}
          </div>
        )}
        {bar && <Proportions bar={bar} />}
        <div className="msm-showcase__stage">{stage}</div>
        {caption && (
          <p className="msm-showcase__caption" aria-live="polite">
            {(item.captionTag ?? 'Don’t') && <><span className="msm-showcase__caption-tag">{item.captionTag ?? 'Don’t'}</span> </>}
            {caption}
          </p>
        )}
        {total > 1 && (
          <div className="msm-showcase__controls">
            <button type="button" className="msm-icon-btn" aria-label={c.previous} onClick={() => go(slide - 1)}>‹</button>
            {total > 6 && <span className="msm-showcase__count" aria-hidden="true">{slide + 1} / {total}</span>}
            <div className={`msm-dots${total > 6 ? ' msm-dots--many' : ''}`}>
              {slides.map((m, n) => (
                <button key={m} type="button" className={`msm-dot${n === slide ? ' msm-is-active' : ''}`} aria-label={c.slide(n + 1, total)} aria-current={n === slide} onClick={() => go(n)} />
              ))}
            </div>
            <button type="button" className="msm-icon-btn" aria-label={c.next} onClick={() => go(slide + 1)}>›</button>
          </div>
        )}
      </>
    );
  }

  return (
    <div className={`msm${fill ? ' msm--fill' : ''}`} ref={rootRef} role="group" aria-label={`${hubTitle}: ${tabLabel}`}>
      {/* keyed by tab so panel state (selected swatch, slide) never carries over to the next tab */}
      <Fragment key={itemKey}>{body}</Fragment>
    </div>
  );
}
