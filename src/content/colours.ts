// Brand colour values, transcribed exactly as printed in the Colours of Good artwork
// (images-source/Colours of Good/2x/Colours of Good 1-3.png). Unusual formatting is kept on purpose
// until the brand team confirms it (see README, Still open).

export interface Colour {
  /** Swatch label: colour name, Pantone reference or tint step. */
  name: string;
  pantone?: string;
  hex: string;
  rgb: string;
  cmyk: string;
  /** Extra note printed with the swatch (e.g. Humble Beige is Pantone 614C at 25%). */
  note?: string;
}

export const primaryPalette: Colour[] = [
  { name: 'Ever Teal', pantone: 'Pantone 322C', hex: '#007078', rgb: '0, 112, 120', cmyk: '100, 35, 50, 13' },
  { name: 'Prime Yellow', pantone: 'Pantone 7548C', hex: '#FFC600', rgb: '255, 198, 0', cmyk: '0, 22, 100, 0' },
  { name: 'Humble Beige', pantone: 'Pantone 614C', note: '25%', hex: '#F8F4E1', rgb: '248, 244, 225', cmyk: '2, 2, 12, 0' },
];

export const secondaryPalette: Colour[] = [
  { name: 'Electric Cyan', pantone: 'Pantone 7460C', hex: '#0083C1', rgb: '0, 131, 193', cmyk: '100, 33, 14, 0' },
  { name: 'Sure Orange', pantone: 'Pantone 158C', hex: '#EE7623', rgb: '238, 118, 35', cmyk: '3, 66, 99, 0' },
  { name: 'Emergent Green', pantone: 'Pantone 369C', hex: '#61A60E', rgb: '97, 166, 14', cmyk: '67, 12, 100, 1' },
];

export interface ColourFamily {
  name: string;
  steps: (Colour & { step: string })[];
}

const s = (step: string, hex: string, rgb: string, cmyk: string, pantone?: string) => ({ step, name: pantone ?? step, pantone, hex, rgb, cmyk });

export const tintFamilies: ColourFamily[] = [
  {
    name: 'Ever Teal',
    steps: [
      s('100%', '#007078', '0, 112, 120', '100, 35, 50, 13', 'Pantone 322C'),
      s('90%', '#007E85', '0, 126, 133', '87, 31, 43, 11'),
      s('80%', '#178C92', '23, 140, 146', '80, 22, 38, 10'),
      s('70%', '#119CA1', '17, 156, 161', '80, 20, 38, 0'),
      s('60%', '#4AA9A9', '74, 169, 169', '69, 14, 36, 0'),
      s('50%', '#6DB7B7', '109, 183, 183', '57, 10, 29, 0'),
      s('40%', '#8CC4C5', '140, 196, 197', '45, 7, 23, 0'),
      s('30%', '#ACD1D2', '172, 209, 210', '32, 6, 16, 0'),
      s('20%', '#C7E2E1', '199, 226, 225', '21, 2, 11, 0'),
    ],
  },
  {
    name: 'Prime Yellow',
    steps: [
      s('100%', '#FFC600', '255, 198, 0', '0, 22, 100, 0', 'Pantone 7548C'),
      s('90%', '#FFCC00', '255, 204, 00', '0, 19, 100, 0'),
      s('80%', '#FFD123', '255, 209, 35', '0, 18, 91, 0'),
      s('70%', '#FFD74C', '255, 215, 76', '0, 16, 79, 0'),
      s('60%', '#FFDC68', '255, 220, 104', '0, 14, 68, 0'),
      s('50%', '#FFE182', '255, 225, 130', '0, 12, 56, 0'),
      s('40%', '#FFE79C', '255, 231, 156', '0, 9, 44, 0'),
      s('30%', '#FFEDB4', '255, 237, 180', '0, 9, 44, 0'),
      s('20%', '#FFF2CD', '255, 242, 205', '0, 4, 21, 0'),
    ],
  },
  {
    name: 'Electric Cyan',
    steps: [
      s('100%', '#004987', '0, 73, 135', '100, 72, 27, 12', 'Pantone 301C'),
      s('100%', '#00609C', '0, 96, 156', '100, 58, 21, 4', 'Pantone 3015C'),
      s('100%', '#0083C1', '0, 131, 193', '100, 33, 14, 0', 'Pantone 7460C'),
      s('70%', '#00A8D4', '0, 168, 212', '78, 12, 8, 0'),
      s('50%', '#69C0E0', '105, 192, 224', '54,6, 6, 0'),
      s('20%', '#C7E5F2', '199, 229, 242', '20, 1, 2, 0'),
    ],
  },
  {
    name: 'Sure Orange',
    steps: [
      s('100%', '#BC4700', '188, 71, 0', '19, 83, 100, 10', 'Pantone 1525C'),
      s('100%', '#D15E14', '209, 94, 20', '13, 75, 100, 3', 'Pantone 159C'),
      s('100%', '#EE7623', '238, 118, 35', '3, 66, 99, 0', 'Pantone 158C'),
      s('70%', '#FA9F67', '250, 159, 103', '0, 45, 64, 0'),
      s('50%', '#FFBA90', '255, 186, 144', '0, 32, 43, 0'),
      s('20%', '#FFE3D1', '255, 227, 209', '0, 12, 14, 0'),
    ],
  },
  {
    name: 'Emergent Green',
    steps: [
      s('100%', '#40683C', '64, 106, 55', '75, 32, 95, 19', 'Pantone 7742C'),
      s('100%', '#4A8B2C', '74, 139, 44', '75, 24, 100, 9', 'Pantone 363C'),
      s('100%', '#61A60E', '97, 166, 14', '67, 12, 100, 1', 'Pantone 369C'),
      s('70%', '#94C163', '148, 193, 99', '47,5, 80, 0'),
      s('50%', '#B2D28E', '178, 210, 142', '32, 3, 57, 0'),
      s('20%', '#E0ECD1', '224, 236, 209', '12, 1, 21, 0'),
    ],
  },
];
