import { site } from '../content/site';
import { identity } from '../content/identity';
import { expression } from '../content/expression';
import { touchpoints } from '../content/touchpoints';
import { voice } from '../content/voice';
import { people } from '../content/people';
import { gallery } from '../content/gallery';
import type { ShowcasePage } from '../content/types';
import { slug } from './media';

const navKeywords = (path: string) => site.nav.find((n) => n.to === path)?.keywords ?? '';

export interface SearchEntry { title: string; context: string; to: string; text: string }

export const hubId = (hub: string) => slug(hub);
export const itemId = (hub: string, label: string) => `${slug(hub)}--${slug(label)}`;

/** Words people use that don't appear in the content. Each key also searches its values. */
const SYNONYMS: Record<string, string[]> = {
  ppt: ['powerpoint', 'presentation'], pptx: ['powerpoint'], deck: ['presentation'], slides: ['presentation'],
  color: ['colour'], colors: ['colour'], palette: ['colour'], hex: ['colour'], cmyk: ['colour'], pantone: ['colour'],
  font: ['typeface'], fonts: ['typeface'], type: ['typeface'], doc: ['word'], docx: ['word'], letterhead: ['word'],
  photo: ['photography'], photos: ['photography'], pictures: ['photography'], images: ['photography'],
  video: ['motion', 'film'], animation: ['motion'], tagline: ['promise'], signature: ['email signature'],
  png: ['logo'], svg: ['logo'], vector: ['logo'], approval: ['contact'], contact: ['corporate communications'],
};

function pageEntries(page: ShowcasePage): SearchEntry[] {
  const nav = site.nav.find((n) => n.to === page.path);
  const out: SearchEntry[] = [{ title: page.hero.title, context: 'Section', to: page.path, text: `${page.hero.subtitle} ${nav?.keywords ?? ''}` }];
  for (const hub of page.hubs) {
    out.push({ title: hub.title, context: page.hero.title, to: `${page.path}#${hubId(hub.title)}`, text: hub.description });
    for (const item of hub.items) {
      out.push({
        title: item.label,
        context: `${page.hero.title} › ${hub.title}`,
        to: `${page.path}#${itemId(hub.title, item.label)}`,
        text: [item.keywords, item.download?.label, item.download?.meta, item.note].filter(Boolean).join(' '),
      });
    }
  }
  return out;
}

export const index: SearchEntry[] = [
  ...[identity, expression, touchpoints].flatMap(pageEntries),
  { title: voice.hero.title, context: 'Section', to: voice.path, text: `${voice.hero.subtitle} ${navKeywords(voice.path)}` },
  ...voice.guides.map((g) => ({ title: `${g.title} guide (PDF)`, context: voice.hero.title, to: voice.path, text: `${g.body} pdf download writing` })),
  { title: people.hero.title, context: 'Section', to: people.path, text: `${people.hero.subtitle} ${navKeywords(people.path)}` },
  ...people.sets.map((s) => ({ title: s.heading, context: people.hero.title, to: `${people.path}#${slug(s.heading)}`, text: `${s.intro} ${s.posters.map((p) => p.title).join(' ')}` })),
  { title: people.film.heading, context: people.hero.title, to: `${people.path}#${slug(people.film.heading)}`, text: 'video film youtube culture' },
  { title: gallery.hero.title, context: 'Section', to: gallery.path, text: `${gallery.hero.subtitle} ${navKeywords(gallery.path)}` },
  ...gallery.items.map((i) => ({ title: i.title, context: `${gallery.hero.title} › ${gallery.types[i.type]}`, to: `${gallery.path}?type=${i.type}`, text: `${i.description} ${gallery.types[i.type]} ${i.meta ?? ''}` })),
  { title: gallery.photos.heading, context: gallery.hero.title, to: `${gallery.path}#${gallery.photos.id}`, text: `${gallery.photos.intro} photo library approved photos photography pictures images stock ${Object.values(gallery.photos.categories).join(' ')}` },
  ...gallery.photos.items.map((p) => ({ title: p.title, context: `${gallery.photos.heading} › ${gallery.photos.categories[p.category]}`, to: `${gallery.path}?photos=${p.category}#${gallery.photos.id}`, text: `${p.description} photo ${gallery.photos.categories[p.category]}` })),
  { title: 'Contact the Brand team', context: 'Requests and approvals', to: site.footer.request.href, text: 'approval request contact corporate communications central studio help email' },
];

/** Filler words dropped from queries so phrases like "logo for dark background" still match. */
const STOP = new Set(['a', 'an', 'and', 'the', 'for', 'of', 'on', 'in', 'to', 'with', 'my', 'our', 'i', 'need', 'want', 'how', 'do', 'where', 'is', 'get', 'download', 'find']);

export const tokensOf = (query: string) => {
  const all = query.toLowerCase().trim().split(/\s+/).filter((t) => t.length > 1);
  const kept = all.filter((t) => !STOP.has(t));
  return kept.length ? kept : all;
};

export function search(query: string, limit = 8): SearchEntry[] {
  const tokens = tokensOf(query);
  if (!tokens.length) return [];
  const scored: { e: SearchEntry; score: number }[] = [];
  for (const e of index) {
    const title = e.title.toLowerCase();
    const hay = `${title} ${e.context.toLowerCase()} ${e.text.toLowerCase()}`;
    let score = 0;
    let all = true;
    for (const t of tokens) {
      const syn = SYNONYMS[t] ?? [];
      // The word itself counts more than a synonym, and a title hit more than a keyword hit.
      // A keyword hit whose synonym is also in the title (e.g. "ppt" on Presentation Templates) ranks above a plain keyword hit.
      const synTitle = syn.some((v) => title.includes(v));
      const s = title.startsWith(t) ? 8 : title.includes(t) ? 6 : hay.includes(t) ? (synTitle ? 6 : 4)
        : synTitle ? 2 : syn.some((v) => hay.includes(v)) ? 1 : 0;
      if (!s) { all = false; break; }
      score += s;
    }
    if (all) scored.push({ e, score: score - (e.context === 'Section' ? 0.5 : 0) });
  }
  return scored.sort((a, b) => b.score - a.score).slice(0, limit).map((s) => s.e);
}
