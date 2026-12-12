/**
 * Mobile-only content for the left (media) side of eight Brand Centre hubs.
 *
 * Source: the newer build's content files (identity.ts / expression.ts), trimmed to what the left side shows:
 * labels, live-text panels, intro copy, captions and image lists. Right-side data (hub description, tab downloads,
 * notes, search keywords) is NOT here: the right side keeps using the existing hub data files.
 */
import { primaryPalette, secondaryPalette, tintFamilies } from '../../content/colours';
import type { ShowcaseItem } from '../../content/types';

export interface MobileHub {
  title: string;
  items: ShowcaseItem[];
}

// Icon names as labelled in the icon sheets, in Title Case (approved 27 Nov 2026) (same order as scripts/optimize-media.mjs ICON_NAMES).
const ICON_NAMES = [
  'Team', 'Employee', 'Product', 'Files', 'Document', 'Information', 'Training / Learning', 'Badge', 'Factory Site',
  'Office Building', 'Project', 'Sustainability', 'Turbine', 'HTL Turbine', 'Energy', 'Wind', 'Service Tools', 'Technician',
  'Transport', 'OMS', 'R&D', 'Globe', 'Solar Energy', 'Electricity', 'Collaboration', 'Statistics',
  'Empathy', 'Right Moment', 'Courage', 'Podcast', 'Full Stack Energy Solutions', 'Product Spare Parts',
];
const iconSlug = (s: string) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const iconSet = (sheet: number, title: string) => ({
  kind: 'icon-grid' as const,
  title,
  icons: ICON_NAMES.map((label) => ({ image: `Icons with Meaning/2x/Icon ${sheet}.png#${iconSlug(label)}`, label })),
});

export const mobileHubs: MobileHub[] = [
  {
    title: 'The Suzlon Logo',
    items: [
      {
        label: 'Logo',
        media: ['TGE logo.png'],
      },
      {
        label: 'Clear Space & Minimum Size',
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
        media: [],
        // 'logo' is a media key (the same artwork the desktop tab shows). Wording from the Brand Guidelines, section 2.1.2 Versions (IB_Suzlon_BrandGuidelines for Print, 23 May 2026).
        panel: {
          kind: 'logo-versions',
          intro: 'Our logo comes in two versions only.',
          versions: [
            { name: 'Primary Version', usage: 'Teal on beige or light backgrounds. Use the Primary version on all forms of communication.', background: 'light', logo: 'Colour Version 2.png' },
            { name: 'Secondary Version', usage: 'White on Teal background. Use only in cases where the primary version absolutely cannot be used.', background: 'teal', logo: 'Colour Version 1.png' },
          ],
        },
      },
      {
        label: 'Placement & Backgrounds',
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
    ],
  },
  {
    title: 'The Promise Line',
    items: [
      {
        label: 'Understanding the Promise',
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
    items: [
      {
        label: 'Introducing the Sum',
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
        media: [1, 2, 3].map((n) => `The Sum Design System/Patterns & Expression/2x/Patterns & Expression ${n}.png`),
        intro: { paragraphs: ['While the Sum and Energy Lines offer many creative possibilities, they also present an opportunity to create patterns. These patterns denote meaning - an incline of growth, a direction of evolution. These are mostly to be used in social media and merchandise.'] },
      },
      {
        label: 'The Sum Don’ts',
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
    items: [
      {
        label: 'Primary Palette',
        media: [],
        panel: { kind: 'palette', colours: primaryPalette },
      },
      {
        label: 'Secondary Palette',
        media: [],
        panel: { kind: 'palette', colours: secondaryPalette },
      },
      {
        label: 'Colour Combinations',
        media: [],
        panel: { kind: 'tints', intro: 'Select a swatch to see its codes.', families: tintFamilies },
      },
      {
        label: 'Digital & Print Specs',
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
    items: [
      {
        label: 'Primary Typeface',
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
      },
      {
        label: 'Secondary Typeface',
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
      },
      {
        label: 'Usage',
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
  {
    title: 'Icons with Meaning',
    items: [
      {
        label: 'Overview',
        media: [],
        // Notes from the artwork (Icon 1), note 3 wording approved 27 Nov 2026; numbered pins replace the leader-line labels.
        panel: {
          kind: 'annotated',
          image: 'Icons with Meaning/2x/Icon 1.png',
          notes: [
            { x: 19.9, y: 23.1, text: 'For angles less than 90 degrees, make them very slightly rounded.' },
            { x: 88, y: 19.1, text: 'Add the subtle cut language that connects the icons to the Suzlon design ecosystem.' },
            { x: 55, y: 93.5, text: 'For angles equal to or more than 90 degrees, keep them sharp.' },
          ],
        },
      },
      {
        label: 'Sizing',
        media: [],
        // Title and captions from the artwork (Icon 5); step 3 typo fixed 27 Nov 2026.
        panel: {
          kind: 'figure-grid',
          title: 'Creating icons using a Grid',
          figures: [
            { image: 'Icons with Meaning/2x/Icon 5.png#step-1', caption: 'Create a grid of 12 x 12' },
            { image: 'Icons with Meaning/2x/Icon 5.png#step-2', caption: 'Define the active area' },
            { image: 'Icons with Meaning/2x/Icon 5.png#step-3', caption: 'Create your icon using a 4 pt. stroke' },
          ],
        },
      },
      { label: 'Single Tone Line Icons', media: [], panel: iconSet(2, 'Single tone line icons') },
      { label: 'Dual Tone Line Icons', media: [], panel: iconSet(3, 'Dual tone line icons') },
      { label: 'Solid Icons', media: [], panel: iconSet(4, 'Solid icons') },
    ],
  },
  {
    title: 'Images with Warmth',
    items: [
      { label: 'Photography Style', media: [1, 2, 3, 4].map((n) => `Images with Warmth/2x/Images with Warmth ${n}.png`) },
      {
        label: 'Composition Principles',
        media: [],
        // Copy exactly as set in the artwork (Composition Principles 1-5). Card colours are the darker
        // shades from the palette so white text passes WCAG AA (the artwork uses lighter tints).
        panel: {
          kind: 'principles',
          principles: [
            {
              title: 'Scale Reassurance',
              colour: '#007078',
              means: 'Large-scale energy systems made to feel stable, composed, and dependable.',
              should: ['Show large-scale impact through wide shots and bold perspectives', 'Use strong angles and clear composition to emphasise scale and stability', 'Place people in context to communicate reliability'],
              feel: 'Big, grounded, dependable',
            },
            {
              title: 'Excitingly Positive',
              colour: '#00609C',
              means: 'Actively shaping a better future, not just solving problems.',
              should: ['Capture movement, light, and energy', 'Focus on people in action and forward-looking moments', 'Use dynamic framing and uplifting atmosphere'],
              feel: 'Optimistic, energising, progressive',
            },
            {
              title: 'Outcomes in Beta',
              colour: '#BC4700',
              means: 'Progress over perfection; outcomes that evolve and improve continuously.',
              should: ['Show progress, process, and work-in-motion', 'Favour real, current, in-the-field moments over polish', 'Highlight evolution and adaptability'],
              feel: 'Agile, current, future-ready',
            },
            {
              title: 'Expert Confidence',
              colour: '#40683C',
              means: 'Deep expertise expressed with clarity and restraint.',
              should: ['Use clean, precise, uncluttered compositions', 'Show experts, systems, and control with clarity', 'Avoid visual noise; let confidence come from restraint'],
              feel: 'Assured, authoritative, composed',
            },
          ],
        },
      },
      {
        label: 'Selection & Editing Guidance',
        media: [
          ...[1, 2, 3, 4, 5].map((n) => `Images with Warmth/Selection & Editing Guidance/2x/Selection & Editing Guidance ${n}.png`),
        ],
        // Copy from the artwork, one block per slide; punctuation fixes approved 27 Nov 2026.
        intro: [
          {
            eyebrow: 'PHOTOGRAPHY',
            title: 'People – At Leisure',
            paragraphs: [
              'Capture real people in natural, unposed moments – walking, talking, working, playing, or resting. Use bright, clean, energetic light with soft shadows for an optimistic mood. Frame open, uncluttered scenes in relatable, lived-in environments.',
              'Keep colours natural, clean, and true to life.',
            ],
          },
          {
            eyebrow: 'PHOTOGRAPHY',
            title: 'People – On Field',
            // The artwork's last sentence is cut off after "equipment" (flagged in README).
            paragraphs: ['Capture real working moments showing teamwork, collaboration, and engagement. Include scale with wide shots of sites, structures, or pathways, with correct safety gear. Use clear, natural light to show details and environment. Keep frames clean, colours accurate, and equipment'],
          },
          {
            eyebrow: 'PHOTOGRAPHY',
            title: 'People – Corporate',
            paragraphs: ['Capture natural, confident, and approachable people in real work environments. Keep backgrounds soft, clean, and distractions minimal. Focus on candid moments and interactions rather than posed shots. Maintain simple compositions and clean, neutral colours.'],
          },
          {
            eyebrow: 'PHOTOGRAPHY',
            title: 'People – Portraits',
            paragraphs: [
              'Capture people in comfortable, natural poses with authentic gestures. Maintain a professional yet easy-going environment with clean backgrounds. Encourage subtle, genuine expressions while avoiding forced or exaggerated poses.',
              'Focus on clarity, confidence, and approachability.',
            ],
          },
          {
            eyebrow: 'PHOTOGRAPHY',
            title: 'People – Leadership',
            paragraphs: ['Capture leaders in natural, composed moments that feel effortless, not stiff or performative. Use directional, dimensional lighting to create depth and quiet authority. Keep backgrounds clean, minimal and modern. Encourage subtle expressions and relaxed posture. Focus on presence and credibility over props or dramatic gestures. No boardroom clichés.'],
          },
        ],
      },
      {
        label: 'Image Don’ts',
        media: [],
        // Copy exactly as set in the artwork (Selection & Editing Guidance 6).
        panel: {
          kind: 'photo-donts',
          rules: [
            { title: 'Keep moments real.', text: 'Candid, unstaged scenes with natural expressions, warmth & collaboration in action.' },
            { title: 'Use natural, honest light.', text: 'Soft, clean lighting with clear compositions and minimal visual noise.' },
            { title: 'Show scale and impact clearly.', text: 'Make the outcome easy to read showing dynamism and monumentality, from natural forces to people, to machinery and environments.' },
            { title: 'Focus on clarity and purpose.', text: 'Keep shoots tidy, colours accurate, and angles intentional so every element supports the story.' },
            { title: 'Maintain visible safety and standards.', text: 'Show proper gear, protocols, and responsible environments whenever people or sites are involved.' },
          ],
          pairs: [
            { dont: { image: 'Images with Warmth/Selection & Editing Guidance/2x/Selection & Editing Guidance 6.png#dont-1', caption: 'Looks staged & artificial.' }, do: { image: 'Images with Warmth/Selection & Editing Guidance/2x/Selection & Editing Guidance 6.png#do-1', caption: 'Candid and naturally lit.' } },
            { dont: { image: 'Images with Warmth/Selection & Editing Guidance/2x/Selection & Editing Guidance 6.png#dont-2', caption: 'Cluttered, with stressed expression.' }, do: { image: 'Images with Warmth/Selection & Editing Guidance/2x/Selection & Editing Guidance 6.png#do-2', caption: 'Optimistic and real moments.' } },
            { dont: { image: 'Images with Warmth/Selection & Editing Guidance/2x/Selection & Editing Guidance 6.png#dont-3', caption: 'Product is not highlighted, with a boring angle.' }, do: { image: 'Images with Warmth/Selection & Editing Guidance/2x/Selection & Editing Guidance 6.png#do-3', caption: 'Dynamic angle shows grandeur and focuses on product.' } },
            { dont: { image: 'Images with Warmth/Selection & Editing Guidance/2x/Selection & Editing Guidance 6.png#dont-4', caption: 'Task at hand is not clear, and background takes too much focus.' }, do: { image: 'Images with Warmth/Selection & Editing Guidance/2x/Selection & Editing Guidance 6.png#do-4', caption: 'Task is clear and people with their expressions are highlighted.' } },
          ],
        },
      },
    ],
  },
  {
    title: 'Motion with Purpose',
    items: [
      { label: 'Motion Principles', media: ['Motion/Motion Principles.mp4'] },
      {
        label: 'Pace & Behaviour', // UK spelling (3 Dec 2026); image folder keeps the brand book's 'Behavior'
        media: [1, 2].flatMap((n) => (n === 1 ? ['a', 'b', 'c'] : ['d', 'e', 'f']).map((side) => `Motion with Purpose/Pace & Behavior/2x/Pace & Behavior ${n}.png#${side}`)),
        captionTag: '',
        // Captions from the artwork ("diagonaly" corrected to "diagonally", approved 2 Dec 2026); the last three are cut off in the artwork (flagged in README).
        captions: [
          'When Sum moves diagonally',
          'When Sum moves vertically',
          'When Sum moves horizontally',
          'The Energy Lines come together to form the',
          'We show multiplication by multiplying the Energy Lines and then creating the',
          'This creates patterns that denote a particular',
        ],
      },
      { label: 'Transitions', media: ['Motion/Transitions.mp4'] },
      {
        label: 'Don’ts',
        media: ['a', 'b', 'c', 'd', 'e', 'f'].map((side) => `Motion with Purpose/2x/Don'ts.png#${side}`),
        // Rule text from the guideline artwork; rules 3 and 6 corrected 27 Nov 2026.
        // Shown after the red "Don’t" tag, so "Do not" is dropped; rules 3–7 shortened (approved 2 Dec 2026). Rule 5 ends "edge to edge" (27 Apr draft, p61).
        captions: [
          'move the Sum and Energy Lines in a round motion.',
          'move them in a zig-zag or haphazard manner.',
          'let the Sum get cut off at the frame edge either at start or end – move it fully out or stop it before the edge.',
          'let the Sum cut across the main subject.',
          'let the Energy Lines break – they always run edge to edge.',
          'animate the Sum any other way – it only moves in a straight line.',
        ],
      },
    ],
  },
  {
    title: 'Layouts that Flow',
    items: [
      {
        label: 'Layout',
        media: ['Layouts that Flow/Layout/Grid Templates.png', 'Layouts that Flow/Layout/Templates.png'],
        // Same paragraph on both brand-book pages; text taken from 2.8.4 (2.8.3 has a stray space before the comma).
        intro: { paragraphs: ['Examples below illustrate all the design assets on the grid, demonstrating the Sum alongside imagery, typography, and the logo placement, creating a balanced, consistent visual language.'] },
        captionTag: '',
        captions: ['Grid Templates', 'Templates'],
      },
      {
        label: 'Grids',
        // Rules from 2.8.1 Grid, 27 Apr 2026 brand guidelines draft (page 75).
        intro: { paragraphs: ['For all communication layouts:'], bullets: ['Base structure must be a 20 × 20 grid.', 'Active area: 1-grid margin on all sides for clarity and breathing space.'] },
        // Grids 4 is a logo placement example: shown under Logo Placement only (approved 2 Dec 2026).
        media: [1, 2, 3].map((n) => `Layouts that Flow/Grids/2x/Grids ${n}.png`),
        captionTag: '',
        // Ratio labels from the artwork, left to right.
        captions: ['2:3 (left), 4:3 (right)', '3:4 (left), 1:1 (right)', '3:2 (left), 16:9 (right)'],
      },
      {
        label: 'Logo Placement',
        // Rules from 2.8.2 Logo Placement On Grid, 27 Apr 2026 brand guidelines draft (page 76).
        intro: {
          paragraphs: [
            'The Suzlon logo should be placed either on the top right or left of the layout grid.',
            'When placing the logo, it should not exceed more than one grid unit in height.',
            'Note: Clear space usage guideline to be applied for the logo in each grid ratio respectively.',
          ],
        },
        media: [4, 5, 6].map((n) => `Layouts that Flow/Grids/2x/Grids ${n}.png`),
        captionTag: '',
        captions: ['2:3 (left), 4:3 (right)', '3:4 (left), 1:1 (right)', '3:2 (left), 16:9 (right)'],
      },
      {
        label: 'Don’ts',
        media: [1, 2, 3].map((n) => `Layouts that Flow/Don'ts/2x/Donts ${n}.png#poster`),
        // Rule text from the guideline artwork, shown after the red "Don’t" tag ("Do not" dropped); rules 2–3 shortened (approved 2 Dec 2026).
        captions: [
          'use the accent colour in full bleed backgrounds.',
          'let secondary colours overpower the primary brand colours.',
          'place Sums randomly in corporate layouts unless they form a defined pattern.',
        ],
      },
    ],
  },
];
