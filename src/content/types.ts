/** Typed content schema. Components render these shapes and contain no copy of their own. */

/** A path relative to images-source/, resolved to an optimised file by src/lib/media.ts. */
export type MediaRef = string;

export interface Link {
  label: string;
  href: string;
  /** Opens in a new tab (external sites, SharePoint). */
  external?: boolean;
}

export interface Download extends Link {
  /** Shown next to the button, e.g. "ZIP · 80 KB". */
  meta?: string;
  /** "file" downloads directly, "open" opens elsewhere, "request" emails the Brand team. */
  kind: 'file' | 'open' | 'request';
}

export interface Intro {
  eyebrow?: string;
  title?: string;
  paragraphs: string[];
  bullets?: string[];
}

/** Colour proportion bar drawn in HTML (title, set label and segments with percentages). */
export interface ProportionBar {
  title?: string;
  set: string;
  segments: { label: string; pct: number; colours: string[] }[];
}

export interface ShowcaseItem {
  label: string;
  /** Extra words people might search for. */
  keywords?: string;
  media: MediaRef[];
  /** Copy shown as live text above the image (text taken out of the artwork). One for the item, or one per slide. */
  intro?: Intro | Intro[];
  /** Colour proportion bar shown above each slide's image, one per media entry. */
  bars?: ProportionBar[];
  /** Visible text shown under each slide, one per media entry (e.g. the rule a Don't example illustrates). */
  captions?: string[];
  /** Label before each caption. Defaults to "Don’t" (the Don'ts sections); set '' for plain captions. */
  captionTag?: string;
  download?: Download;
  /** Logo chooser shown in place of the single download button (background + use, then the right files). */
  chooser?: LogoChooser;
  /** Shown instead of media when the files are not ready yet. */
  pendingNote?: string;
  /** Short note shown under the item when active (e.g. font availability). */
  note?: string;
  /** Renders a responsive HTML panel instead of the image slides. */
  panel?: LogoVersionsPanel | LockupsPanel | PalettePanel | TintsPanel | TypeSpecimenPanel | TypeUsagePanel | TypeHierarchyPanel | IconGridPanel | AnnotatedPanel | FigureGridPanel | PrinciplesPanel | PhotoDontsPanel;
}

/** Photography principles as colour cards. */
export interface PrinciplesPanel {
  kind: 'principles';
  principles: { title: string; colour: string; means: string; should: string[]; feel: string }[];
}

/** Photo checklist plus don't / do pairs. */
export interface PhotoDontsPanel {
  kind: 'photo-donts';
  rules: { title: string; text: string }[];
  pairs: { dont: { image: MediaRef; caption: string }; do: { image: MediaRef; caption: string } }[];
}

/** Icon set: one image per icon with its name as live text. */
export interface IconGridPanel {
  kind: 'icon-grid';
  title: string;
  icons: { image: MediaRef; label: string }[];
}

/** Diagram with numbered pins (x/y in % of the image) and the notes listed as live text. */
export interface AnnotatedPanel {
  kind: 'annotated';
  title?: string;
  image: MediaRef;
  notes: { x: number; y: number; text: string }[];
}

/** Images with live captions, side by side on wide screens and stacked on phones. */
export interface FigureGridPanel {
  kind: 'figure-grid';
  title?: string;
  figures: { image: MediaRef; caption: string }[];
}

/** Typeface specimen set in the live font. */
export interface TypeSpecimenPanel {
  kind: 'type-specimen';
  eyebrow: string;
  title: string;
  paragraphs: string[];
  family: 'Monda' | 'Tahoma';
  display: string;
  weights: { label: string; weight: number }[];
  fontNote?: string;
}

/** Typeface-per-platform table. */
export interface TypeUsagePanel {
  kind: 'type-usage';
  eyebrow: string;
  title: string;
  paragraphs: string[];
  typefaces: string[];
  rows: { platform: string; use: string }[];
}

/** Type hierarchy levels, sample layout image and size ratios. */
export interface TypeHierarchyPanel {
  kind: 'type-hierarchy';
  eyebrow: string;
  title: string;
  paragraphs: string[];
  levels: { label: string; font: string; weight: number }[];
  image: MediaRef;
  scale: { label: string; sub: string; size: number }[];
}

/** Colour cards with live, copyable codes (replaces the palette artwork). */
export interface PalettePanel {
  kind: 'palette';
  intro?: string;
  colours: import('./colours').Colour[];
}

/** Tint and shade ramps as tappable swatches with a detail strip. */
export interface TintsPanel {
  kind: 'tints';
  intro?: string;
  families: import('./colours').ColourFamily[];
}

/** Fixed-artwork lock-ups listed with labels, all drawn at the same scale. */
export interface LockupsPanel {
  kind: 'lockups';
  intro: string;
  lockups: { name: string; image: MediaRef }[];
}

/** Logo colour versions drawn as live HTML + SVG so they scale on any screen. */
export interface LogoVersionsPanel {
  kind: 'logo-versions';
  intro: string;
  versions: { name: string; usage: string; background: 'light' | 'teal'; logo: string }[];
}

export interface ShowcaseHub {
  title: string;
  description: string;
  /** Section-level PDF shown under the description. Put the file in public/downloads/. */
  download?: Download;
  items: ShowcaseItem[];
}

export interface SupportBand {
  heading: string;
  body: string;
  cta: Link;
}

export interface PageHero {
  title: string;
  subtitle: string;
  image: MediaRef;
}

export interface ShowcasePage {
  path: string;
  metaTitle: string;
  hero: PageHero;
  hubs: ShowcaseHub[];
  support: SupportBand;
}

export interface NavItem {
  label: string;
  to: string;
  /** Short task description shown as the subheading under the Good name (menu, homepage cards). */
  detail: string;
  /** One line used by search and the homepage cards. */
  summary: string;
  keywords: string;
}

export type LogoBg = 'light' | 'dark';
export type LogoUse = 'screen' | 'print';

/** Pick a background and a use, get the matching logo files; the full pack stays one click away. */
export interface LogoChooser {
  heading: string;
  backgroundLabel: string;
  useLabel: string;
  backgrounds: Record<LogoBg, string>;
  uses: Record<LogoUse, string>;
  /** Logo shown in the preview swatch for each background (served from public/). */
  preview: Record<LogoBg, string>;
  previewAlt: Record<LogoBg, string>;
  /** Keyed `${background}-${use}`. */
  results: Record<`${LogoBg}-${LogoUse}`, { note: string; downloads: Download[] }>;
  pack: Download;
}
