/**
 * Good at Every Touchpoint. Source: test build (Nov 2026). Changes from the test build:
 *  - Broken videos removed (Social Media Assets/Media1.mp4, Banner/Media2.mp4, Banner/Media3.mp4 return 404).
 *  - "Uniforms" images return 404: shown as "Coming soon".
 * Still open: the PowerPoint template lives on a personal OneDrive (see README).
 */
import type { ShowcasePage } from './types';
import { requestMailto } from './site';

export const touchpoints: ShowcasePage = {
  path: '/touchpoints',
  metaTitle: 'Good at Every Touchpoint | Suzlon Brand Centre',
  hero: {
    title: 'Good at Every Touchpoint',
    subtitle: 'Preview our brand applications and download ready-to-use templates to ensure consistency across digital, physical, and operational environments.',
    image: 'Good at Every Touchpoint.jpg',
  },
  hubs: [
    {
      title: 'Ready to Use',
      description: 'Essential templates and assets built for immediate application. Download these tools to create on-brand communications effortlessly.',
      items: [
        {
          label: 'Presentation Templates',
          keywords: 'ppt, pptx, powerpoint, deck, slides, presentation template',
          media: Array.from({ length: 13 }, (_, i) => `PPT/Presentation_template-new/Slide${i + 1}.png`),
          download: {
            kind: 'open',
            label: 'Open in SharePoint',
            href: 'https://suzlonenergy365-my.sharepoint.com/:p:/g/personal/47001_suzlon_com/IQDZ8Oi2UmMDTLXPlUHW2x3IAX2yDcyfMA0SrHI9NTRghdY?e=gHpMEM',
            external: true,
            meta: 'PowerPoint · Suzlon sign-in required',
          },
        },
        {
          label: 'Word Templates',
          keywords: 'word, docx, document, letterhead, report template',
          media: ['Word Template/Word-template-Aug-2026.png'],
          download: { kind: 'file', label: 'Download Word template', href: '/downloads/Suzlon-Word-Template.docx', meta: 'DOCX · 186 KB' },
        },
        { label: 'Social Media Assets', keywords: 'linkedin, instagram, social post', media: [1, 2, 3, 4].map((n) => `Social Media Assets/Social Media Assets ${n}.png`) },
        { label: 'Email Signatures', keywords: 'email signature, outlook signature', media: ['E-mail signature.jpg'] },
      ],
    },
    {
      title: 'Digitally Good',
      description: 'Guidelines and UI components that ensure a consistent, engaging experience across all digital screens and online platforms.',
      items: [
        { label: 'Social Media Expression', keywords: 'social media', media: ['Suzlon Design Exploration_Feb 3_Page_28.jpg'] },
        { label: 'Emailers', keywords: 'newsletter, mailer, edm', media: ['26Mar26_IB_for_Suzlon_emailers_v1_Page_2.jpg'] },
        { label: 'Banners', keywords: 'web banner, digital ad', media: [1, 2, 3, 5].map((n) => `Banner/Banner ${n}.png`) },
      ],
    },
    {
      title: 'Good Spaces',
      description: 'Branding the physical environment. See how our identity translates into corporate offices, large-scale events, and architectural signage.',
      items: [
        { label: 'Office Branding', keywords: 'office, interiors, signage', media: ['Office Branding.jpeg'] },
        { label: 'Site Branding', keywords: 'site, wind farm, signage', media: ['Site Branding.jpeg'] },
        { label: 'Event & Booth Branding', keywords: 'event, booth, exhibition, stall', media: ['Booth.jpeg'] },
      ],
    },
    {
      title: 'Good Operations',
      description: 'Showcasing the brand on the ground. Specifications for industrial application, from product marking to safety gear and logistics fleets.',
      items: [
        { label: 'Product Branding', keywords: 'nacelle, turbine, product marking', media: ['Product Branding.jpg'] },
        { label: 'Logistics', keywords: 'container, fleet, truck', media: [1, 2, 3].map((n) => `Product Branding/Container ${n}.png`) },
        { label: 'Uniforms', keywords: 'uniform, safety gear, ppe', media: [], pendingNote: 'Uniform specifications are being prepared. Ask the Brand team if you need them now.' },
      ],
    },
  ],
  support: {
    heading: 'Need help applying the brand?',
    body: 'If you require custom dimensions or a specific file format not provided in the template kits, reach out to the central studio.',
    cta: { label: 'Contact Central Studio', href: requestMailto('Brand Centre: template or format request') },
  },
};
