/**
 * Homepage copy. Source: the test build at test-alpha-ecru-88.vercel.app (Nov 2026), copied verbatim
 * except where noted. Flagged for checking against the brand source documents, NOT corrected here:
 *  - framework.ambition: "...management company offering solutions." (reads as cut short)
 * Changed from the test build (audit quick wins): task cards now use the same names as the menu,
 * a fifth card for templates, popular links fixed, "Know more about brand" links to The Good Identity.
 */
import type { Link, MediaRef } from './types';
import { requestMailto } from './site';

export interface TaskCard { need: string; title: string; to: string }
export interface HeadingLine { text: string; highlight?: boolean }
export interface ManifestoSlide { image: MediaRef; heading: HeadingLine[]; body: string[] }

export const home = {
  metaTitle: 'Suzlon Brand Centre',
  hero: {
    image: 'Main Banner 02.webp' as MediaRef, // was 'Main Banner.jpg' (2 Dec 2026)
    title: ['Suzlon', 'Brand Centre'],
    subtitle: 'Find the right brand guidance, assets, templates and processes — organised around the “Good” navigation system.',
  },
  popular: [
    { label: 'presentation template', href: '/touchpoints#ready-to-use--presentation-templates' },
    { label: 'colour palette', href: '/the-good-identity#colours-of-good--primary-palette' },
    { label: 'approval', href: requestMailto('Brand Centre: approval request') },
  ] satisfies Link[],
  tasksHeading: 'What do you need today?',
  // Card titles match the menu labels (Top 10 recommendation 8, 2 Dec 2026). Good name first, the need line below as the subheading (2 Dec 2026). Live used "Create with Confidence" and "Express with Meaning".
  tasks: [
    { need: 'I’m new to Suzlon culture and need values, behaviours, posters or films', title: 'The Good Energy People', to: '/good-energy-people' },
    { need: 'I need a logo or asset', title: 'The Good Identity', to: '/the-good-identity' },
    { need: 'I need icons or images', title: 'The Good Expression', to: '/the-good-expression' },
    { need: 'I need templates', title: 'Good at Every Touchpoint', to: '/touchpoints' },
    { need: 'I’m writing communication and need guidance', title: 'Speak with Goodness', to: '/the-good-voice' },
    { need: 'I need inspiration / examples', title: 'Good Work Gallery', to: '/good-work-gallery' },
  ] satisfies TaskCard[],

  manifesto: [
    {
      image: 'Manifesto Image.png',
      heading: [{ text: 'The world is changing', highlight: true }, { text: 'and so must the energy that powers it', highlight: true }],
      body: [
        'We are in the middle of the fastest, widest and deepest energy transition in human history. The world is becoming dramatically more energy-intensive. Cities are growing.',
        'AI, data centres, manufacturing, mobility, and digital infrastructure are driving unprecedented energy demand. Humanity needs more power than ever before. But the old energy model can no longer sustain the future safely or affordably.',
        'Wind, solar, battery storage, digital intelligence, predictive analytics, and grid-smart controls must now work together as one coordinated system to deliver flexible, stable, round-the-clock renewable power.',
      ],
    },
    {
      image: 'SUZLON IS EVOLVING (2).jpg',
      heading: [{ text: 'That’s why' }, { text: 'Suzlon is evolving.', highlight: true }, { text: 'To reflect this larger shift\nin the energy world.' }],
      body: [
        'Three decades ago, Suzlon pioneered wind energy in India at a time when renewable energy itself was still emerging.',
        'We built deep expertise across wind technology, manufacturing, development, EPC, and lifecycle services. But the future of energy now demands more than standalone wind solutions.',
      ],
    },
    {
      image: 'WindSolarStorage 2.jpg',
      heading: [{ text: 'That’s why to solve\nthe modern energy challenge,', highlight: true }, { text: 'Suzlon is now a full-stack\nrenewable energy solutions\nconglomerate.' }],
      body: [],
    },
  ] satisfies ManifestoSlide[],
  manifestoLabel: 'Why Suzlon is evolving',

  framework: {
    heading: 'Know more about our brand',
    purpose: { n: '1', label: 'Purpose', lead: 'Constantly advancing', highlight: 'Good Energies', rest: 'that make the new world work' },
    ambition: { n: '2', label: 'Ambition', text: 'A global green energy technology and management company offering solutions.' },
    pod: { n: '2A', label: 'Points of difference', sub: 'How we beat the competition', items: ['Enduring performance', 'Service leadership', 'Trust of a pioneer', 'Lifetime partnership', 'End-to-end solutions'] },
    pop: { n: '2B', label: 'Points of parity', sub: 'Our playing field', items: ['Manufacturing scale', 'On-time execution', 'R&D-backed innovation', 'Price competitiveness'] },
    values: { n: '3', label: 'Values', items: [['Courage', 'in Every Step'], ['Empathy', 'for All'], ['Making It', 'Happen, Now']] },
    behaviours: { n: '4', label: 'Behaviours', items: [['Lead', 'with Care'], ['Explore', 'Boldly'], ['Power', 'of One'], ['Remarkably', 'Real']] },
    evp: { n: '5', label: 'Employee value proposition', title: ['Good Energy', 'People'], listLabel: 'Principles', items: ['Work with the best', 'Set no limits', 'Shape the new world, together', 'Lead by learning'] },
    cvp: { n: '6', label: 'Customer value proposition', title: ['Good Energies', 'That Work'], listLabel: 'Experience principles', items: ['Scale reassurance', 'Excitingly positive', 'Outcomes in beta', 'Expert confidence'] },
    cta: { label: 'Explore The Good Identity', href: '/the-good-identity' } satisfies Link,
  },
  /** Homepage film band above the footer. Same file as the Good Work Gallery manifesto film. Captions: [TO BE FILLED BY USER] (no caption file supplied). */
  brandFilm: {
    heading: 'Brand Film',
    video: 'Gallery/Manifesto film.mp4' as MediaRef,
    poster: 'Gallery/Manifesto film poster.jpg' as MediaRef,
    label: 'Good Energies That Work: manifesto film',
  },
};
