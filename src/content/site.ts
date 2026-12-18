import type { Link, NavItem } from './types';

const BRAND_EMAIL = 'corpcom@suzlon.com';

/** Pre-filled email so requests arrive with the details the team needs. */
export const requestMailto = (subject: string) =>
  `mailto:${BRAND_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    'What do you need?\n\nWhere will it be used (channel, audience, internal or external)?\n\nSize or format:\n\nDeadline:\n\nYour name, function and location:\n',
  )}`;

export const site = {
  name: 'Suzlon Brand Centre',
  /** Header wordmark (public/brand/, served as-is). Previous lockup with promise line: 'Asset 1@2x-8.png'. */
  logo: '/brand/suzlon-logo-teal.svg',
  logoAlt: 'Suzlon. Go to Brand Centre home',
  email: BRAND_EMAIL,
  menuLabel: 'Open menu',
  menuCloseLabel: 'Close menu',
  skipLink: 'Skip to main content',

  nav: [
    {
      label: 'The Good Energy People',
      detail: 'Values, behaviours and culture',
      to: '/good-energy-people',
      summary: 'Employer brand, values, behaviours and culture film.',
      keywords: 'people, culture, evp, employer brand, values, behaviours, recruitment, posters, culture film, video, hr',
    },
    {
      label: 'The Good Identity',
      detail: 'Logo, colours and type',
      to: '/the-good-identity',
      summary: 'Logo, promise line, The Sum, colours and typography.',
      keywords: 'logo, logos, colours, colors, colour palette, fonts, typography, identity, yellow, teal, monda, tahoma, promise line, the sum',
    },
    {
      label: 'The Good Expression',
      detail: 'Icons, photos and motion',
      to: '/the-good-expression',
      summary: 'Icons, photography style, motion and layout grids.',
      keywords: 'icon, icons, dual tone, photography, photos, images, warmth, motion, animation, layout, grid',
    },
    {
      label: 'Good at Every Touchpoint',
      detail: 'Templates and applications',
      to: '/touchpoints',
      summary: 'PowerPoint and Word templates, digital, spaces and operations.',
      keywords: 'templates, presentation, ppt, powerpoint, deck, word, docx, document, social media, email signature, emailer, banner, office, site, booth, event, product, logistics, uniforms',
    },
    {
      label: 'Speak with Goodness',
      detail: 'Tone of voice and writing',
      to: '/the-good-voice',
      summary: 'Tone of voice and brand voice guides.',
      keywords: 'voice, tone, tone of voice, writing, grammar, copy, messaging, plain english, pdf',
    },
    {
      label: 'Good Work Gallery',
      detail: 'Campaigns and photo library',
      to: '/good-work-gallery',
      summary: 'Campaign examples: films, print ads, outdoor, social, spaces and posters.',
      keywords: 'gallery, inspiration, examples, campaign, brand in action, archive, repository, film, brand film, manifesto, vignette, print ad, press ad, billboard, outdoor, poster, posters',
    },
  ] satisfies NavItem[],

  footer: {
    // Description, link lists, copyright and IP notice from the live site (test-alpha-ecru-88.vercel.app, 1 Dec 2026).
    logo: '/brand/suzlon-logo-white.svg',
    description: 'Everything you need to bring the Suzlon brand to life: guidelines, assets and templates in one place.',
    quickLinksHeading: 'Quick links',
    // Quick links = Home + site.nav (built in Footer.tsx so labels never drift from the header).
    homeLabel: 'Home',
    emailLabel: 'Email',
    resourcesHeading: 'Resources',
    resources: [
      { label: 'Suzlon Logo', href: '/the-good-identity#the-suzlon-logo' },
      { label: 'Colours of Good', href: '/the-good-identity#colours-of-good' },
      { label: 'Templates', href: '/touchpoints#ready-to-use' },
      { label: 'Tone of Voice', href: '/the-good-voice#tone-of-voice' },
      { label: 'Brand Voice', href: '/the-good-voice#brand-voice' },
      { label: 'suzlon.com', href: 'https://www.suzlon.com', external: true },
    ] satisfies Link[],
    legal: 'The Suzlon name, logo, promise line, imagery, films, icons, typefaces, templates and all other content on this Brand Centre are the intellectual property of Suzlon Energy Ltd. or its licensors and are protected by copyright and trademark law. They are made available only for authorised use in line with the brand guidelines. Except through the download options provided on this site, no content may be copied, saved, reproduced, modified, distributed or published without prior written permission. For permissions or queries, write to corpcom@suzlon.com.',
    copyright: '© 2026 Suzlon Energy Ltd. All rights reserved.',
    owner: 'Corporate Communications team',
    updated: 'Last updated 15 Nov 2026',
    report: { label: 'Report an issue', href: `mailto:${BRAND_EMAIL}?subject=${encodeURIComponent('Brand Centre: issue report')}` } satisfies Link,
    request: { label: 'Request an asset', href: requestMailto('Brand Centre: asset request') } satisfies Link,
  },

  search: {
    label: 'Search the Brand Centre',
    placeholder: 'Search the Brand Centre (e.g., logo, templates, tone of voice).',
    button: 'Search',
    popularLabel: 'Popular:',
    noResults: (q: string) => `No results for “${q}”.`,
    request: 'Can’t find it? Request it from the Brand team',
    resultsLabel: 'Search results',
    /** Rotating examples shown in the empty search box (static text when reduced motion is on). */
    examples: ['logo for dark background', 'PPT template', 'colour codes', 'email signature', 'tone of voice'],
    example: (q: string) => `Try “${q}”`,
    seeAll: (n: number) => `See all ${n} results`,
    page: {
      path: '/search',
      metaTitle: 'Search | Suzlon Brand Centre',
      title: 'Search',
      count: (n: number, q: string) => `${n} ${n === 1 ? 'result' : 'results'} for “${q}”`,
      prompt: 'Type what you need, e.g. a logo, a template or a colour code.',
      browse: 'Or browse a section:',
    },
  },

  /**
   * Privacy-friendly usage counts: no cookies, no user IDs, nothing sent when Do Not Track is on.
   * Events: download (file name), search (query), search_no_results (query), feedback (yes/no + page).
   * endpoint: URL that accepts a JSON POST (navigator.sendBeacon). Empty = nothing is sent.
   * If a Plausible script is on the page, events go to window.plausible instead.
   */
  analytics: {
    endpoint: '', // [TO BE FILLED BY USER] analytics endpoint (e.g. Vercel Web Analytics or Plausible)
  },

  feedback: {
    question: 'Was this page helpful?',
    yes: 'Yes',
    no: 'No',
    thanks: 'Thanks for your feedback.',
    tellUs: 'Tell us what was missing',
    tellUsHref: `mailto:${BRAND_EMAIL}?subject=${encodeURIComponent('Brand Centre: feedback')}`,
  },

  notFound: {
    metaTitle: 'Page not found | Suzlon Brand Centre',
    title: 'Page not found',
    body: 'This page doesn’t exist or has moved. Try searching, or pick a section below.',
    home: { label: 'Back to Brand Centre home', href: '/' } satisfies Link,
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

/**
 * Section-level guideline PDF: public/downloads/Suzlon-Guidelines-<slug>.pdf.
 * Logo, Promise Line, Sum, Colours, Type, Photography and Layouts are page extracts of
 * "IB_Suzlon_BrandGuidelines for Print 23 May 2026.pdf" (cover + section + closing page);
 * Icons is "Suzlon Icon Guidelines v1.pdf". scripts/check-content.mjs fails the build if a file is missing.
 */
export const hubPdf = (slug: string, size: string): import('./types').Download => ({
  kind: 'file',
  label: 'Download Guidelines',
  href: `/downloads/Suzlon-Guidelines-${slug}.pdf`,
  meta: `PDF · ${size}`,
});
