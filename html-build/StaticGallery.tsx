import { gallery, type GalleryItem, type GalleryType, type LibraryPhoto, type PhotoCategory } from '../src/content/gallery';
import { alt, galleryAlt } from '../src/content/alt';
import { media } from '../src/lib/media';
import { PageHero } from '../src/components/PageHero';
import { Picture } from '../src/components/Picture';
import { SmartLink } from '../src/components/SmartLink';
import { Controls } from './StaticShowcase';

const altFor = (ref: string, item: GalleryItem) => galleryAlt[ref] ?? alt[ref] ?? item.title;
const g = gallery;

export function StaticGallery() {
  const types = (Object.keys(g.types) as GalleryType[]).filter((t) => g.items.some((i) => i.type === t));
  const counts: Record<string, string> = { all: g.count(g.items.length) };
  for (const t of types) counts[t] = g.count(g.items.filter((i) => i.type === t).length);
  return (
    <>
      <PageHero hero={g.hero} />
      <div className="gallery">
        <p className="gallery__disclaimer" role="note">{g.disclaimer} <SmartLink href={g.requestFiles.href}>{g.requestFiles.label}</SmartLink></p>
        <div className="gallery__filters" role="group" aria-label={g.filterLabel}>
          <button type="button" className="chip is-active" aria-pressed="true" data-filter="all">{g.all}</button>
          {types.map((t) => <button key={t} type="button" className="chip" aria-pressed="false" data-filter={t}>{g.types[t]}</button>)}
        </div>
        <p className="gallery__count" aria-live="polite" data-counts={JSON.stringify(counts)}>{counts.all}</p>
        <ul className="gallery__grid">
          {g.items.map((item, n) => (
            <li key={item.title} className={`gcard gcard--${item.type}`} data-type={item.type}><Card item={item} n={n} /></li>
          ))}
        </ul>
      </div>
      <StaticPhotos />
      {(g.items as GalleryItem[]).map((item, n) => !item.pending && !item.link && <Viewer key={item.title} item={item} n={n} />)}
      {g.photos.items.map((ph, n) => <Viewer key={ph.title} item={asItem(ph)} n={`photo-${n}`} note={rights(ph)} />)}
    </>
  );
}

function Card({ item, n }: { item: GalleryItem; n: number }) {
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
  return <button type="button" className="gcard__inner" data-open={`viewer-${n}`} aria-haspopup="dialog">{body}<span className="visually-hidden"> ({isVideo ? g.play : g.view})</span></button>;
}

function Viewer({ item, n, note }: { item: GalleryItem; n: number | string; note?: string }) {
  const list = item.media ?? (item.thumb ? [item.thumb] : []);
  return (
    <dialog className="viewer" id={`viewer-${n}`} aria-labelledby={`viewer-${n}-t`}>
      <div className="viewer__inner" data-slider>
        <div className="viewer__head">
          <h2 id={`viewer-${n}-t`}>{item.title}</h2>
          <button type="button" className="icon-btn" aria-label={g.close} data-close>✕</button>
        </div>
        <div className="viewer__stage">
          {list.map((ref, i) => {
            const m = media(ref);
            return (
              <div key={ref} className="sl-item" hidden={i !== 0}>
                {m.kind === 'video'
                  ? <video src={m.src} controls playsInline preload="none" poster={item.thumb ? media(item.thumb).src : undefined} />
                  : <img src={m.src} alt={altFor(ref, item)} loading="lazy" />}
              </div>
            );
          })}
        </div>
        {list.length > 1 && <Controls n={list.length} />}
        <p className="viewer__desc">{item.description}</p>
        <p className="viewer__disclaimer">{note ?? g.disclaimer}</p>
      </div>
    </dialog>
  );
}

const asItem = (ph: LibraryPhoto): GalleryItem => ({ title: ph.title, type: 'spaces', thumb: ph.image, description: ph.description });
const rights = (ph: LibraryPhoto) => `${g.photos.rightsLabel} ${ph.rights ?? g.photos.rightsPending}`;

function StaticPhotos() {
  const p = g.photos;
  const cats = (Object.keys(p.categories) as PhotoCategory[]).filter((c) => p.items.some((i) => i.category === c));
  const counts: Record<string, string> = { all: p.count(p.items.length) };
  for (const c of cats) counts[c] = p.count(p.items.filter((i) => i.category === c).length);
  return (
    <section className="gallery gallery--photos" id={p.id} aria-labelledby={`${p.id}-h`}>
      <h2 id={`${p.id}-h`} className="gallery__heading">{p.heading}</h2>
      <p className="gallery__intro">{p.intro} <SmartLink href={p.guidelines.href}>{p.guidelines.label}</SmartLink></p>
      <div className="gallery__filters" role="group" aria-label={p.filterLabel}>
        <button type="button" className="chip is-active" aria-pressed="true" data-photo-filter="all">{p.all}</button>
        {cats.map((c) => <button key={c} type="button" className="chip" aria-pressed="false" data-photo-filter={c}>{p.categories[c]}</button>)}
      </div>
      <p className="gallery__count" aria-live="polite" data-photo-counts={JSON.stringify(counts)}>{counts.all}</p>
      <ul className="gallery__grid">
        {p.items.map((ph, n) => (
          <li key={ph.title} className="gcard gcard--photo" data-category={ph.category}>
            <div className="gcard__inner gcard__inner--photo">
              <button type="button" className="gcard__thumb gcard__thumb-btn" data-open={`viewer-photo-${n}`} aria-haspopup="dialog">
                <Picture src={ph.image} alt={altFor(ph.image, asItem(ph))} />
                <span className="visually-hidden"> ({g.view} {ph.title})</span>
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
          </li>
        ))}
      </ul>
    </section>
  );
}
