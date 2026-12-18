/** Speak with Goodness. Source: test build (Nov 2026), copy verbatim. */
import type { Download, MediaRef, PageHero, SupportBand } from './types';
import { requestMailto } from './site';

export interface VoiceGuide { title: string; body: string; image: MediaRef; imageAlt: string; download: Download }

export const voice = {
  path: '/the-good-voice',
  metaTitle: 'Speak with Goodness | Suzlon Brand Centre',
  hero: { title: 'Speak with Goodness', subtitle: 'Establishing our verbal identity, tone of voice, and the core principles for writing the Suzlon way.', image: 'Speak with good.jpg' } satisfies PageHero,
  guides: [
    {
      title: 'Tone of Voice',
      body: 'Our voice is progressive, authoritative yet approachable, and deeply purposeful. We speak with the confidence of an industry leader driving a sustainable future.',
      image: 'Main Banner - Copy.jpg',
      imageAlt: 'Cover of the Suzlon Tone of Voice guide',
      download: { kind: 'file', label: 'Tone of Voice guide', href: '/downloads/Suzlon-Tone-of-Voice.pdf', meta: 'PDF · 116 KB' },
    },
    {
      title: 'Brand Voice',
      body: 'Clear, concise, and structured. Guidelines on active voice, plain English standards, and formatting terminology to ensure consistent communication across all channels.',
      image: 'WorkWithTheBest - Copy.jpg',
      imageAlt: 'Cover of the Suzlon Brand Voice guide',
      download: { kind: 'file', label: 'Brand Voice guide', href: '/downloads/Suzlon-Brand-Voice.pdf', meta: 'PDF · 610 KB' },
    },
  ] satisfies VoiceGuide[],
  // Not shown: the live test build has no support band on this page (removed 3 Dec 2026 to match it).
  support: {
    heading: 'Need help with messaging or copy review?',
    body: 'Reach out to the corporate communications team for editorial guidance on major announcements or campaigns.',
    cta: { label: 'Contact Corporate Communications team', href: requestMailto('Brand Centre: copy review request') },
  } satisfies SupportBand,
};
