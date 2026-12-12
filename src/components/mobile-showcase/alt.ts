/**
 * Alt text for the mobile panels.
 * Everything in content/alt.ts, plus the images only the mobile panels use: the Suzlon Logo placement and don'ts tiles,
 * the Motion "Pace & Behaviour" crops and the Layout template sheets (added in the newer build).
 */
import { alt as baseAlt } from '../../content/alt';
import type { MediaRef } from '../../content/types';

const extra: Record<MediaRef, string> = {
  'The Suzlon Logo/Placement and Backgrounds/On beige background.png': 'Teal Suzlon wordmark on a Humble Beige background',
  'The Suzlon Logo/Placement and Backgrounds/On tints 1.png': 'Teal Suzlon wordmark on a light blue tint background',
  'The Suzlon Logo/Placement and Backgrounds/On tints 2.png': 'Teal Suzlon wordmark on a light yellow tint background',
  'The Suzlon Logo/Placement and Backgrounds/On imagery.png': 'Teal Suzlon wordmark over a bright photo of a technician looking out at wind turbines',
  'The Suzlon Logo/Placement and Backgrounds/Exceptional case.png': 'White Suzlon wordmark over a dark blue photo of solar panels, the exceptional case for the white logo',
  'The Suzlon Logo/Logo Donts/Logo Donts 1.png': 'Incorrect example: the Suzlon wordmark with a drop shadow',
  'The Suzlon Logo/Logo Donts/Logo Donts 2.png': 'Incorrect example: the Suzlon wordmark filled with a grey-to-black gradient',
  'The Suzlon Logo/Logo Donts/Logo Donts 3.png': 'Incorrect example: the Suzlon wordmark in yellow',
  'The Suzlon Logo/Logo Donts/Logo Donts 4.png': 'Incorrect example: the Suzlon wordmark tilted at an angle over faded rotated copies',
  'The Suzlon Logo/Logo Donts/Logo Donts 5.png': 'Incorrect example: the Suzlon wordmark broken onto two lines, SUZ above LON',
  'The Suzlon Logo/Logo Donts/Logo Donts 6.png': 'Incorrect example: the Suzlon wordmark with the letters squeezed closer together',
  'The Suzlon Logo/Logo Donts/Logo Donts 7.png': 'Incorrect example: the teal Suzlon wordmark over a teal sea photo where it is hard to see',
  'The Suzlon Logo/Logo Donts/Logo Donts 8.png': 'Incorrect example: the Suzlon wordmark over a busy photo of engineers in hard hats beside turbine parts',
  'Motion with Purpose/Pace & Behavior/2x/Pace & Behavior 1.png#a': 'The Sum moving diagonally from the top left to the bottom right along its Energy Lines',
  'Motion with Purpose/Pace & Behavior/2x/Pace & Behavior 1.png#b': 'The Sum moving vertically from the top to the bottom along its Energy Lines',
  'Motion with Purpose/Pace & Behavior/2x/Pace & Behavior 1.png#c': 'The Sum moving horizontally from left to right along its Energy Lines',
  'Motion with Purpose/Pace & Behavior/2x/Pace & Behavior 2.png#d': 'A fading second Sum appears and its Energy Lines cross those of the first Sum',
  'Motion with Purpose/Pace & Behavior/2x/Pace & Behavior 2.png#e': 'The Energy Lines multiplied: a second full-colour Sum sits where the lines cross',
  'Motion with Purpose/Pace & Behavior/2x/Pace & Behavior 2.png#f': 'Three Sums joined by crossing Energy Lines, forming a diagonal pattern',
  'Layouts that Flow/Layout/grid-templates.webp': 'Six poster templates in 2:3, 3:4, 1:1, 4:3, 3:2 and 16:9, shown on the layout grid: Suzlon logo, the headline The world will only be as good as the energies that drive it, a photo of a mother and child at a laptop, and the Sum',
  'Layouts that Flow/Layout/templates.webp': 'The same six poster templates in 2:3, 3:4, 1:1, 4:3, 3:2 and 16:9 without the grid',
};

export const alt: Record<MediaRef, string> = { ...baseAlt, ...extra };
