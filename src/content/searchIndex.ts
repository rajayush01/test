/**
 * Everything the homepage search can find. Pages, every hub/section on them, and every tab inside a hub.
 * Hub entries are generated from the hub data files, so renaming or adding a hub updates search automatically.
 * Each entry points at a route, an optional #section id and an optional tab (selected on arrival).
 */
import { hubs as identityHubs } from '../data/the-good-identity-hubs';
import { hubs as expressionHubs } from '../data/the-good-expression-hubs';
import { hubs as touchpointHubs } from '../data/touchpoints-hubs';
import { gallery } from './gallery';
import { slug } from '../lib/media';
import type { Hub } from '../components/ShowcaseHub';

export interface SearchEntry {
  title: string;
  /** Shown under the title, e.g. "The Good Identity › The Promise Line" */
  crumb?: string;
  description: string;
  keywords: string;
  pathname: string;
  search?: string;
  hash?: string;
  /** Tab to open inside the hub */
  tab?: string;
  kind: 'page' | 'section' | 'topic';
}

const PAGES = {
  people: { title: 'The Good Energy People', path: '/good-energy-people' },
  identity: { title: 'The Good Identity', path: '/the-good-identity' },
  expression: { title: 'The Good Expression', path: '/the-good-expression' },
  touchpoints: { title: 'Good at Every Touchpoint', path: '/touchpoints' },
  voice: { title: 'Speak with Goodness', path: '/the-good-voice' },
  gallery: { title: 'Good Work Gallery', path: '/good-work-gallery' },
};

/** Extra words people might type for a hub (synonyms, file types, things shown inside it). */
const EXTRA_KEYWORDS: Record<string, string> = {
  'The Suzlon Logo': 'logo, wordmark, brand mark, clear space, minimum size, download logo, vector',
  'The Promise Line': 'promise, tagline, strapline, good energies that work, lock-up, lockup, video',
  'The Sum Design System': 'sum, design system, device, pattern, graphic element, lock-up',
  'Colours of Good': 'colour, color, palette, hex, cmyk, rgb, pantone, yellow, teal, beige, cyan, orange, green',
  'Type with Clarity': 'typography, font, fonts, typeface, monda, tahoma, text, headline, download font',
  'Icons with Meaning': 'iconography, icon, icons, pictogram, line icons, solid icons, download icons',
  'Images with Warmth': 'photography, photo, photos, images, imagery, pictures, composition',
  'Motion with Purpose': 'motion, animation, video, transitions, movement, pace',
  'Layouts that Flow': 'layout, layouts, grid, grids, logo placement, composition, design',
  'Ready to Use': 'templates, template, ppt, pptx, powerpoint, presentation, word, document, social media, email signature, download',
  'Digitally Good': 'digital, social media, emailers, email, newsletter, banners, web, online',
  'Good Spaces': 'spaces, office, site, factory, signage, event, booth, exhibition, physical',
  'Good Operations': 'operations, product, nacelle, logistics, trucks, containers, uniforms, workwear, fleet',
};

const hubEntries = (hubList: Hub[], page: { title: string; path: string }): SearchEntry[] =>
  hubList.flatMap((hub) => {
    const hash = slug(hub.title);
    const section: SearchEntry = {
      title: hub.title,
      crumb: page.title,
      description: hub.description,
      keywords: [EXTRA_KEYWORDS[hub.title] ?? '', ...hub.items.map((i) => i.label)].join(', '),
      pathname: page.path,
      hash,
      kind: 'section',
    };
    const tabs: SearchEntry[] = hub.items.map((item) => ({
      title: item.label,
      crumb: `${page.title} › ${hub.title}`,
      description: `${item.label} in ${hub.title}.`,
      keywords: hub.title,
      pathname: page.path,
      hash,
      tab: item.label,
      kind: 'topic',
    }));
    return [section, ...tabs];
  });

const topic = (page: { title: string; path: string }, title: string, hash: string, description: string, keywords: string): SearchEntry => ({
  title,
  crumb: page.title,
  description,
  keywords,
  pathname: page.path,
  hash,
  kind: 'section',
});

export const searchIndex: SearchEntry[] = [
  // ---- Pages ----
  { title: PAGES.people.title, description: 'Culture, EVP, values, behaviours, posters and the culture film.', keywords: 'people, culture, employer brand, recruitment, hiring, hr, evp, values, behaviours, posters, film', pathname: PAGES.people.path, kind: 'page' },
  { title: PAGES.identity.title, description: 'Logo, promise line, The Sum, colours and typography.', keywords: 'visual identity, brand identity, logo, colours, fonts, typography, promise line, sum', pathname: PAGES.identity.path, kind: 'page' },
  { title: PAGES.expression.title, description: 'Icons, photography, motion and layouts.', keywords: 'look and feel, icons, photography, images, motion, layout, grid', pathname: PAGES.expression.path, kind: 'page' },
  { title: PAGES.touchpoints.title, description: 'Templates and brand applications across digital, spaces and operations.', keywords: 'templates, applications, ppt, word, social, email, office, signage, uniforms, download', pathname: PAGES.touchpoints.path, kind: 'page' },
  { title: PAGES.voice.title, description: 'Tone of voice and brand voice: how we write.', keywords: 'tone of voice, verbal identity, writing, copy, messaging, grammar, plain english, active voice, editorial', pathname: PAGES.voice.path, kind: 'page' },
  { title: PAGES.gallery.title, description: 'The Good Energies That Work campaign in action.', keywords: 'work, campaign, examples, inspiration, films, print, outdoor, social, spaces, posters, ads, showcase', pathname: PAGES.gallery.path, kind: 'page' },

  // ---- Good Energy People sections ----
  topic(PAGES.people, 'Employee Value Proposition', 'employee-value-proposition', 'The core positioning that makes Suzlon an employer of choice.', 'evp, employer brand, banner, hiring, recruitment, portal'),
  topic(PAGES.people, 'Our Values', 'our-values', 'Three posters on the values that drive our daily operations.', 'values, courage, empathy, making it happen, posters'),
  topic(PAGES.people, 'Our Behaviours', 'our-behaviours', 'Four posters on the behaviours expected across all teams.', 'behaviours, behaviors, lead with care, explore boldly, power of one, remarkably real, posters'),
  topic(PAGES.people, 'EVP Posters', 'evp-posters', 'Four posters on the principles of Good Energy People.', 'evp, work with the best, set no limits, shape the new world together, lead by learning, posters'),
  topic(PAGES.people, 'Culture Film', 'culture-film', 'Our culture film, with a link to watch the full video.', 'film, video, youtube, culture, watch'),

  // ---- Hubs and their tabs (generated) ----
  ...hubEntries(identityHubs, PAGES.identity),
  ...hubEntries(expressionHubs, PAGES.expression),
  ...hubEntries(touchpointHubs, PAGES.touchpoints),

  // ---- Voice ----
  topic(PAGES.voice, 'Tone of Voice', 'tone-of-voice', 'Progressive, authoritative yet approachable, deeply purposeful. Includes the PDF guide.', 'tone, voice, guide, pdf, download, verbal identity'),
  topic(PAGES.voice, 'Brand Voice', 'brand-voice', 'Clear, concise, structured writing: active voice, plain English, formatting.', 'writing, grammar, active voice, plain english, formatting, terminology, copy, guide, pdf, download'),

  // ---- Gallery filters ----
  ...(Object.entries(gallery.types) as [string, string][]).map(
    ([type, label]): SearchEntry => ({
      title: label,
      crumb: PAGES.gallery.title,
      description: `${label} from the Good Energies That Work campaign.`,
      keywords: `gallery, campaign, examples, ${type}`,
      pathname: PAGES.gallery.path,
      search: `?type=${type}`,
      kind: 'topic',
    }),
  ),
];

// ---------------------------------------------------------------- matching

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/&/g, ' and ')
    .replace(/color/g, 'colour')
    .replace(/center/g, 'centre')
    .replace(/behavior/g, 'behaviour')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

const prepared = searchIndex.map((e) => ({
  e,
  title: norm(e.title),
  keys: norm(e.keywords),
  all: norm(`${e.title} ${e.crumb ?? ''} ${e.keywords} ${e.description}`),
}));

/** A token matches if it (or its singular form) appears in the text. */
const has = (text: string, token: string) => text.includes(token) || (token.length > 3 && token.endsWith('s') && text.includes(token.slice(0, -1)));

export function searchSite(raw: string, limit = 8): SearchEntry[] {
  const q = norm(raw);
  if (!q) return [];
  const tokens = q.split(' ');

  const scored = prepared
    .map(({ e, title, keys, all }) => {
      if (!tokens.every((t) => has(all, t))) return null;
      const bare = title.replace(/^the /, '');
      let score = 10;
      if (title === q || bare === q) score = 100;
      else if (bare.startsWith(q)) score = 80;
      else if (title.includes(q)) score = 65;
      else if (tokens.every((t) => has(title, t))) score = 55;
      else if (has(keys, q)) score = 35;
      else if (tokens.every((t) => has(`${title} ${keys}`, t))) score = 25;
      // On a title-level match prefer pages, then sections, then tabs; on keyword-only matches prefer sections
      score += score >= 55 ? (e.kind === 'page' ? 15 : e.kind === 'section' ? 12 : 0) : e.kind === 'section' ? 4 : 0;
      return { e, score };
    })
    .filter((x): x is { e: SearchEntry; score: number } => x !== null)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((x) => x.e);
}

/** Router `to` + `state` for an entry. */
export function entryTarget(e: SearchEntry) {
  return {
    to: { pathname: e.pathname, search: e.search ?? '', hash: e.hash ? `#${e.hash}` : '' },
    state: e.tab ? { tab: e.tab } : undefined,
  };
}
