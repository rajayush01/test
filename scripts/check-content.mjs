// Pre-build checks: every media path referenced in src/content exists in the media manifest,
// every /downloads/ file exists, and lists any TO BE FILLED markers (CI=true fails the build on them).
import { readFile, readdir, access } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const manifest = JSON.parse(await readFile(join(root, 'src/generated/media.json'), 'utf8'));
const contentDir = join(root, 'src/content');
let errors = 0;
const tbf = [];

// Expand the `[1, 2, 3].map((n) => \`...${n}...\`)` and Array.from({ length: N }) patterns used in content files.
function refs(src) {
  const out = [];
  for (const m of src.matchAll(/\[([\d,\s]+)\]\.map\(\(n\) => `([^`]+)`\)/g)) {
    for (const n of m[1].split(',').map((s) => s.trim())) out.push(m[2].replace('${n}', n));
  }
  for (const m of src.matchAll(/Array\.from\(\{ length: (\d+) \}, \(_, i\) => `([^`]+)`\)/g)) {
    for (let i = 0; i < +m[1]; i++) out.push(m[2].replace('${i + 1}', String(i + 1)));
  }
  for (const m of src.matchAll(/'([^'\n]+\.(?:png|jpe?g|webp|mp4))'/g)) out.push(m[1]);
  for (const m of src.matchAll(/"([^"\n]+\.(?:png|jpe?g|webp|mp4))"/g)) out.push(m[1]);
  return [...new Set(out)];
}

for (const f of await readdir(contentDir)) {
  if (!f.endsWith('.ts')) continue;
  // Ignore // comment lines (they may show example paths).
  const src = (await readFile(join(contentDir, f), 'utf8')).split('\n').filter((l) => !l.trim().startsWith('//')).join('\n');
  for (const r of refs(src)) {
    if (r.includes('${') || r.startsWith('/')) continue; // /downloads/... and /brand/... are checked below or served as-is
    if (!manifest[r]) { console.error(`✗ ${f}: media not found: ${r}`); errors++; }
  }
  for (const m of src.matchAll(/['"](\/downloads\/[^'"]+)['"]/g)) {
    try { await access(join(root, 'public', m[1])); } catch { console.error(`✗ ${f}: download not found: ${m[1]}`); errors++; }
  }
  // hubPdf('<Slug>', ...) → /downloads/Suzlon-Guidelines-<Slug>.pdf (see site.ts).
  for (const m of src.matchAll(/hubPdf\('([^']+)'/g)) {
    const file = `/downloads/Suzlon-Guidelines-${m[1]}.pdf`;
    try { await access(join(root, 'public', file)); } catch { console.error(`✗ ${f}: guideline PDF not found: ${file}`); errors++; }
  }
  for (const m of src.matchAll(/TBF\('([^']+)'\)/g)) tbf.push(`${f}: ${m[1]}`);
}

// Every guideline image (identity, expression, touchpoints) needs alt text in alt.ts.
const altSrc = await readFile(join(contentDir, 'alt.ts'), 'utf8');
for (const f of ['identity.ts', 'expression.ts', 'touchpoints.ts']) {
  for (const r of refs(await readFile(join(contentDir, f), 'utf8'))) {
    if (r.includes('${') || manifest[r]?.kind !== 'image' || /^(The Good Identity|the good expression|Good at Every Touchpoint)\.jpg$/.test(r)) continue;
    if (!altSrc.includes(`'${r}'`) && !altSrc.includes(`"${r}"`)) { console.error(`✗ ${f}: no alt text for ${r}`); errors++; }
  }
}

if (tbf.length) console.warn(`! ${tbf.length} TO BE FILLED marker(s):\n  ${tbf.join('\n  ')}`);
if (tbf.length && process.env.CI === 'true') errors++;
if (errors) { console.error(`Content check failed (${errors}).`); process.exit(1); }
console.log('✓ Content check passed: all media and downloads resolve.');
