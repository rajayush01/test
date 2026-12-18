// Converts the original files in images-source/ into web-ready files in public/media/
// and writes src/generated/media.json (original path -> optimised path + size).
// Images: WebP, max 2000px wide (1920px for photographs). Videos: H.264 at 1280px via ffmpeg
// (brew install ffmpeg), or copied unchanged if ffmpeg is not installed.
// Run after adding or replacing anything in images-source/:  npm run media
import { readdir, mkdir, writeFile, copyFile, stat } from 'node:fs/promises';
import { join, dirname, extname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { execFileSync } from 'node:child_process';

const hasFfmpeg = (() => { try { execFileSync('ffmpeg', ['-version'], { stdio: 'ignore' }); return true; } catch { return false; } })();

const root = fileURLToPath(new URL('..', import.meta.url));
const srcDir = join(root, 'images-source');
const outDir = join(root, 'public', 'media');
const skip = new Set(['_downloads', '_original-site', 'Font']);
// Files shown small on the page get a smaller maximum width (posters show at ~400px, voice covers at ~650px).
// Lock-up artwork is supplied on a large empty artboard with a small grey caption. For these files the caption
// is removed and the empty space trimmed, so the lock-up fills its frame. The lock-up itself is not altered.
const TIGHT_CROP = /^The Promise Line\/Promise Lock-ups\/2x\/Promise Lock-ups [1-4]\.png$/;
async function tightCrop(file) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    const [r, g, b, a] = [data[i], data[i + 1], data[i + 2], data[i + 3]];
    if (a > 0 && Math.abs(r - g) < 24 && Math.abs(g - b) < 24) data[i + 3] = 0; // grey caption pixels
  }
  const trimmed = await sharp(data, { raw: info }).trim({ threshold: 1 }).png().toBuffer();
  return sharp(trimmed);
}
// Colour Applications 1-3: the stacked lock-up sits small in a colour band on a large beige artboard.
// Crop to a window inside the band so the lock-up fills about half the width. The lock-up is not altered.
const CROP_BOX = Object.fromEntries([1, 2, 3].map((n) => [
  `The Promise Line/Colour Applications/2x/Colour Applications ${n}.png`,
  { left: 423, top: 247, width: 1740, height: 845 },
]));
// Promise line Minimum Size 1-4: the lock-up, measure line and size labels sit small on a large artboard.
// Same-size window (1180x737) centred on each slide's content: about 2x larger on screen, and all four keep the same scale.
Object.assign(CROP_BOX, Object.fromEntries([
  [1, 693, 321], [2, 649, 277], [3, 648, 334], [4, 691, 343],
].map(([n, left, top]) => [`The Promise Line/Minimum Size/2x/Minimum Size ${n}.png`, { left, top, width: 1180, height: 737 }])));
// Promise Line Don'ts 1-3: each slide holds two examples side by side with the rule set as text underneath.
// Split each slide into its two example panels and leave the rule text out; the site shows the rule as live text.
const SPLIT = {
  1: { left: { left: 143, top: 420, width: 1000, height: 600 }, right: { left: 1492, top: 492, width: 760, height: 475 } },
  2: { left: { left: 264, top: 447, width: 823, height: 514 }, right: { left: 1484, top: 464, width: 826, height: 516 } },
  3: { left: { left: 308, top: 454, width: 811, height: 507 }, right: { left: 1349, top: 378, width: 1143, height: 604 } },
};
const SPLIT_SRC = Object.fromEntries(Object.entries(SPLIT).map(([n, boxes]) => [`The Promise Line/Promise Line Don'ts/2x/Promise Line Don'ts ${n}.png`, boxes]));
// Sum Applications 1 ("Introducing the Sum"): the intro copy is shown on the site as live text.
// Clear the copy block (made transparent, not painted over) and crop to the Sum diagram.
const CLEAR_THEN_CROP = {
  'The Sum Design System/Applications/2x/Applications 1.png': { clear: { left: 100, top: 80, width: 1110, height: 560 }, crop: { left: 973, top: 205, width: 1588, height: 1203 } },
  // Colours of Good 6: the proportion bar overlaps the crop window; it is drawn in HTML on the site.
  'Colours of Good/2x/Colours of Good 6.png': { clear: { left: 77, top: 883, width: 1382, height: 397 }, crop: { left: 973, top: 186, width: 1517, height: 1046 } },
  'The Sum Design System/Applications/2x/Applications 2.png': { clear: { left: 100, top: 100, width: 1110, height: 520 }, crop: { left: 666, top: 0, width: 1895, height: 1441 } },
};
// Icons with Meaning 1 (overview): erase the three notes; the site shows them as numbered live text.
const ERASE = {
  'Icons with Meaning/2x/Icon 1.png': [
    { left: 330, top: 300, width: 360, height: 66 },
    { left: 2090, top: 230, width: 330, height: 90 },
    { left: 1250, top: 1312, width: 330, height: 70 },
  ],
};
async function erase(file, rects) {
  const holes = rects.map((r) => ({ input: { create: { width: r.width, height: r.height, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 1 } } }, left: r.left, top: r.top, blend: 'dest-out' }));
  return sharp(await sharp(file).ensureAlpha().composite(holes).png().toBuffer());
}
// Selection & Editing Guidance 6 (image don'ts): the eight example photos, each cut out on its own.
// The rules and captions are live text on the site.
const SEG6 = 'Images with Warmth/Selection & Editing Guidance/2x/Selection & Editing Guidance 6.png';
const SEG6_PANELS = [146, 428, 721, 1042].flatMap((top, i) => [
  { side: `dont-${i + 1}`, box: { left: 1108, top, width: 397, height: 227 } },
  { side: `do-${i + 1}`, box: { left: 2006, top, width: 398, height: 227 } },
]);
// Logo Clear Space: the rule text and the Preferred / Minimum legend are live text on the site (the legend is too small to read on a phone).
// Keep the logo diagram with its x, x/2 and "x = clear space" labels. Layouts that Flow Grids 1-6: keep only the grid examples;
// the ratio labels (2:3, 4:3 ...) are live captions. Windows measured on the 2000 px view and scaled (x1.28).
Object.assign(CROP_BOX, {
  'Logo clear space.png': { left: 120, top: 30, width: 2300, height: 910 },
  'Layouts that Flow/Grids/2x/Grids 2.png': { left: 163, top: 68, width: 2225, height: 1184 },
  'Layouts that Flow/Grids/2x/Grids 3.png': { left: 56, top: 324, width: 2441, height: 687 },
  'Layouts that Flow/Grids/2x/Grids 5.png': { left: 335, top: 155, width: 1972, height: 1047 },
  'Layouts that Flow/Grids/2x/Grids 6.png': { left: 70, top: 356, width: 2418, height: 709 },
});
// Grids 1 and 4: the "4:3" label sits inside the crop window (under the shorter grid), so it is cleared first.
Object.assign(CLEAR_THEN_CROP, {
  'Layouts that Flow/Grids/2x/Grids 1.png': { clear: { left: 1330, top: 819, width: 100, height: 64 }, crop: { left: 386, top: 68, width: 1916, height: 1200 } },
  'Layouts that Flow/Grids/2x/Grids 4.png': { clear: { left: 1320, top: 825, width: 100, height: 62 }, crop: { left: 436, top: 68, width: 1866, height: 1216 } },
});
// Icons with Meaning 5 (sizing): one image per step without its caption (captions are live text).
// Motion with Purpose, Pace & Behavior 1-2: three panels per slide, cut out one by one; the captions are live text.
const PACE = 'Motion with Purpose/Pace & Behavior/2x/Pace & Behavior';
const PACE_PANELS = (boxes) => boxes.map((box, i) => ({ side: 'abc'[i], box }));
const PANELS = {
  [SEG6]: SEG6_PANELS,
  [`${PACE} 1.png`]: PACE_PANELS([
    { left: 69, top: 255, width: 1221, height: 1563 }, { left: 1313, top: 263, width: 1221, height: 1557 }, { left: 2559, top: 263, width: 1219, height: 1555 },
  ]),
  [`${PACE} 2.png`]: PACE_PANELS([
    { left: 29, top: 263, width: 1221, height: 1557 }, { left: 1309, top: 263, width: 1221, height: 1557 }, { left: 2590, top: 263, width: 1221, height: 1557 },
  ]).map((p, i) => ({ ...p, side: 'def'[i] })),
  'Icons with Meaning/2x/Icon 5.png': [
    { side: 'step-1', box: { left: 77, top: 346, width: 780, height: 680 } },
    { side: 'step-2', box: { left: 1057, top: 465, width: 560, height: 560 } },
    { side: 'step-3', box: { left: 1884, top: 465, width: 560, height: 560 } },
  ],
};
// Sum Applications 3-7 and Patterns & Expression 1-3: the guideline copy is shown on the site as live text.
// Crop each slide to its examples so the copy is left out (labels that belong to a diagram stay in).
Object.assign(CROP_BOX, {
  // Type with Clarity 4: keep only the sample layout; the levels, copy and size ratios are live text on the site.
  'Type with Clarity/2x/Type with Clarity 4.png': { left: 1066, top: 292, width: 1378, height: 624 },
  // Selection & Editing Guidance 1-5: keep the photo collage; the copy is live text on the site.
  'Images with Warmth/Selection & Editing Guidance/2x/Selection & Editing Guidance 1.png': { left: 810, top: 123, width: 1701, height: 1176 },
  'Images with Warmth/Selection & Editing Guidance/2x/Selection & Editing Guidance 2.png': { left: 701, top: 118, width: 1741, height: 1190 },
  'Images with Warmth/Selection & Editing Guidance/2x/Selection & Editing Guidance 3.png': { left: 740, top: 118, width: 1715, height: 1174 },
  'Images with Warmth/Selection & Editing Guidance/2x/Selection & Editing Guidance 4.png': { left: 791, top: 67, width: 1717, height: 1307 },
  'Images with Warmth/Selection & Editing Guidance/2x/Selection & Editing Guidance 5.png': { left: 672, top: 77, width: 1824, height: 1284 },
  // Colours of Good 4-5: proportion bars are drawn in HTML on the site; keep only the example artwork.
  'Colours of Good/2x/Colours of Good 4.png': { left: 1350, top: 75, width: 980, height: 1300 },
  'Colours of Good/2x/Colours of Good 5.png': { left: 1306, top: 84, width: 1143, height: 1307 },
  'The Sum Design System/Applications/2x/Applications 3.png': { left: 1011, top: 115, width: 1421, height: 1139 },
  'The Sum Design System/Applications/2x/Applications 4.png': { left: 538, top: 320, width: 1452, height: 1018 },
  'The Sum Design System/Applications/2x/Applications 5.png': { left: 557, top: 32, width: 1971, height: 1370 },
  'The Sum Design System/Applications/2x/Applications 6.png': { left: 550, top: 320, width: 1460, height: 1018 },
  'The Sum Design System/Applications/2x/Applications 7.png': { left: 576, top: 356, width: 1408, height: 979 },
  ...Object.fromEntries([1, 2, 3].map((n) => [`The Sum Design System/Patterns & Expression/2x/Patterns & Expression ${n}.png`, { left: 1299, top: 74, width: 1040, height: 1298 }])),
});
async function clearThenCrop(file, { clear, crop }) {
  const hole = await sharp({ create: { width: clear.width, height: clear.height, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 1 } } }).png().toBuffer();
  const cleared = await sharp(file).ensureAlpha().composite([{ input: hole, left: clear.left, top: clear.top, blend: 'dest-out' }]).png().toBuffer();
  return sharp(await sharp(cleared).extract(crop).png().toBuffer());
}
// The Sum Don'ts 1-4: each slide holds 2-3 examples with the rule set as text inside each panel.
// Cut each example into its own image, leaving out the rule text (shown on the site as live text),
// the panel border and the grey X marker. Where the text sits beside the artwork it is painted over
// with the panel's own background (or erased where it is transparent). Coordinates are measured on a 2000 px-wide view (x1.28 = source px).
const S = (r) => Object.fromEntries(Object.entries(r).map(([k, v]) => [k, Math.round(v * 1.28)]));
const xMark = (left, top) => ({ rect: { left, top, width: 40, height: 40 }, sample: [left + 50, top + 20] });
const SUM_DONTS = {
  1: [
    { side: 'a', crop: { left: 68, top: 360, width: 929, height: 345 }, paint: [xMark(66, 358)] },
    { side: 'b', crop: { left: 1001, top: 360, width: 930, height: 320 }, paint: [xMark(999, 358)] },
  ],
  2: [
    { side: 'a', crop: { left: 68, top: 360, width: 929, height: 348 }, paint: [xMark(66, 358)] },
    { side: 'b', crop: { left: 1001, top: 360, width: 930, height: 352 }, paint: [xMark(999, 358)] },
  ],
  3: [
    { side: 'a', crop: { left: 68, top: 360, width: 929, height: 404 }, paint: [xMark(66, 358), { rect: { left: 75, top: 640, width: 370, height: 112 }, sample: [455, 600] }] },
    { side: 'b', crop: { left: 1001, top: 360, width: 930, height: 352 }, paint: [xMark(999, 358)] },
  ],
  4: [
    { side: 'a', crop: { left: 68, top: 157, width: 929, height: 403 }, paint: [xMark(66, 155), { rect: { left: 80, top: 505, width: 415, height: 43 }, sample: [74, 526] }] },
    { side: 'b', crop: { left: 1001, top: 157, width: 930, height: 343 }, paint: [{ rect: { left: 999, top: 155, width: 40, height: 40 }, sample: [1100, 200] }] },
    { side: 'c', crop: { left: 534, top: 600, width: 930, height: 290 }, paint: [] },
  ],
};
const SUM_DONTS_SRC = Object.fromEntries(Object.entries(SUM_DONTS).map(([n, panels]) => [`The Sum Design System/The Sum Don'ts/The Sum Don'ts ${n}.png`, panels]));
// Motion with Purpose Don'ts: six examples in a 3 x 2 grid, same treatment as The Sum Don'ts.
SUM_DONTS_SRC["Motion with Purpose/2x/Don'ts.png"] = [
  { side: 'a', crop: { left: 98, top: 60, width: 601, height: 384 }, paint: [xMark(96, 58)] },
  { side: 'b', crop: { left: 703, top: 60, width: 601, height: 384 }, paint: [xMark(701, 58)] },
  { side: 'c', crop: { left: 1308, top: 60, width: 601, height: 384 }, paint: [xMark(1306, 58)] },
  { side: 'd', crop: { left: 98, top: 636, width: 601, height: 359 }, paint: [] },
  { side: 'e', crop: { left: 703, top: 612, width: 601, height: 383 }, paint: [xMark(701, 610)] },
  { side: 'f', crop: { left: 1308, top: 612, width: 601, height: 383 }, paint: [xMark(1306, 610)] },
];
// Layouts that Flow Don'ts 1-3: one poster per slide; crop to the poster and paint out the X marker.
// These sources are 3840 px wide, so the 2000 px-view coordinates are scaled by 1.5 to fit the x1.28 helper.
for (const [n, left] of [[1, 1017], [2, 1005], [3, 1017]]) {
  SUM_DONTS_SRC[`Layouts that Flow/Don'ts/2x/Donts ${n}.png`] = [
    { side: 'poster', crop: { left: left + 1, top: 66, width: 964, height: 1448 }, paint: [xMark(left, 64)] },
  ];
}
async function sumDontPanel(file, { crop, paint }) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const layers = [];
  for (const { rect, sample } of paint) {
    const [sx, sy] = sample.map((v) => Math.round(v * 1.28));
    const i = (sy * info.width + sx) * 4;
    const r = S(rect);
    // Transparent background: erase the area. Opaque background: paint it in that colour.
    const clear = data[i + 3] < 128;
    layers.push({ input: { create: { width: r.width, height: r.height, channels: 4, background: clear ? { r: 0, g: 0, b: 0, alpha: 1 } : { r: data[i], g: data[i + 1], b: data[i + 2], alpha: 1 } } }, left: r.left, top: r.top, blend: clear ? 'dest-out' : 'over' });
  }
  const painted = await sharp(file).ensureAlpha().composite(layers).png().toBuffer();
  return sharp(await sharp(painted).extract(S(crop)).png().toBuffer());
}
// Icons with Meaning 2-4 (icon sheets): cut every icon into its own square tile so the site can show
// the names as live text in a grid that reflows on phones. Icons are found automatically: rows of ink
// taller than 100 px are icon rows (label rows are ~24 px); within a row, ink runs closer than 45 px merge.
const ICON_SHEETS = new Set([2, 3, 4].map((n) => `Icons with Meaning/2x/Icon ${n}.png`));
export const ICON_NAMES = [
  'Team', 'Employee', 'Product', 'Files', 'Document', 'Information', 'Training / Learning', 'Badge', 'Factory Site',
  'Office Building', 'Project', 'Sustainability', 'Turbine', 'HTL Turbine', 'Energy', 'Wind', 'Service Tools', 'Technician',
  'Transport', 'OMS', 'R&D', 'Globe', 'Solar Energy', 'Electricity', 'Collaboration', 'Statistics',
  'Empathy', 'Right Moment', 'Courage', 'Podcast', 'Full Stack Energy Solutions', 'Product Spare Parts',
];
async function iconBoxes(file) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height;
  const ink = (x, y) => { const i = (y * W + x) * 4; return data[i + 3] > 60 && (data[i] < 200 || data[i + 1] < 200 || data[i + 2] < 200); };
  const bands = []; let inb = false, s = 0;
  for (let y = 200; y < H; y++) {
    let c = 0; for (let x = 0; x < W; x += 2) if (ink(x, y)) c++;
    if (c > 0 && !inb) { inb = true; s = y; }
    if (c === 0 && inb) { inb = false; if (y - s > 100) bands.push([s, y]); }
  }
  const boxes = [];
  for (const [y0, y1] of bands) {
    const cols = []; let ic = false, cs = 0, last = -1e9;
    for (let x = 0; x < W; x++) {
      let has = false; for (let y = y0; y < y1; y++) if (ink(x, y)) { has = true; break; }
      if (has) { if (!ic) { if (cols.length && x - last < 45) cs = cols.pop()[0]; else cs = x; ic = true; } last = x; }
      else if (ic) { ic = false; cols.push([cs, last]); }
    }
    if (ic) cols.push([cs, last]);
    for (const [x0, x1] of cols) {
      let a = 1e9, b = 0;
      for (let y = y0; y < y1; y++) for (let x = x0; x <= x1; x++) if (ink(x, y)) { a = Math.min(a, y); b = Math.max(b, y); }
      // Tight box plus 12 px (labels sit 20+ px below the icon row); the tile is squared up when resized.
      const left = Math.max(0, x0 - 12), top = Math.max(0, a - 12);
      boxes.push({ left, top, width: Math.min(x1 - x0 + 24, W - left), height: Math.min(b - a + 24, H - top) });
    }
  }
  if (boxes.length !== ICON_NAMES.length) throw new Error(`${file}: found ${boxes.length} icons, expected ${ICON_NAMES.length}`);
  return boxes;
}
const MAX_WIDTH = {
  ...Object.fromEntries(['Courage', 'Empathy', 'Making it happen', 'care', 'boldly', 'One', 'Real', 'WorkWithTheBest', 'SetNoLimits', 'ShapeTheNewWorldTogether', 'LeadByLearning'].map((n) => [`${n}.jpg`, 900])),
  'Main Banner - Copy.jpg': 1300,
  'WorkWithTheBest - Copy.jpg': 1300,
};

const slug = (s) => s.toLowerCase().replace(/&/g, 'and').replace(/'/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.') || skip.has(e.name)) continue;
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

const manifest = {};
let before = 0, after = 0;
for (const file of await walk(srcDir)) {
  const rel = relative(srcDir, file).split('\\').join('/');
  const ext = extname(file).toLowerCase();
  const segs = rel.slice(0, -ext.length).split('/').filter((s) => s !== '2x').map(slug);
  const base = segs.join('/');
  const size = (await stat(file)).size;
  if (['.png', '.jpg', '.jpeg', '.webp'].includes(ext)) {
    const target = join(outDir, base + '.webp');
    await mkdir(dirname(target), { recursive: true });
    const isPhoto = ext !== '.png';
    if (ICON_SHEETS.has(rel)) {
      const boxes = await iconBoxes(file);
      for (const [i, box] of boxes.entries()) {
        const name = slug(ICON_NAMES[i]);
        const t = join(outDir, `${base}/${name}.webp`);
        await mkdir(dirname(t), { recursive: true });
        const clear = { r: 0, g: 0, b: 0, alpha: 0 };
        const tile = await sharp(file).extract(box).resize({ width: 208, height: 208, fit: 'contain', background: clear }).png().toBuffer();
        const info = await sharp(tile).extend({ top: 16, bottom: 16, left: 16, right: 16, background: clear }).webp({ quality: 86 }).toFile(t);
        manifest[`${rel}#${name}`] = { src: `/media/${base}/${name}.webp`, w: info.width, h: info.height, kind: 'image' };
        after += info.size;
      }
      before += size;
      continue;
    }
    if (PANELS[rel]) {
      for (const { side, box } of PANELS[rel]) {
        const t = join(outDir, `${base}-${side}.webp`);
        const info = await sharp(file).extract(box).resize({ width: 900, withoutEnlargement: true }).webp({ quality: 84 }).toFile(t);
        manifest[`${rel}#${side}`] = { src: `/media/${base}-${side}.webp`, w: info.width, h: info.height, kind: 'image' };
        after += info.size;
      }
      before += size;
      continue;
    }
    if (SUM_DONTS_SRC[rel]) {
      for (const panel of SUM_DONTS_SRC[rel]) {
        const t = join(outDir, `${base}-${panel.side}.webp`);
        const info = await (await sumDontPanel(file, panel)).resize({ width: 1400, withoutEnlargement: true }).webp({ quality: 82 }).toFile(t);
        manifest[`${rel}#${panel.side}`] = { src: `/media/${base}-${panel.side}.webp`, w: info.width, h: info.height, kind: 'image' };
        after += info.size;
      }
      before += size;
      continue;
    }
    if (SPLIT_SRC[rel]) {
      for (const [side, box] of Object.entries(SPLIT_SRC[rel])) {
        const t = join(outDir, `${base}-${side}.webp`);
        const info = await sharp(file).flatten({ background: '#ffffff' }).extract(box).resize({ width: Math.min(box.width, 1400), withoutEnlargement: true }).webp({ quality: 82 }).toFile(t);
        manifest[`${rel}#${side}`] = { src: `/media/${base}-${side}.webp`, w: info.width, h: info.height, kind: 'image' };
        after += info.size;
      }
      before += size;
      continue;
    }
    const img = ERASE[rel] ? await erase(file, ERASE[rel]) : CLEAR_THEN_CROP[rel] ? await clearThenCrop(file, CLEAR_THEN_CROP[rel]) : TIGHT_CROP.test(rel) ? await tightCrop(file) : CROP_BOX[rel] ? sharp(await sharp(file).extract(CROP_BOX[rel]).png().toBuffer()) : sharp(file).rotate();
    const meta = await img.metadata();
    // Lock-ups keep their full width so all four stay at the same scale (letter heights match).
    const maxW = TIGHT_CROP.test(rel) ? 2600 : MAX_WIDTH[rel] ?? (isPhoto ? 1920 : 2000);
    const info = await img
      .resize({ width: Math.min(meta.width ?? maxW, maxW), withoutEnlargement: true })
      .webp({ quality: isPhoto ? 78 : 82 })
      .toFile(target);
    manifest[rel] = { src: '/media/' + base + '.webp', w: info.width, h: info.height, kind: 'image' };
    before += size; after += info.size;
  } else if (['.mp4', '.webm'].includes(ext)) {
    const target = join(outDir, base + ext);
    await mkdir(dirname(target), { recursive: true });
    if (hasFfmpeg) {
      // H.264, max 1280px wide, web-optimised. Guideline loops play muted (no audio track); gallery films keep their sound.
      execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', file, '-vf', "scale='min(1280,iw)':-2", '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '28', ...(rel.startsWith('Gallery/') ? ['-c:a', 'aac', '-b:a', '128k'] : ['-an']), '-movflags', '+faststart', target]);
    } else {
      await copyFile(file, target);
    }
    manifest[rel] = { src: '/media/' + base + ext, kind: 'video' };
    before += size; after += (await stat(target)).size;
  }
}
await writeFile(join(root, 'src', 'generated', 'media.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log(`Media: ${Object.keys(manifest).length} files, ${(before / 1048576).toFixed(1)} MB -> ${(after / 1048576).toFixed(1)} MB`);
