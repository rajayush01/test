// Builds ../html: one prerendered .html per route + style.css + app.js + all assets (no framework).
import { createServer } from 'vite';
import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const out = path.join(root, 'html');
const here = path.join(root, 'html-build');

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

// Assets
for (const d of ['media', 'brand', 'downloads', 'fonts']) fs.cpSync(path.join(root, 'public', d), path.join(out, d), { recursive: true });
for (const f of ['favicon.ico', 'favicon.svg', 'favicon-96x96.png', 'apple-touch-icon.png']) fs.copyFileSync(path.join(root, 'public', f), path.join(out, f));

// CSS (tokens + global + export additions), font URLs made relative
const css = ['src/styles/suzlon-tokens.css', 'src/styles/global.css', 'html-build/extra.css']
  .map((f) => fs.readFileSync(path.join(root, f), 'utf8')).join('\n')
  .replaceAll("url('/fonts/", "url('fonts/");
fs.writeFileSync(path.join(out, 'style.css'), css);

// JS (plain script bundle, no React)
await build({
  entryPoints: [path.join(here, 'client.ts')], bundle: true, minify: true, format: 'iife', target: 'es2020',
  outfile: path.join(out, 'app.js'), define: { 'import.meta.env.DEV': 'false' }, logLevel: 'error',
});

// Pages
const vite = await createServer({ root, appType: 'custom', server: { middlewareMode: true }, logLevel: 'error' });
const { pages, renderBody } = await vite.ssrLoadModule('/html-build/render.tsx');
const routes = new Map(pages.map((p) => [p.route, p.file]));

const rewrite = (html) => html
  .replace(/(href|src|poster)="\/(?!\/)([^"]*)"/g, (_, attr, rest) => {
    const m = `/${rest}`.match(/^([^?#]*)(.*)$/);
    if (routes.has(m[1])) return `${attr}="${routes.get(m[1])}${m[2]}"`;
    return `${attr}="${rest}"`;
  })
  .replace(/url\(&quot;\/([^&]*)&quot;\)/g, 'url(&quot;$1&quot;)');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
for (const p of pages) {
  const body = rewrite(renderBody(p));
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="description" content="Suzlon Brand Centre: logos, templates, colours, type, photography and brand guidance for Suzlon Energy teams and partners.">
<meta name="robots" content="noindex, nofollow">
<link rel="icon" href="favicon.ico" sizes="any">
<link rel="icon" type="image/svg+xml" href="favicon.svg">
<link rel="icon" type="image/png" sizes="96x96" href="favicon-96x96.png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<title>${esc(p.title)}</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
${body}
<script src="app.js" defer></script>
</body>
</html>
`;
  fs.writeFileSync(path.join(out, p.file), html);
}
await vite.close();
console.log(`HTML export: ${pages.length} pages -> ${out}`);
