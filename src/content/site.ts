import type { Link, NavItem } from './types';

const BRAND_EMAIL = 'corpcom@suzlon.com';

/** Pre-filled email so requests arrive with the details the team needs. */
export const requestMailto = (subject: string) =>
  `mailto:${BRAND_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    'What do you need?\n\nWhere will it be used (channel, audience, internal or external)?\n\nSize or format:\n\nDeadline:\n\nYour name, function and location:\n',
  )}`;

export const site = {
  name: 'Suzlon Brand Center',
  logo: 'Asset 1@2x-8.png',
  logoAlt: 'Suzlon, Good Energies That Work. Go to Brand Center home',
  email: BRAND_EMAIL,
  menuLabel: 'Open menu',
  menuCloseLabel: 'Close menu',
  skipLink: 'Skip to main content',

  nav: [
    {
      label: 'Good Energy People',
      to: '/good-energy-people',
      summary: 'Employer brand, values, behaviours and culture film.',
      keywords: 'people, culture, evp, employer brand, values, behaviours, recruitment, posters, culture film, video, hr',
    },
    {
      label: 'The Good Identity',
      to: '/the-good-identity',
      summary: 'Logo, promise line, The Sum, colours and typography.',
      keywords: 'logo, logos, colours, colors, colour palette, fonts, typography, identity, yellow, teal, monda, tahoma, promise line, the sum',
    },
    {
      label: 'The Good Expression',
      to: '/the-good-expression',
      summary: 'Icons, photography style, motion and layout grids.',
      keywords: 'icon, icons, dual tone, photography, photos, images, warmth, motion, animation, layout, grid',
    },
    {
      label: 'Good at Every Touchpoint',
      to: '/touchpoints',
      summary: 'PowerPoint and Word templates, digital, spaces and operations.',
      keywords: 'templates, presentation, ppt, powerpoint, deck, word, docx, document, social media, email signature, emailer, banner, office, site, booth, event, product, logistics, uniforms',
    },
    {
      label: 'Speak with Goodness',
      to: '/the-good-voice',
      summary: 'Tone of voice and brand voice guides.',
      keywords: 'voice, tone, tone of voice, writing, grammar, copy, messaging, plain english, pdf',
    },
    {
      label: 'Good Work Gallery',
      to: '/good-work-gallery',
      summary: 'Campaign examples: films, print ads, outdoor, social, spaces and posters.',
      keywords: 'gallery, inspiration, examples, campaign, brand in action, archive, repository, film, brand film, manifesto, vignette, print ad, press ad, billboard, outdoor, poster, posters',
    },
  ] satisfies NavItem[],

  footer: {
    copyright: '© 2026 Suzlon Energy Ltd. All Rights Reserved',
    owner: 'Corporate Communications team',
    updated: 'Last updated 15 Nov 2026',
    report: { label: 'Report an issue', href: `mailto:${BRAND_EMAIL}?subject=${encodeURIComponent('Brand Center: issue report')}` } satisfies Link,
    request: { label: 'Request an asset', href: requestMailto('Brand Center: asset request') } satisfies Link,
  },

  search: {
    label: 'Search the Brand Center',
    placeholder: 'Search, e.g. logo or PPT',
    button: 'Search',
    popularLabel: 'Popular:',
    noResults: (q: string) => `No results for “${q}”.`,
    request: 'Can’t find it? Request it from the Brand team',
    resultsLabel: 'Search results',
  },

  notFound: {
    metaTitle: 'Page not found | Suzlon Brand Center',
    title: 'Page not found',
    body: 'This page doesn’t exist or has moved. Try searching, or pick a section below.',
    home: { label: 'Back to Brand Center home', href: '/' } satisfies Link,
  },

  common: {
    previous: 'Previous image',
    next: 'Next image',
    slide: (n: number, total: number) => `Show image ${n} of ${total}`,
    imageAlt: (hub: string, item: string, n: number, total: number) =>
      total > 1 ? `${hub}, ${item}: example ${n} of ${total}` : `${hub}, ${item}`,
    pendingTitle: 'Coming soon',
    pendingCta: 'Request these files',
    pause: 'Pause slideshow',
    play: 'Play slideshow',
  },
};

/** Section-level guideline PDF. Drop the file into public/downloads/ with this exact name. */
export const hubPdf = (file: string): import('./types').Download => ({ kind: 'file', label: 'Download PDF', href: `/downloads/${file}` });
