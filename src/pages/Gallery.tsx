import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { gallery, type GalleryItem, type GalleryType, type LibraryPhoto, type PhotoCategory } from '../content/gallery';
import { alt, galleryAlt } from '../content/alt';
import { useTitle, prefersReducedMotion } from '../lib/hooks';
import { media } from '../lib/media';
import { PageHero } from '../components/PageHero';
import { Picture } from '../components/Picture';
import { SmartLink } from '../components/SmartLink';
import { site } from '../content/site';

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
  const [note, setNote] = useState<string | undefined>(undefined);

  return (
    <>
      <PageHero hero={g.hero} />
      <div className="gallery">
        <p className="gallery__disclaimer" role="note">{g.disclaimer} <SmartLink href={g.requestFiles.href}>{g.requestFiles.label}</SmartLink></p>

        <div className="gallery__filters" role="group" aria-label={g.filterLabel}>
          <button type="button" className={`chip${!active ? ' is-active' : ''}`} aria-pressed={!active} onClick={() => { const n = new URLSearchParams(params); n.delete('type'); setParams(n, { replace: true, preventScrollReset: true }); }}>{g.all}</button>
          {types.map((t) => (
            <button key={t} type="button" className={`chip${active === t ? ' is-active' : ''}`} aria-pressed={active === t} onClick={() => { const n = new URLSearchParams(params); n.set('type', t); setParams(n, { replace: true, preventScrollReset: true }); }}>{g.types[t]}</button>
          ))}
        </div>
        <p className="gallery__count" aria-live="polite">{g.count(items.length)}</p>

        <ul className="gallery__grid">
          {items.map((item) => (
            <li key={item.title} className={`gcard gcard--${item.type}`}>
              <GalleryCard item={item} onOpen={() => { setOpen(item); setNote(undefined); }} />
            </li>
          ))}
        </ul>
      </div>
      <PhotoLibrary onOpen={(item, note) => { setOpen(item); setNote(note); }} />
      {open && <Viewer item={open} note={note} onClose={() => setOpen(null)} />}
    </>
  );
}

/** Photo library: photos by category (?photos=people), each with its usage rights; download only once rights are set. */
function PhotoLibrary({ onOpen }: { onOpen: (item: GalleryItem, note: string) => void }) {
  const p = gallery.photos;
  const [params, setParams] = useSearchParams();
  const active = (params.get('photos') as PhotoCategory | null) ?? null;
  const cats = (Object.keys(p.categories) as PhotoCategory[]).filter((c) => p.items.some((i) => i.category === c));
  const items = active ? p.items.filter((i) => i.category === active) : p.items;
  const pick = (c: PhotoCategory | null) => {
    const next = new URLSearchParams(params);
    if (c) next.set('photos', c); else next.delete('photos');
    setParams(next, { replace: true, preventScrollReset: true });
  };
  return (
    <section className="gallery gallery--photos" id={p.id} aria-labelledby={`${p.id}-h`}>
      <h2 id={`${p.id}-h`} className="gallery__heading">{p.heading}</h2>
      <p className="gallery__intro">{p.intro} <SmartLink href={p.guidelines.href}>{p.guidelines.label}</SmartLink></p>
      <div className="gallery__filters" role="group" aria-label={p.filterLabel}>
        <button type="button" className={`chip${!active ? ' is-active' : ''}`} aria-pressed={!active} onClick={() => pick(null)}>{p.all}</button>
        {cats.map((c) => (
          <button key={c} type="button" className={`chip${active === c ? ' is-active' : ''}`} aria-pressed={active === c} onClick={() => pick(c)}>{p.categories[c]}</button>
        ))}
      </div>
      <p className="gallery__count" aria-live="polite">{p.count(items.length)}</p>
      <ul className="gallery__grid">
        {items.map((ph) => <li key={ph.title} className="gcard gcard--photo"><PhotoCard ph={ph} onOpen={onOpen} /></li>)}
      </ul>
    </section>
  );
}

const photoAsItem = (ph: LibraryPhoto): GalleryItem => ({ title: ph.title, type: 'spaces', thumb: ph.image, description: ph.description });
const rightsText = (ph: LibraryPhoto) => `${gallery.photos.rightsLabel} ${ph.rights ?? gallery.photos.rightsPending}`;

function PhotoCard({ ph, onOpen }: { ph: LibraryPhoto; onOpen: (item: GalleryItem, note: string) => void }) {
  const p = gallery.photos;
  const item = photoAsItem(ph);
  return (
    <div className="gcard__inner gcard__inner--photo">
      <button type="button" className="gcard__thumb gcard__thumb-btn" onClick={() => onOpen(item, rightsText(ph))} aria-haspopup="dialog">
        <Picture src={ph.image} alt={altFor(ph.image, item)} />
        <span className="visually-hidden"> ({gallery.view} {ph.title})</span>
      </button>
      <div className="gcard__body">
        <p className="gcard__tag">{p.categories[ph.category]}</p>
        <h3 className="gcard__title">{ph.title}</h3>
        <p className="gcard__desc">{ph.description}</p>
        <p className="gcard__rights"><strong>{p.rightsLabel}</strong> {ph.rights ?? p.rightsPending}</p>
        <p className="gcard__actions">
          {ph.rights
            ? <a className="btn btn--primary btn--small" href={media(ph.image).src} download>{p.download} <span aria-hidden="true">↓</span></a>
            : <SmartLink className="btn btn--ghost btn--small" href={p.request.href(ph.title)}>{p.request.label} <span aria-hidden="true">✉</span></SmartLink>}
        </p>
      </div>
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
        {item.pending && <p className="gcard__pending"><strong>{g.comingSoon}</strong></p>}
      </div>
    </>
  );
  if (item.pending) return <div className="gcard__inner gcard__inner--static">{body}</div>;
  if (item.link) return <SmartLink href={item.link.href} external={item.link.external} className="gcard__inner">{body}<span className="visually-hidden"> ({g.open}, opens in a new tab)</span></SmartLink>;
  return <button type="button" className="gcard__inner" onClick={onOpen} aria-haspopup="dialog">{body}<span className="visually-hidden"> ({isVideo ? g.play : g.view})</span></button>;
}

function Viewer({ item, note, onClose }: { item: GalleryItem; note?: string; onClose: () => void }) {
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
        <p className="viewer__disclaimer">{note ?? gallery.disclaimer}</p>
      </div>
    </dialog>
  );
}
