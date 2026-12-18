/**
 * Good Work Gallery: the Good Energies That Work campaign in use.
 * Sources (Nov 2026):
 *  - Manifesto film: the 28-second film on the suzlon.com homepage (suzlon-com-snapshot, Oct 2026 upload).
 *  - Print ad previews: low-resolution images from "Brand health and campaign effectiveness_Suzlon_Post campaign" (13 Oct 2026).
 *    Replace with final artwork when available.
 *  - Everything else: assets already in the Brand Centre.
 */
import type { Link, MediaRef } from './types';
import { requestMailto } from './site';

export type GalleryType = 'film' | 'vignette' | 'print' | 'outdoor' | 'social' | 'spaces' | 'product' | 'posters';

export type PhotoCategory = 'turbines' | 'sites' | 'people' | 'bess-solar';

/** Photo library entry. Set `rights` once usage rights are confirmed; only then is the download offered. */
export interface LibraryPhoto {
  title: string;
  category: PhotoCategory;
  image: MediaRef;
  description: string;
  /** Usage rights, e.g. "Internal and external use. Credit: …" [TO BE FILLED BY USER]; visitors see rightsPending until set. */
  rights?: string;
}

export interface GalleryItem {
  title: string;
  type: GalleryType;
  description: string;
  /** Card image. Videos need a poster image here. */
  thumb?: MediaRef;
  /** What opens in the viewer: images and/or videos. Defaults to the thumbnail. */
  media?: MediaRef[];
  /** External link (e.g. YouTube) instead of the viewer. */
  link?: Link;
  /** Shown on cards whose files are not in the Brand Centre yet. */
  /** Internal note on what is missing [TO BE FILLED BY USER]; visitors see only "Coming soon". */
  pending?: string;
  /** Small label on the card, e.g. "28 sec" or "Preview". */
  meta?: string;
}

export const gallery = {
  path: '/good-work-gallery',
  metaTitle: 'Good Work Gallery | Suzlon Brand Centre',
  hero: {
    title: 'Good Work Gallery',
    subtitle: 'The Good Energies That Work campaign in action: films, print, outdoor, digital, spaces and posters. Use it for reference and inspiration.',
    image: 'Office Branding.jpeg' as MediaRef,
  },
  filterLabel: 'Show',
  all: 'All',
  types: {
    film: 'Brand films',
    vignette: 'Vignettes',
    print: 'Print ads',
    outdoor: 'Outdoor & digital',
    social: 'Social & email',
    spaces: 'Spaces & events',
    product: 'Product & fleet',
    posters: 'Posters',
  } satisfies Record<GalleryType, string>,
  count: (n: number) => `${n} ${n === 1 ? 'example' : 'examples'}`,
  view: 'View',
  play: 'Play film',
  open: 'Watch on YouTube',
  close: 'Close',
  comingSoon: 'Coming soon',
  disclaimer: 'For reference only. These examples show the campaign as it ran. Don’t reuse these images or films without approval; ask the Brand team for files and usage rights.',
  requestFiles: { label: 'Request campaign files', href: requestMailto('Brand Centre: campaign files request') } satisfies Link,

  /**
   * Photo library (2 Dec 2026): standalone photos already in the Brand Centre, grouped by category.
   * Usage rights for every photo [TO BE FILLED BY USER]; more photos per category [TO BE FILLED BY USER].
   */
  photos: {
    id: 'photo-library',
    heading: 'Photo library',
    intro: 'Photos by category, with usage rights for each. Follow the Images with Warmth guidelines when you choose and edit a photo.',
    guidelines: { label: 'Photography guidelines', href: '/the-good-expression#images-with-warmth' } satisfies Link,
    filterLabel: 'Photo category',
    all: 'All photos',
    count: (n: number) => `${n} ${n === 1 ? 'photo' : 'photos'}`,
    categories: {
      turbines: 'Turbines',
      sites: 'Sites',
      people: 'People',
      'bess-solar': 'BESS & solar',
    } satisfies Record<PhotoCategory, string>,
    rightsLabel: 'Usage rights:',
    rightsPending: 'Coming soon. Ask the Brand team before using this photo.',
    request: { label: 'Request this photo', href: (title: string) => requestMailto(`Brand Centre: photo request, ${title}`) },
    download: 'Download photo',
    items: [
      { category: 'turbines', title: 'Turbine nacelle', image: 'Product Branding.jpg', description: 'Suzlon wordmark on a wind turbine nacelle against the sky.' },
      { category: 'sites', title: 'Factory entrance', image: 'Site Branding.jpeg', description: 'Suzlon factory with the building wordmark and entrance sign.' },
      { category: 'sites', title: 'Office reception', image: 'Office Branding.jpeg', description: 'Reception wall with the logo and promise line.' },
      { category: 'people', title: 'Team at work', image: 'WorkWithTheBest - Copy.jpg', description: 'Colleagues working together around a laptop in a bright office.' },
      { category: 'people', title: 'Field technicians', image: 'Good energy people.png', description: 'Technicians in safety gear sharing a moment on site.' },
      { category: 'bess-solar', title: 'Wind, solar and storage', image: 'WindSolarStorage.jpg', description: 'Hybrid site with turbines, solar panels and battery storage units.' },
      { category: 'bess-solar', title: 'Hybrid renewable park', image: 'WindSolarStorage 2.jpg', description: 'Wide view of turbines, solar arrays and storage on green hills.' },
    ] satisfies LibraryPhoto[] as LibraryPhoto[],
  },

  items: [
    // Brand films
    { type: 'film', title: 'Good Energies That Work: manifesto film', meta: '28 sec', thumb: 'Gallery/Manifesto film poster.jpg', media: ['Gallery/Manifesto film.mp4'], description: 'The campaign manifesto: the world will only be as good as the energies that drive it, ending on the full-stack Suzlon lock-up. Runs on the suzlon.com homepage.' },
    { type: 'film', title: 'Campaign film', meta: '30 sec', description: 'The lead campaign film that brings the full story and its key messages together.', pending: 'link or file for the 30-second campaign film' },
    { type: 'film', title: 'Culture film', meta: 'YouTube', description: 'Our values and behaviours brought to life by Suzlon people.', link: { label: 'Watch on YouTube', href: 'https://www.youtube.com/watch?v=ioabYpRdazY', external: true } },

    // Vignettes
    { type: 'vignette', title: 'Promise line reveal', meta: '8 sec', thumb: 'Gallery/Promise animation poster.jpg', media: ['Promise/BrandPromise.mp4'], description: 'Short animation revealing Good Energies That Work with the Sum.' },
    { type: 'vignette', title: 'Campaign vignettes', description: 'Short-format cut-downs of the campaign film for social and digital.', pending: 'vignette files or links' },

    // Print
    { type: 'print', title: 'At this moment, the world’s evolving', meta: 'Preview', thumb: 'Gallery/Print ad - The world is evolving (preview).png', description: 'Double-spread print ad telling the full-stack renewable energy story: wind, storage, RE development and asset management. Low-resolution preview until final artwork is added.' },
    { type: 'print', title: 'This is Suzlon 2.0', meta: 'Preview', thumb: 'Gallery/Print ad - This is Suzlon 2.0 (preview).png', description: 'Vertical print ad for the renewed brand: future-ready, technology-led, built for performance. Low-resolution preview until final artwork is added.' },

    // Outdoor & digital
    { type: 'outdoor', title: 'Calling all good energies', thumb: 'Banner/Banner 1.png', description: 'Web banner with two people leaping through the Sum.' },
    { type: 'outdoor', title: 'Progress never interrupted', thumb: 'Banner/Banner 2.png', description: 'Billboard: We ensure that the progress of people is never interrupted.' },
    { type: 'outdoor', title: 'As good as the energies that drive it', thumb: 'Banner/Banner 3.png', description: 'Wall banner with a swimmer, carrying the campaign line.' },
    { type: 'outdoor', title: 'Indoor poster', thumb: 'Banner/Banner 5.png', description: 'Indoor poster with the campaign line and a mother and child at a laptop.' },

    // Social & email
    { type: 'social', title: 'Business line social series', thumb: 'Social Media Assets/Social Media Assets 1.png', media: [1, 2, 3, 4].map((n) => `Social Media Assets/Social Media Assets ${n}.png`), description: 'Four-post series for Wind, Solar, Services and E-Vault.' },
    { type: 'social', title: 'Good Energies That Work grid', thumb: 'Suzlon Design Exploration_Feb 3_Page_28.jpg', description: 'Instagram grid spelling out the promise line across three posts.' },
    { type: 'social', title: 'CEO newsletter', thumb: '26Mar26_IB_for_Suzlon_emailers_v1_Page_2.jpg', description: 'Email newsletter with a message from the Group CEO and results at a glance.' },

    // Spaces & events
    { type: 'spaces', title: 'Office reception', thumb: 'Office Branding.jpeg', description: 'Logo and promise line in a reception space.' },
    { type: 'spaces', title: 'Factory and site signage', thumb: 'Site Branding.jpeg', description: 'Building wordmark and entrance sign at a Suzlon factory.' },
    { type: 'spaces', title: 'Exhibition booth', thumb: 'Booth.jpeg', description: 'Booth with a teal and white canopy, lounge seating and screens.' },

    // Product & fleet
    { type: 'product', title: 'Turbine nacelle', thumb: 'Product Branding.jpg', description: 'The Suzlon wordmark on a wind turbine nacelle.' },
    { type: 'product', title: 'Containers and fleet', thumb: 'Product Branding/Container 1.png', media: [1, 2, 3].map((n) => `Product Branding/Container ${n}.png`), description: 'Shipping containers, storage units and a branded truck.' },

    // Posters
    ...([
      ['Courage in Every Step', 'Courage.jpg', 'Values'],
      ['Empathy for All', 'Empathy.jpg', 'Values'],
      ['Making It Happen, Now', 'Making it happen.jpg', 'Values'],
      ['Lead with Care', 'care.jpg', 'Behaviours'],
      ['Explore Boldly', 'boldly.jpg', 'Behaviours'],
      ['Power of One', 'One.jpg', 'Behaviours'],
      ['Remarkably Real', 'Real.jpg', 'Behaviours'],
      ['Work with the Best', 'WorkWithTheBest.jpg', 'Employer brand'],
      ['Set No Limits', 'SetNoLimits.jpg', 'Employer brand'],
      ['Shape the New World, Together', 'ShapeTheNewWorldTogether.jpg', 'Employer brand'],
      ['Lead by Learning', 'LeadByLearning.jpg', 'Employer brand'],
    ] as const).map(([title, thumb, set]) => ({ type: 'posters' as const, title, thumb, meta: set, description: `${set} poster from the Good Energy People series.` })),
  ] satisfies GalleryItem[],
};
