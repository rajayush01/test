/**
 * Good Energy People. Source: test build (Nov 2026), copy verbatim except value and behaviour names,
 * which now use the same capitalisation as the homepage framework (e.g. "Making It Happen, Now").
 * Changed: posters are real images with alt text; the culture film no longer autoplays.
 */
import type { Link, MediaRef, PageHero, SupportBand } from './types';
import { requestMailto } from './site';

export interface Poster { title: string; body: string; image: MediaRef }
export interface PosterSet { heading: string; intro: string; posters: Poster[] }

export const people = {
  path: '/good-energy-people',
  metaTitle: 'Good Energy People | Suzlon Brand Centre',
  hero: { title: 'Good Energy People', subtitle: 'Discover our employer brand. Tools, guidelines, and visual assets to nurture our internal culture, attract top talent, and empower our workforce.', image: 'Good energy people.png' } satisfies PageHero,
  evp: {
    heading: 'Employee Value Proposition',
    intro: 'The core positioning and messaging framework that makes Suzlon an employer of choice. Use this banner for internal portals and hiring platforms.',
    image: 'EVP.jpg' as MediaRef,
    imageAlt: 'Good Energy People employer brand banner with Suzlon technicians and wind turbines',
  },
  sets: [
    {
      heading: 'Our Values',
      intro: 'A standardised set of 3 posters highlighting the core values that drive our daily operations and global mindset.',
      posters: [
        { title: 'Courage in Every Step', image: 'Courage.jpg', body: 'We bring courage to every decision and step; innovating, leading change, and pioneering new paths, even when it’s tough. This courage shows up in how we innovate: by questioning existing systems, taking responsibility for new ideas, and committing to make them work in the real world. We keep moving forward with confidence, shaping reliable energy solutions that meet today’s needs and tomorrow’s potential.' },
        { title: 'Empathy for All', image: 'Empathy.jpg', body: 'We listen deeply, stay humble in our approach, and understand diverse needs with genuine care. This empathy builds strong, lasting relationships beyond contracts, strengthens self-reliance in communities, and supports our teams in doing their best work. By valuing people and partnerships as a core strength, we ensure our progress lifts others while delivering uninterrupted outcomes.' },
        { title: 'Making It Happen, Now', image: 'Making it happen.jpg', body: 'We take ownership to turn plans into reality, handling the details so our partners can focus on their growth. It’s about being dependable, adapting quickly, and delivering without excuses. This commitment builds trust and keeps progress uninterrupted, for us and everyone we serve.' },
      ],
    },
    {
      heading: 'Our Behaviours',
      intro: 'A comprehensive set of 4 posters detailing the actionable behaviours expected across all our teams.',
      posters: [
        { title: 'Lead with Care', image: 'care.jpg', body: 'We nurture an environment of safety, respect, and well-being for everyone.' },
        { title: 'Explore Boldly', image: 'boldly.jpg', body: 'We step out of our comfort zones to innovate and embrace new challenges.' },
        { title: 'Power of One', image: 'One.jpg', body: 'We collaborate seamlessly across teams and borders as one unified Suzlon.' },
        { title: 'Remarkably Real', image: 'Real.jpg', body: 'We act with authenticity, transparency, and uncompromising integrity in all we do.' },
      ],
    },
    {
      heading: 'EVP principles',
      intro: 'A set of 4 posters detailing the core principles of our EVP: Good Energy People.',
      posters: [
        { title: 'Work with the Best', image: 'WorkWithTheBest.jpg', body: 'Join a team of industry pioneers and experts. We surround ourselves with top talent to continuously elevate our standards and deliver unmatched green energy solutions.' },
        { title: 'Set No Limits', image: 'SetNoLimits.jpg', body: 'We empower our people to think bigger. Whether it’s innovating new turbine technologies or optimising grid controls, we remove barriers so your potential is limitless.' },
        { title: 'Shape the New World, Together', image: 'ShapeTheNewWorldTogether.jpg', body: 'Every role at Suzlon contributes directly to the global energy transition. We collaborate across borders to build a sustainable, renewable future for generations to come.' },
        { title: 'Lead by Learning', image: 'LeadByLearning.jpg', body: 'The energy landscape evolves rapidly, and so do we. We foster a culture of continuous growth, curiosity, and upskilling to stay ahead of the curve.' },
      ],
    },
  ] satisfies PosterSet[],
  posterAlt: (title: string) => `${title} poster`,
  film: {
    heading: 'Culture Film',
    // The test build's poster image (Culture_Film.png) returns 404, so the film is a lazy-loaded embed without autoplay.
    embed: 'https://www.youtube-nocookie.com/embed/ioabYpRdazY?rel=0&modestbranding=1',
    embedTitle: 'Suzlon culture film',
    link: { label: 'Watch the film on YouTube', href: 'https://www.youtube.com/watch?v=ioabYpRdazY', external: true } satisfies Link,
  },
  support: {
    heading: 'Need customised collateral?',
    body: 'If you require specific branding or specialised HR communication designs, reach out to the central studio.',
    cta: { label: 'Contact Central Studio', href: requestMailto('Brand Centre: recruitment collateral request') },
  } satisfies SupportBand,
};
