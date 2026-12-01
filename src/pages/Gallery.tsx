import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { gallery, type GalleryItem, type GalleryType } from '../content/gallery';
import { alt, galleryAlt } from '../content/alt';
import { useTitle, prefersReducedMotion } from '../lib/hooks';
import { media } from '../lib/media';
import { PageHero } from '../components/PageHero';
import { Picture } from '../components/Picture';
import { SmartLink } from '../components/SmartLink';
import { Text } from '../components/Text';
import { site } from '../content/site';
import PageStyle from '../components/PageStyle';
import pageCss from '../styles/pages/good-work-gallery.css?inline';

const altFor = (ref: string, item: GalleryItem) => galleryAlt[ref] ?? alt[ref] ?? item.title;

/** Responsive card archive of campaign work, filterable by type (?type=print etc.), with a full-screen viewer. */
export function Gallery() {
  const g = gallery;
  useTitle(g.metaTitle);
  const [params, setParams] = useSearchParams();
  const active = (params.get('type') as GalleryType | null) ?? null;
  const types = (Object.keys(g.types) as GalleryType[]).filter((t) => g.items.some((i) => i.type === t));
  const items = useMemo(() => (active ? g.items.filter((i) => i.type === active) : g.items), [active, g.items]);
  const [open, setOpen] = useState<GalleryItem | null>(null);

  return (
    <div className="gallery-page">
      <PageStyle css={[pageCss]} />
      <PageHero hero={g.hero} />
      <div className="gallery">
        <p className="gallery__disclaimer" role="note">{g.disclaimer} <SmartLink href={g.requestFiles.href}>{g.requestFiles.label}</SmartLink></p>

        <div className="gallery__filters" role="group" aria-label={g.filterLabel}>
          <button type="button" className={`chip${!active ? ' is-active' : ''}`} aria-pressed={!active} onClick={() => setParams({}, { replace: true })}>{g.all}</button>
          {types.map((t) => (
            <button key={t} type="button" className={`chip${active === t ? ' is-active' : ''}`} aria-pressed={active === t} onClick={() => setParams({ type: t }, { replace: true })}>{g.types[t]}</button>
          ))}
        </div>
        <p className="gallery__count" aria-live="polite">{g.count(items.length)}</p>

        <ul className="gallery__grid">
          {items.map((item) => (
            <li key={item.title} className={`gcard gcard--${item.type}`}>
              <GalleryCard item={item} onOpen={() => setOpen(item)} />
            </li>
          ))}
        </ul>
      </div>
      <footer className="support-section">
        <div className="support-content">
          <h2>Need campaign files?</h2>
          <p>Reach out to the Brand team for final artwork, films and usage rights.</p>
          <div>
            <a className="contact-btn" href={g.requestFiles.href}>
              {g.requestFiles.label} <span className="arrow">→</span>
            </a>
          </div>
        </div>
      </footer>
      {open && <Viewer item={open} onClose={() => setOpen(null)} />}
    </div>
  );
}

function GalleryCard({ item, onOpen }: { item: GalleryItem; onOpen: () => void }) {
  const g = gallery;
  const isVideo = (item.media ?? []).some((m) => media(m).kind === 'video');
  const body = (
    <>
      <div className="gcard__thumb">
        {item.thumb ? <Picture src={item.thumb} alt={altFor(item.thumb, item)} /> : <span className="gcard__placeholder" aria-hidden="true">{item.pending ? '…' : '▶'}</span>}
        {(isVideo || item.link) && !item.pending && <span className="gcard__play" aria-hidden="true">▶</span>}
      </div>
      <div className="gcard__body">
        <p className="gcard__tag">{g.types[item.type]}{item.meta && <span> · {item.meta}</span>}</p>
        <h2 className="gcard__title">{item.title}</h2>
        <p className="gcard__desc">{item.description}</p>
        {item.pending && <p className="gcard__pending"><strong>{g.comingSoon}.</strong> <Text>{item.pending}</Text></p>}
      </div>
    </>
  );
  if (item.pending) return <div className="gcard__inner gcard__inner--static">{body}</div>;
  if (item.link) return <SmartLink href={item.link.href} external={item.link.external} className="gcard__inner">{body}<span className="visually-hidden"> ({g.open}, opens in a new tab)</span></SmartLink>;
  return <button type="button" className="gcard__inner" onClick={onOpen} aria-haspopup="dialog">{body}<span className="visually-hidden"> ({isVideo ? g.play : g.view})</span></button>;
}

function Viewer({ item, onClose }: { item: GalleryItem; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const list = item.media ?? (item.thumb ? [item.thumb] : []);
  const [i, setI] = useState(0);
  useEffect(() => {
    const d = ref.current;
    d?.showModal();
    const prev = document.activeElement as HTMLElement | null;
    return () => prev?.focus();
  }, []);
  const m = media(list[i]);
  const c = site.common;
  return (
    <dialog ref={ref} className="viewer" aria-labelledby="viewer-title" onClose={onClose} onClick={(e) => { if (e.target === ref.current) onClose(); }}>
      <div className="viewer__inner">
        <div className="viewer__head">
          <h2 id="viewer-title">{item.title}</h2>
          <button type="button" className="icon-btn" aria-label={gallery.close} onClick={onClose}>✕</button>
        </div>
        <div className="viewer__stage">
          {m.kind === 'video'
            ? <video key={m.src} src={m.src} controls controlsList="nodownload noplaybackrate" disablePictureInPicture disableRemotePlayback playsInline autoPlay={!prefersReducedMotion()} poster={item.thumb ? media(item.thumb).src : undefined} />
            : <img key={m.src} src={m.src} alt={altFor(list[i], item)} />}
        </div>
        {list.length > 1 && (
          <div className="showcase__controls">
            <button type="button" className="icon-btn" aria-label={c.previous} onClick={() => setI((n) => (n === 0 ? list.length - 1 : n - 1))}>‹</button>
            <div className="dots">{list.map((x, n) => <button key={x} type="button" className={`dot${n === i ? ' is-active' : ''}`} aria-label={c.slide(n + 1, list.length)} aria-current={n === i} onClick={() => setI(n)} />)}</div>
            <button type="button" className="icon-btn" aria-label={c.next} onClick={() => setI((n) => (n === list.length - 1 ? 0 : n + 1))}>›</button>
          </div>
        )}
        <p className="viewer__desc">{item.description}</p>
        <p className="viewer__disclaimer">{gallery.disclaimer}</p>
      </div>
    </dialog>
  );
}
