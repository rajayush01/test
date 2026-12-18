/**
 * The Good Expression. Source: test build (Nov 2026). Changes from the test build:
 *  - The three icon ZIPs return 404 on the test build: buttons now request the packs from the Brand team.
 *  - "Layout": 2.8.3 Grid Templates and 2.8.4 Templates from the 27 Apr 2026 brand guidelines draft (pages 77–78), added 2 Dec 2026.
 *  - Motion with Purpose PDF: section 2.6 (pages 53–63) of the same 27 Apr 2026 draft; the 23 May print version has no Motion pages.
 */
import type { ShowcasePage } from './types';
import { requestMailto, hubPdf } from './site';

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

const iconRequest = (pack: string) => ({ kind: 'request' as const, label: 'Request icon pack', href: requestMailto(`Brand Centre: ${pack} icon pack`), meta: 'Files being re-uploaded' });

export const expression: ShowcasePage = {
  path: '/the-good-expression',
  metaTitle: 'The Good Expression | Suzlon Brand Centre',
  hero: { title: 'The Good Expression', subtitle: 'Defining our look and feel: iconography, photography, motion, and layouts that flow.', image: 'the good expression.jpg' },
  hubs: [
    {
      title: 'Icons with Meaning',
      description: 'Our iconography system is designed to be functional, clear, and distinct, helping users navigate information effortlessly while reflecting our new-age identity.',
      download: hubPdf('Icons-with-Meaning', '489 KB'),
      items: [
        {
          label: 'Overview',
          keywords: 'icons, iconography, angles, rounded, sharp, cut',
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
          keywords: 'grid, 152 px, stroke, active area',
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
        { label: 'Single Tone Line Icons', keywords: 'line icon, outline', media: [], panel: iconSet(2, 'Single tone line icons'), download: iconRequest('single tone line') },
        { label: 'Dual Tone Line Icons', keywords: 'two colour icon, dual colour', media: [], panel: iconSet(3, 'Dual tone line icons'), download: iconRequest('dual tone line') },
        { label: 'Solid Icons', keywords: 'filled icon', media: [], panel: iconSet(4, 'Solid icons'), download: iconRequest('solid') },
      ],
    },
    {
      title: 'Images with Warmth',
      description: 'Our photography style captures the human element and the scale of our impact, focusing on authenticity, natural energy, and the communities we empower.',
      download: hubPdf('Images-with-Warmth', '6.3 MB'),
      items: [
        { label: 'Photography Style', keywords: 'photos, pictures, imagery, turbine photos', media: [1, 2, 3, 4].map((n) => `Images with Warmth/2x/Images with Warmth ${n}.png`) },
        {
          label: 'Composition Principles',
          keywords: 'scale reassurance, excitingly positive, outcomes in beta, expert confidence, photography principles',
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
          keywords: 'retouching, colour grading, people, leisure, on field, corporate, portraits, leadership, spaces, products, impact, csr',
          media: [
            ...[1, 2, 3, 4, 5].map((n) => `Images with Warmth/Selection & Editing Guidance/2x/Selection & Editing Guidance ${n}.png`),
            // Spaces, Products, Impact, CSR: 2.5.8–2.5.11 of the 27 Apr 2026 brand guidelines draft (pages 48–51), added 2 Dec 2026.
            ...['Spaces', 'Products', 'Impact', 'CSR'].map((n) => `Images with Warmth/Subjects/${n}.png`),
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
            // Text as set in the draft; lines without a full stop are kept as their own paragraph.
            {
              eyebrow: 'PHOTOGRAPHY',
              title: 'Spaces',
              paragraphs: [
                'Capture the scale and presence of sources and the making of energy in open landscapes and clean, organised indoor spaces',
                'Use wide frames, long shots, and low angles to emphasise height and monumentality. Maintain balanced compositions with clean lines and natural light.',
              ],
            },
            {
              eyebrow: 'PHOTOGRAPHY',
              title: 'Products',
              paragraphs: ['Highlight products with technical accuracy, detail, and sharp geometry. Use clean, distraction-free frames with natural daylight and crisp focus. Show form, function, materials, and finishes truthfully. Keep human presence minimal, only for context or scale. Use intentional angles like top, side, close-up, or three-quarter views.'],
            },
            {
              eyebrow: 'PHOTOGRAPHY',
              title: 'Impact',
              paragraphs: [
                'Capture real people in genuine, everyday environments using powered spaces. Highlight honest emotions and natural interactions.',
                'Use bright, natural light and clean, true-to-life colours',
                'Show the powered infrastructure clearly and the impact at all scales',
                'Keep compositions authentic, tidy, and unstaged.',
              ],
            },
            {
              eyebrow: 'PHOTOGRAPHY',
              title: 'CSR',
              paragraphs: ['Capture candid, unposed moments with subjects immersed in their activities. Show visible impact through learning, building or working. Emphasise confidence and capability. Maintain clean, dust-free and organised environments, avoiding cues of scarcity or distress. Use bright natural light with dimensional realism. Keep one clear primary subject (animate or inanimate) per image.'],
            },
          ],
        },
        {
          label: 'Image Don’ts',
          keywords: 'misuse, do and don’t, staged, cluttered, safety',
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
      description: 'Bringing our brand to life across digital touchpoints with motion that feels natural, energetic, and purposefully paced.',
      download: hubPdf('Motion-with-Purpose', '2.5 MB'),
      items: [
        { label: 'Motion Principles', keywords: 'animation, video', media: ['Motion/Motion Principles.mp4'] },
        {
          label: 'Pace & Behaviour', // UK spelling (3 Dec 2026); image folder keeps the brand book's 'Behavior'
          keywords: 'easing, timing, behavior',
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
          keywords: 'motion misuse',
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
      description: 'A structural grid system that ensures balance, guides the eye, and creates a consistent rhythm across all printed and digital brand communications.',
      download: hubPdf('Layouts-that-Flow', '2.4 MB'),
      items: [
        {
          label: 'Layout',
          keywords: 'templates, grid templates, poster, examples',
          media: ['Layouts that Flow/Layout/Grid Templates.png', 'Layouts that Flow/Layout/Templates.png'],
          // Same paragraph on both brand-book pages; text taken from 2.8.4 (2.8.3 has a stray space before the comma).
          intro: { paragraphs: ['Examples below illustrate all the design assets on the grid, demonstrating the Sum alongside imagery, typography, and the logo placement, creating a balanced, consistent visual language.'] },
          captionTag: '',
          captions: ['Grid Templates', 'Templates'],
        },
        {
          label: 'Grids',
          keywords: 'grid, columns, margins, 20 x 20',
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
          keywords: 'layout misuse, accent colour, secondary colours, multiple sums',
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
  ],
  support: {
    heading: 'Need more help with these resources?',
    body: 'Feel free to reach out and one of our team members will get back to you as soon as possible.',
    cta: { label: 'Contact Corporate Communications team', href: requestMailto('Brand Centre: expression question') },
  },
};
