import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { useLocation } from 'react-router-dom';
import type { ShowcaseHub } from '../content/types';
import { site } from '../content/site';
import { hubId, itemId } from '../lib/search';
import { Picture } from './Picture';
import { DownloadButton } from './DownloadButton';
import { LogoChooser } from './LogoChooser';
import { SmartLink } from './SmartLink';
import { requestMailto } from '../content/site';
import { alt } from '../content/alt';
import type { LogoVersionsPanel, LockupsPanel } from '../content/types';
import { media } from '../lib/media';
import { Palette, Proportions, Tints } from './ColourPanels';
import { TypeHierarchy, TypeSpecimen, TypeUsage } from './TypePanels';
import { Annotated, FigureGrid, IconGrid } from './IconPanels';
import { PhotoDonts, Principles } from './PhotoPanels';

/**
 * Promise line lock-ups: a slider at every screen size (changed from a desktop list, 3 Dec 2026).
 * Sizes are "softened" proportions: width = sqrt(relative width), so the multi-tier lock-ups grow
 * for legibility but keep their order of size, and every slide has the same frame height.
 */
function Lockups({ panel }: { panel: LockupsPanel }) {
  const files = panel.lockups.map((l) => media(l.image));
  const widest = Math.max(...files.map((f) => f.w ?? 1));
  const rel = files.map((f) => (f.w ?? widest) / widest);
  const altOf = (name: string) => `${name} promise line lock-up: Good Energies That Work`;
  return (
    <div className="lockups lockups--slider">
      <p className="lockups__intro">{panel.intro}</p>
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
        className="lockups__slide"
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
        <span className="lockups__name">{l.name}</span>
        <div className="lockups__frame" style={{ aspectRatio: `1 / ${tallest.toFixed(3)}` }}>
          <img key={files[i].src} src={files[i].src} width={files[i].w} height={files[i].h} alt={altOf(l.name)} draggable={false} style={{ width: `${widths[i] * 100}%` }} />
        </div>
      </div>
      <div className="showcase__controls">
        <button type="button" className="icon-btn" aria-label={c.previous} onClick={() => go(i - 1)}>‹</button>
        <div className="dots">
          {panel.lockups.map((x, k) => (
            <button key={x.name} type="button" className={`dot${k === i ? ' is-active' : ''}`} aria-label={`Show ${x.name}`} aria-current={k === i} onClick={() => go(k)} />
          ))}
        </div>
        <button type="button" className="icon-btn" aria-label={c.next} onClick={() => go(i + 1)}>›</button>
      </div>
    </div>
  );
}

function LogoVersions({ panel }: { panel: LogoVersionsPanel }) {
  return (
    <div className="logo-versions">
      <p className="logo-versions__intro">{panel.intro}</p>
      <div className="logo-versions__grid">
        {panel.versions.map((v) => (
          <figure key={v.name} className={`logo-versions__card logo-versions__card--${v.background}`}>
            <div className="logo-versions__art">
              <img src={v.logo} alt={`Suzlon logo, ${v.name.toLowerCase()}`} width={191} height={26} />
            </div>
            <figcaption>
              <strong>{v.name}</strong>
              <span>{v.usage}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

/**
 * One guideline block: media on the left (desktop) and a vertical tab list on the right.
 * Each tab has a deep-linkable id (#hub--item) used by search and the homepage shortcuts.
 */
export function Showcase({ hub, eager = false }: { hub: ShowcaseHub; eager?: boolean }) {
  const c = site.common;
  const id = hubId(hub.title);
  const { hash } = useLocation();
  const [active, setActive] = useState(0);
  const [slide, setSlide] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const mediaRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const target = decodeURIComponent(hash.slice(1));
    if (!target) return;
    const idx = hub.items.findIndex((it) => itemId(hub.title, it.label) === target);
    if (idx >= 0) { setActive(idx); setSlide(0); }
    if (idx >= 0 || target === id) {
      requestAnimationFrame(() => sectionRef.current?.scrollIntoView({ block: 'start' }));
    }
  }, [hash, hub, id]);

  const item = hub.items[active];
  const total = item.media.length;
  const intro = Array.isArray(item.intro) ? item.intro[slide] : item.intro;
  const tabId = (i: number) => `${itemId(hub.title, hub.items[i].label)}-tab`;

  const select = (i: number, focus = false) => {
    setActive(i);
    setSlide(0);
    window.history.replaceState(null, '', `#${itemId(hub.title, hub.items[i].label)}`);
    if (focus) tabs.current[i]?.focus();
    // On narrow screens the media sits above the list: bring it into view so the change is visible.
    const box = mediaRef.current?.getBoundingClientRect();
    if (box && window.innerWidth < 1024 && (box.top < 0 || box.bottom > window.innerHeight)) {
      mediaRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  };

  const onKey = (e: KeyboardEvent, i: number) => {
    const last = hub.items.length - 1;
    const next = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? (i === last ? 0 : i + 1)
      : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? (i === 0 ? last : i - 1)
      : e.key === 'Home' ? 0 : e.key === 'End' ? last : -1;
    if (next >= 0) { e.preventDefault(); select(next, true); }
  };

  return (
    <section className="showcase" id={id} ref={sectionRef} aria-labelledby={`${id}-h`}>
      <div className="showcase__head">
        <h2 id={`${id}-h`}>{hub.title}</h2>
        <p>{hub.description}</p>
      </div>

      <div className="showcase__media" ref={mediaRef} role="tabpanel" id={`${id}-panel`} aria-labelledby={tabId(active)}>
        {item.panel?.kind === 'lockups' ? (
          <Lockups panel={item.panel} />
        ) : item.panel?.kind === 'palette' ? (
          <Palette panel={item.panel} />
        ) : item.panel?.kind === 'tints' ? (
          <Tints panel={item.panel} />
        ) : item.panel?.kind === 'type-specimen' ? (
          <TypeSpecimen panel={item.panel} />
        ) : item.panel?.kind === 'type-usage' ? (
          <TypeUsage panel={item.panel} />
        ) : item.panel?.kind === 'type-hierarchy' ? (
          <TypeHierarchy panel={item.panel} />
        ) : item.panel?.kind === 'icon-grid' ? (
          <IconGrid panel={item.panel} />
        ) : item.panel?.kind === 'annotated' ? (
          <Annotated panel={item.panel} />
        ) : item.panel?.kind === 'figure-grid' ? (
          <FigureGrid panel={item.panel} />
        ) : item.panel?.kind === 'principles' ? (
          <Principles panel={item.panel} />
        ) : item.panel?.kind === 'photo-donts' ? (
          <PhotoDonts panel={item.panel} />
        ) : item.panel ? (
          <LogoVersions panel={item.panel} />
        ) : total > 0 ? (
          <>
            {intro && (
              <div className="showcase__intro" aria-live="polite">
                {(intro.eyebrow || intro.title) && (
                  <h3>
                    {intro.eyebrow && <span className="showcase__intro-eyebrow">{intro.eyebrow}</span>}
                    {intro.title}
                  </h3>
                )}
                {intro.paragraphs.map((t) => <p key={t}>{t}</p>)}
                {intro.bullets && <ul>{intro.bullets.map((t) => <li key={t}>{t}</li>)}</ul>}
              </div>
            )}
            {item.bars?.[slide] && <Proportions bar={item.bars[slide]} />}
            <div className="showcase__stage">
              <Picture key={item.media[slide]} eager={eager} src={item.media[slide]} alt={alt[item.media[slide]] ?? c.imageAlt(hub.title, item.label, slide + 1, total)} />
            </div>
            {item.captions?.[slide] && (
              <p className="showcase__caption" aria-live="polite">{(item.captionTag ?? 'Don’t') && <><span className="showcase__caption-tag">{item.captionTag ?? 'Don’t'}</span> </>}{item.captions[slide]}</p>
            )}
            {total > 1 && (
              <div className="showcase__controls">
                <button type="button" className="icon-btn" aria-label={c.previous} onClick={() => setSlide((s) => (s === 0 ? total - 1 : s - 1))}>‹</button>
                {total > 6 && <span className="showcase__count" aria-hidden="true">{slide + 1} / {total}</span>}
                <div className={`dots${total > 6 ? ' dots--many' : ''}`}>
                  {item.media.map((m, n) => (
                    <button key={m} type="button" className={`dot${n === slide ? ' is-active' : ''}`} aria-label={c.slide(n + 1, total)} aria-current={n === slide} onClick={() => setSlide(n)} />
                  ))}
                </div>
                <button type="button" className="icon-btn" aria-label={c.next} onClick={() => setSlide((s) => (s === total - 1 ? 0 : s + 1))}>›</button>
              </div>
            )}
          </>
        ) : (
          <div className="showcase__pending">
            <p className="showcase__pending-title">{c.pendingTitle}</p>
            <p>{item.pendingNote}</p>
            <SmartLink href={requestMailto(`Brand Centre: ${hub.title}, ${item.label}`)} className="btn btn--ghost btn--small">{c.pendingCta} <span aria-hidden="true">✉</span></SmartLink>
          </div>
        )}
      </div>

      <div className="showcase__list" role="tablist" aria-orientation="vertical" aria-label={hub.title}>
        {hub.items.map((it, i) => {
          const selected = i === active;
          return (
            <div key={it.label} className={`showcase__row${selected ? ' is-active' : ''}`} id={itemId(hub.title, it.label)}>
              <button
                ref={(el) => { tabs.current[i] = el; }}
                type="button"
                role="tab"
                id={tabId(i)}
                aria-selected={selected}
                aria-controls={`${id}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => select(i)}
                onKeyDown={(e) => onKey(e, i)}
              >
                {it.label}
              </button>
            </div>
          );
        })}
      </div>

      {(item.download || item.chooser || item.note || hub.download) && (
        <div className="showcase__extra" aria-label={item.label} role="group">
          {item.chooser && <LogoChooser c={item.chooser} />}
          {item.download && <DownloadButton d={item.download} />}
          {item.note && <p className="showcase__note">{item.note}</p>}
          {hub.download && <div className="showcase__hub-pdf"><DownloadButton d={hub.download} /></div>}
        </div>
      )}
    </section>
  );
}
