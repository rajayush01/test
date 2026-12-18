import { primaryPalette, secondaryPalette, tintFamilies } from './colours';
/**
 * The Good Identity. Source: test build (Nov 2026). Changes from the test build:
 *  - Tahoma: the test build's ZIP came from a third-party font site and is not used. Suzlon IT will supply a licensed copy;
 *    until then the button requests the files.
 *  - "Placement & Backgrounds" and "Logo Don'ts": extracted from the Brand Guidelines, 2.1.5 Colourway Matrix and 2.1.6 Don'ts
 *    (IB_Suzlon_BrandGuidelines for Print 23 May 2026, pages 15–16), 2 Dec 2026. Text is live, taken verbatim from the pages; the beige example has a thin outline added so it shows on the beige page.
 */
import type { ShowcasePage } from './types';
import { requestMailto, hubPdf } from './site';

export const identity: ShowcasePage = {
  path: '/the-good-identity',
  metaTitle: 'The Good Identity | Suzlon Brand Centre',
  hero: { title: 'The Good Identity', subtitle: 'Build the brand: logo, colour, type, promise line and The Sum.', image: 'The Good Identity.jpg' },
  hubs: [
    {
      title: 'The Suzlon Logo',
      description: 'The primary identifier of our brand, capturing our heritage and future in a single mark.',
      download: hubPdf('The-Suzlon-Logo', '2.4 MB'),
      items: [
        {
          label: 'Logo',
          keywords: 'logo pack, png, jpg, svg, pdf, white logo, teal logo, download logo, dark background, light background, print, screen, logo chooser',
          media: ['TGE logo.png'],
          // Logo chooser (2 Dec 2026). Files are the logo pack contents, unzipped into public/downloads/logo/.
          chooser: {
            heading: 'Choose your logo',
            backgroundLabel: 'Background',
            useLabel: 'Use',
            backgrounds: { light: 'Light', dark: 'Dark' },
            uses: { screen: 'Screen', print: 'Print' },
            preview: { light: '/brand/suzlon-logo-teal.svg', dark: '/brand/suzlon-logo-white.svg' },
            previewAlt: { light: 'Primary teal Suzlon logo on a light background', dark: 'Secondary white Suzlon logo on a teal background' },
            results: {
              'light-screen': {
                note: 'Primary version (Ever Teal) for beige or light backgrounds. SVG for web and digital; PNG for Office and quick use.',
                downloads: [
                  { kind: 'file', label: 'SVG', href: '/downloads/logo/Suzlon_Logo_Primary_Teal_forLightBackgrounds.svg', meta: '3 KB · any size' },
                  { kind: 'file', label: 'PNG 2x', href: '/downloads/logo/Suzlon_Logo_Primary_Teal_forLightBackgrounds_2x.png', meta: '12 KB · 1200 px' },
                  { kind: 'file', label: 'PNG 4x', href: '/downloads/logo/Suzlon_Logo_Primary_Teal_forLightBackgrounds_4x.png', meta: '27 KB · 2400 px' },
                ],
              },
              'light-print': {
                note: 'Primary version (Ever Teal) for beige or light backgrounds. Vector PDF for print; opens in Illustrator.',
                downloads: [{ kind: 'file', label: 'PDF', href: '/downloads/logo/Suzlon_Logo_Primary_Teal_forLightBackgrounds.pdf', meta: '2 KB · vector' }],
              },
              'dark-screen': {
                note: 'Secondary version (white) for teal or dark backgrounds, only where the primary version can’t be used. SVG for web and digital; PNG for Office.',
                downloads: [
                  { kind: 'file', label: 'SVG', href: '/downloads/logo/Suzlon_Logo_Secondary_White_forDarkBackgrounds.svg', meta: '3 KB · any size' },
                  { kind: 'file', label: 'PNG 2x', href: '/downloads/logo/Suzlon_Logo_Secondary_White_forDarkBackgrounds_2x.png', meta: '11 KB · 1200 px' },
                  { kind: 'file', label: 'PNG 4x', href: '/downloads/logo/Suzlon_Logo_Secondary_White_forDarkBackgrounds_4x.png', meta: '23 KB · 2400 px' },
                ],
              },
              'dark-print': {
                note: 'Secondary version (white) for teal or dark backgrounds, only where the primary version can’t be used. Vector PDF for print.',
                downloads: [{ kind: 'file', label: 'PDF', href: '/downloads/logo/Suzlon_Logo_Secondary_White_forDarkBackgrounds.pdf', meta: '2 KB · vector' }],
              },
            },
            pack: { kind: 'file', label: 'Download full logo pack', href: '/downloads/Suzlon-Logo-Pack.zip', meta: 'ZIP · 84 KB · all versions and formats' },
          },
        },
        {
          label: 'Clear Space & Minimum Size',
          keywords: 'exclusion zone, spacing',
          media: ['Logo clear space.png'],
          // Text transcribed from the artwork; space after "‘S’." added and the spaced hyphen set as an en dash (approved 2 Dec 2026).
          // The Preferred / Minimum legend is too small to read on a phone, so it is a list here (the diagram's line styles are not described).
          intro: {
            paragraphs: [
              'The logo needs room to breathe.',
              'Always keep a clear zone around it equal to the height of the capital ‘S’. No text, graphics, or edges may enter this space on all four sides.',
              'The preferred clear space is to be followed across all applications, and exceptions can be created for tighter spaces – following the minimum clear space guideline.',
            ],
            bullets: ['Preferred Clear Space: height of the capital ‘S’', 'Minimum Clear Space: 1/2 height of the capital ‘S’'],
          },
        },
        {
          label: 'Colour Versions',
          keywords: 'reversed, white logo, dark background, mono, primary version, secondary version',
          media: [],
          // Wording from the Brand Guidelines, section 2.1.2 Versions (IB_Suzlon_BrandGuidelines for Print, 23 May 2026).
          panel: {
            kind: 'logo-versions',
            intro: 'Our logo comes in two versions only.',
            versions: [
              { name: 'Primary Version', usage: 'Teal on beige or light backgrounds. Use the Primary version on all forms of communication.', background: 'light', logo: '/brand/suzlon-logo-teal.svg' },
              { name: 'Secondary Version', usage: 'White on Teal background. Use only in cases where the primary version absolutely cannot be used.', background: 'teal', logo: '/brand/suzlon-logo-white.svg' },
            ],
          },
        },
        {
          label: 'Placement & Backgrounds',
          keywords: 'colourway matrix, background, white logo, imagery, tints',
          media: ['On beige background', 'On tints 1', 'On tints 2', 'On imagery', 'Exceptional case'].map((f) => `The Suzlon Logo/Placement and Backgrounds/${f}.png`),
          intro: {
            paragraphs: [
              'Use the primary logo wherever possible, across beige, extended colours, and imagery. Move to the white logo only when the primary mark does not stand out clearly against the background, most often on darker images that cannot be adjusted. Clarity should always guide the choice.',
            ],
          },
          captionTag: '',
          captions: ['On Beige Background', 'On Tints', 'On Tints', 'On Imagery', 'Exceptional Case'],
        },
        {
          label: 'Logo Don’ts',
          keywords: 'misuse, incorrect',
          media: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `The Suzlon Logo/Logo Donts/Logo Donts ${n}.png`),
          // Brand book: "When using the logo, keep the below pointers in mind. Do not-" followed by each tile's text. Shown as the red "Don’t" tag + the tile's text.
          intro: { paragraphs: ['When using the logo, keep the below pointers in mind.'] },
          captions: [
            'add drop shadow or other effects to the logo.',
            'use the logo in gradients.',
            'apply colours other than the primary version.',
            'tilt or rotate the logo (exception - watermarks).',
            'break the logo in any formats.',
            'change the kerning of the logo.',
            'use the logo on images that create low contrast.', // brand book: "low contrast creating images" (rewording approved 2 Dec 2026)
            'place the logo on complex imagery.',
          ],
        },
        {
          label: 'Watermark',
          keywords: 'tilted logo, rotated logo, 45 degrees, letterhead, official documents, background logo',
          media: ['The Suzlon Logo/Watermark/Watermark.png'],
          // Text from 2.1.7 Watermark, 27 Apr 2026 brand guidelines draft (page 17).
          intro: {
            paragraphs: ['The tilted logo is reserved exclusively for watermark applications. It should be rotated to a 45° angle and rendered in its primary colour at 20% opacity.'],
          },
          captionTag: '',
          // Colour spec sits under the image as its label; "Use case - official documents." is set in the artwork.
          captions: ['Pantone 322C at 20% · HEX #C7E2E1 · RGB 199, 226, 225 · CMYK 21, 2, 11, 0'],
        },
      ],
    },
    {
      title: 'The Promise Line',
      description: 'The articulation of our commitment, designed to accompany and strengthen our visual communications.',
      download: hubPdf('The-Promise-Line', '2.2 MB'),
      items: [
        {
          label: 'Understanding the Promise',
          keywords: 'good energies that work, tagline, video, what we create, what we deliver',
          media: ['Promise/BrandPromise.mp4'],
          // Text from 2.2.1 Understanding the Promise, 27 Apr 2026 brand guidelines draft (page 25).
          intro: {
            paragraphs: [
              'This is our core promise. It shapes our decisions, our actions, and the way we serve those who rely on us.',
              'It’s the line we share with the world. Clear, confident, and focused on energy solutions that perform.',
            ],
            bullets: [
              'Good (what we create): Beneficial, for customers, communities, economies, and the environment, while infusing positive human energy into every project.',
              'Energies (what we deliver): Embodies the clean, renewable power we harness and scale.',
              'That Work (how we prove it): Delivering on demand, performing under pressure, and proving capability through consistent execution, shifting from promise to performance.',
            ],
          },
        },
        {
          label: 'Promise Lock-ups',
          keywords: 'tagline lockup, one tier, two tier, three tier, four tier',
          media: [],
          // Wording from the Brand Guidelines, section 2.2.2 Lock Up Version 1. Artwork is the supplied lock-up files, tightly cropped.
          panel: {
            kind: 'lockups',
            intro: 'The approved combinations. Treat them as fixed design units: use them exactly as defined, and don’t modify, reinterpret or recreate the colours or typography.',
            lockups: [
              { name: 'One tier', image: 'The Promise Line/Promise Lock-ups/2x/Promise Lock-ups 1.png' },
              { name: 'Two tier', image: 'The Promise Line/Promise Lock-ups/2x/Promise Lock-ups 2.png' },
              { name: 'Three tier', image: 'The Promise Line/Promise Lock-ups/2x/Promise Lock-ups 3.png' },
              { name: 'Four tier', image: 'The Promise Line/Promise Lock-ups/2x/Promise Lock-ups 4.png' },
            ],
          },
        },
        { label: 'Colour Applications', media: [1, 2, 3, 4].map((n) => `The Promise Line/Colour Applications/2x/Colour Applications ${n}.png`) },
        { label: 'Minimum Size', media: [1, 2, 3, 4].map((n) => `The Promise Line/Minimum Size/2x/Minimum Size ${n}.png`) },
        {
          label: 'Promise Line Don’ts',
          keywords: 'misuse',
          media: [1, 2, 3].flatMap((n) => ['left', 'right'].map((side) => `The Promise Line/Promise Line Don'ts/2x/Promise Line Don'ts ${n}.png#${side}`)),
          // Rule text from the guideline artwork; wording standardised to "promise line lock-up" (approved 27 Nov 2026).
          // Shown after the red "Don’t" tag, so "Do not" is dropped; rules 5–6 shortened to two lines (approved 2 Dec 2026).
          captions: [
            'change the colours of the promise line lock-up.',
            'alter or rotate the promise line lock-up.',
            'change the size ratios of the promise line lock-up.',
            'add shadow to the promise line lock-up.',
            'change the V2 promise line lock-up colours or recreate it in one colour.',
            'place the promise line lock-up on images where it’s hard to see.',
          ],
        },
      ],
    },
    {
      title: 'The Sum Design System',
      description: 'Our proprietary visual device that creates a distinctive, ownable look across all touchpoints.',
      download: hubPdf('The-Sum-Design-System', '3.1 MB'),
      items: [
        {
          label: 'Introducing the Sum',
          keywords: 'plus, device, graphic, energy lines',
          media: ['The Sum Design System/Applications/2x/Applications 1.png'],
          // Copy exactly as set in the guideline artwork.
          intro: {
            eyebrow: 'DESIGN DEVICE',
            title: 'An Introduction',
            paragraphs: [
              'Introducing the Sum, Suzlon’s design device symbolising collaboration, synergy, and forward movement. It anchors layouts, graphics, and messaging, creating a clear and consistent visual language that reflects the brand’s values.',
              'The Energy Lines, clean, and precise, flow from the tips of the Sum to the edges of the frame, highlighting precision and movement.',
            ],
          },
        },
        {
          label: 'Using the Lock-up',
          media: ['The Sum Design System/Applications/2x/Applications 2.png'],
          intro: {
            eyebrow: 'DESIGN DEVICE',
            title: 'Using the Lock-up',
            paragraphs: ['Ensure integrity and clarity across layouts, guiding correct scaling, proportion, and extension of Energy Lines so the Sum consistently reinforces the brand.'],
            bullets: ['Keep the original ratio (13:1)', 'Scale the Sum and Energy Lines together', 'Extend the Energy Lines only to fit the layout', 'Do not alter form, size, or colours'],
          },
        },
        {
          label: 'Minimum Size',
          media: ['The Sum Design System/Applications/2x/Applications 3.png'],
          intro: {
            eyebrow: 'DESIGN DEVICE',
            title: 'Minimum Size',
            paragraphs: [
              'We scale the Sum and Energy Lines lock-up in the same ratio.',
              'The minimum size in digital and print is 108px and 1.5 inch respectively.',
              'When going smaller, we use the exceptional lock-up shown below, with increased thickness of Energy Lines for visibility. This can be scaled down to 72 px and 1 inch.',
            ],
          },
        },
        {
          label: 'Applications',
          media: [4, 5, 6, 7].map((n) => `The Sum Design System/Applications/2x/Applications ${n}.png`),
          // One block per slide, copy exactly as set in the guideline artwork.
          intro: [
            { paragraphs: ['These are the contexts for using the Sum and its Energy Lines.', 'The Sum can appear on any solid background from the colour palette, as long as there is enough contrast for the Sum and the Energy Lines to remain clear. Avoid placing the Sum on backgrounds that match its own colours.'] },
            { paragraphs: ['The Energy Lines can flow between layers on photographic imagery and subtly interact with elements in the scene.', 'The contrast, visibility, and integrity of the Sum must always be maintained, regardless of the surface it appears on.'] },
            { paragraphs: ['The Energy Lines can flow between layers on photographic imagery and subtly interact with elements in the scene.', 'The contrast, visibility, and integrity of the Sum must always be maintained, regardless of the surface it appears on.'] },
            { paragraphs: ['The Sum can be used at any size, but its proportions and relationship with the Energy Lines must always be intact.', 'Photographic subjects and events may at occasions creatively interact with the Sum or the Energy Lines to enhance the composition.'] },
          ],
        },
        {
          label: 'Patterns & Expression',
          keywords: 'pattern',
          media: [1, 2, 3].map((n) => `The Sum Design System/Patterns & Expression/2x/Patterns & Expression ${n}.png`),
          intro: { paragraphs: ['While the Sum and Energy Lines offer many creative possibilities, they also present an opportunity to create patterns. These patterns denote meaning - an incline of growth, a direction of evolution. These are mostly to be used in social media and merchandise.'] },
        },
        {
          label: 'The Sum Don’ts',
          keywords: 'misuse',
          media: (
            [[1, 'a'], [1, 'b'], [2, 'a'], [2, 'b'], [3, 'a'], [3, 'b'], [4, 'a'], [4, 'b'], [4, 'c']] as const
          ).map(([n, side]) => `The Sum Design System/The Sum Don'ts/The Sum Don'ts ${n}.png#${side}`),
          // Rule text from the guideline artwork, with copy fixes approved 27 Nov 2026 (rules 1 and 9).
          // Shown after the red "Don’t" tag, so "Do not" is dropped; rules 5 and 9 shortened (approved 2 Dec 2026).
          captions: [
            'scale the device smaller than its defined minimum size.',
            'modify the Sum and Energy Lines ratio.',
            'change or swap the colours.',
            'rotate or alter angles of the device.',
            'separate the Sum from the Energy Lines or crop it out of the layout.',
            'distort or separate the device in any form.',
            'add shadow to the device.',
            'alter the device to a single colour.',
            'place the Sum where it’s hard to see or where it cuts through the subject.',
          ],
        },
      ],
    },
    {
      title: 'Colours of Good',
      description: 'The precise palette that gives our brand its distinctive warmth, energy, and reliable presence.',
      download: hubPdf('Colours-of-Good', '1.4 MB'),
      items: [
        {
          label: 'Primary Palette',
          keywords: 'colour palette, color palette, teal, yellow, beige, hex, rgb, cmyk, pantone, ever teal, prime yellow, humble beige',
          media: [],
          panel: { kind: 'palette', colours: primaryPalette },
        },
        {
          label: 'Secondary Palette',
          keywords: 'cyan, orange, green, electric cyan, sure orange, emergent green, hex, rgb, cmyk, pantone',
          media: [],
          panel: { kind: 'palette', colours: secondaryPalette },
        },
        {
          label: 'Colour Combinations',
          keywords: 'tints, shades, hex, rgb, cmyk, pantone',
          media: [],
          panel: { kind: 'tints', intro: 'Select a swatch to see its codes.', families: tintFamilies },
        },
        {
          label: 'Digital & Print Specs',
          keywords: 'hex, rgb, cmyk, pantone, codes, colour proportions, ratio, base colour, brand colour, accent colour, atl, btl, merchandise',
          media: [4, 5, 6].map((n) => `Colours of Good/2x/Colours of Good ${n}.png`),
          // Proportion bars drawn in HTML; labels and percentages exactly as set in the artwork.
          bars: [
            {
              title: 'Corporate ATL',
              set: 'Primary Colour',
              segments: [
                { label: 'Base Colour', pct: 70, colours: ['#F8F4E1'] },
                { label: 'Brand Colour', pct: 20, colours: ['#007078'] },
                { label: 'Accent Colour', pct: 10, colours: ['#FFC600'] },
              ],
            },
            {
              title: 'BTL & Merchandise',
              set: 'Set 1 - Primary Colour',
              segments: [
                { label: 'Base Colour', pct: 70, colours: ['#F8F4E1'] },
                { label: 'Brand Colour', pct: 20, colours: ['#007078'] },
                { label: 'Accent Colour', pct: 10, colours: ['#FFC600'] },
              ],
            },
            {
              set: 'Set 2 - Primary Colour + Secondary Colour',
              segments: [
                { label: 'Base Colour', pct: 50, colours: ['#F8F4E1'] },
                { label: 'Brand Colour', pct: 20, colours: ['#007078'] },
                { label: 'Accent', pct: 15, colours: ['#FFC600'] },
                { label: 'Secondary', pct: 15, colours: ['#0083C1', '#EE7623', '#61A60E'] },
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'Type with Clarity',
      description: 'Our typographic system designed for legibility, hierarchy, and a confident corporate voice.',
      download: hubPdf('Type-with-Clarity', '2.3 MB'),
      items: [
        {
          label: 'Primary Typeface',
          keywords: 'monda, font, typeface, weights, character set',
          media: [],
          // Copy exactly as set in the guideline artwork (Type with Clarity 1).
          panel: {
            kind: 'type-specimen',
            eyebrow: 'TYPE',
            title: 'Primary Typeface',
            paragraphs: [
              'Monda is a futuristic and dynamic typeface, designed with sharp geometry and unique letterforms that give it a distinct digital character. Available as a Google Font, it ensures seamless integration across web and digital platforms.',
              'With its bold, tech-inspired aesthetic, Monda reinforces Suzlon’s forward-looking identity and complements the brand’s visual language.',
            ],
            family: 'Monda',
            display: 'MONDA',
            weights: [{ label: 'Regular', weight: 400 }, { label: 'Medium', weight: 500 }, { label: 'Semi Bold', weight: 600 }, { label: 'Bold', weight: 700 }],
          },
          download: { kind: 'file', label: 'Download Monda', href: '/downloads/Monda-Font.zip', meta: 'ZIP · 600 KB · Open Font License' },
        },
        {
          label: 'Secondary Typeface',
          keywords: 'tahoma, font, system font, weights, character set',
          media: [],
          // Copy exactly as set in the guideline artwork (Type with Clarity 2).
          panel: {
            kind: 'type-specimen',
            eyebrow: 'TYPE',
            title: 'System Typeface',
            paragraphs: [
              'Tahoma is a clean and versatile typeface with simple, highly legible letterforms that ensure clarity across all applications. Available on most systems, it provides seamless consistency across digital and offline platforms.',
              'With its neutral, approachable design, Tahoma supports Suzlon’s communications and complements the brand’s primary typeface.',
            ],
            family: 'Tahoma',
            display: 'TAHOMA',
            weights: [{ label: 'Regular', weight: 400 }, { label: 'Bold', weight: 700 }],
            fontNote: 'Specimen shown in Tahoma where it is installed on your device; phones without Tahoma show a similar system font.',
          },
          note: 'Tahoma comes pre-installed on Windows, macOS and Microsoft Office. If it’s missing on your device, get it contact IT dept.',
          // Placeholder until Suzlon IT supplies a licensed copy (Microsoft does not allow Tahoma to be redistributed).
          // When the file arrives: save it as public/downloads/Tahoma-Font.zip and replace this block with
          // { kind: 'file', label: 'Download Tahoma', href: '/downloads/Tahoma-Font.zip', meta: 'ZIP · <size> · Licensed via Suzlon IT' }
          download: { kind: 'request', label: 'Request Tahoma files', href: requestMailto('Brand Centre: Tahoma font files'), meta: 'Licensed copy from Suzlon IT, coming soon' },
        },
        {
          label: 'Usage',
          keywords: 'type sizes, usage, platforms, print, ooh, television, digital, social, ppt, email, word',
          media: [],
          // Shows the Usage slide (Type with Clarity 3); copy exactly as set in the artwork.
          panel: {
            kind: 'type-usage',
            eyebrow: 'TYPE',
            title: 'Usage',
            paragraphs: ['Monda is our voice, everywhere. Tahoma steps in only when Monda isn’t loaded: PowerPoint decks, Outlook emails, internal docs.'],
            typefaces: ['Monda', 'Tahoma'],
            rows: [
              { platform: 'Print', use: 'Monda' },
              { platform: 'OOH', use: 'Monda' },
              { platform: 'Television', use: 'Monda' },
              { platform: 'Digital', use: 'Monda' },
              { platform: 'Social', use: 'Monda' },
              { platform: 'PPT', use: 'Tahoma' },
              { platform: 'E-mail', use: 'Tahoma' },
              { platform: 'Word', use: 'Tahoma' },
            ],
          },
        },
        {
          label: 'Hierarchy',
          keywords: 'web, screen, hierarchy, heading, sub-heading, body text, ascender height',
          media: [],
          // Shows the Hierarchy slide (Type with Clarity 4); copy exactly as set in the artwork.
          panel: {
            kind: 'type-hierarchy',
            eyebrow: 'TYPE',
            title: 'Hierarchy',
            paragraphs: ['This is how we make sure the right words land first – clearly, calmly, confidently.'],
            levels: [
              { label: 'Level 1 – HEADING', font: 'Monda Bold', weight: 700 },
              { label: 'Level 2 – Sub-Heading', font: 'Monda SemiBold & Medium', weight: 600 },
              { label: 'Level 3 – Body Text', font: 'Monda Regular', weight: 400 },
            ],
            image: 'Type with Clarity/2x/Type with Clarity 4.png',
            scale: [
              { label: 'Level 1', sub: '3x Ascender height', size: 3 },
              { label: 'Level 2', sub: '2x Ascender height', size: 2 },
              { label: 'Level 3', sub: '1x Ascender height', size: 1 }, // artwork reads "Level 2" (corrected 2 Dec 2026)
            ],
          },
        },
      ],
    },
  ],
  support: {
    heading: 'Need more help with these resources?',
    body: 'Feel free to reach out and one of our team members will get back to you as soon as possible.',
    cta: { label: 'Contact Corporate Communications team', href: requestMailto('Brand Centre: identity question') },
  },
};
