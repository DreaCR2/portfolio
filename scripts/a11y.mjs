// `npm run a11y`: checks every built page for accessibility problems (WCAG 2.1 AA).
// It serves the built site from dist/, then opens each page in a headless browser
// at phone and desktop widths and runs two independent checkers: axe and HTML_CodeSniffer.
import { createServer } from 'node:http';
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, extname, relative, sep } from 'node:path';
import pa11y from 'pa11y';

const DIST = 'dist';
const BASE = '/portfolio'; // must match `base` in astro.config.mjs
const PORT = 4329;
const VIEWPORTS = [
  { name: 'phone', width: 375, height: 812, isMobile: true },
  { name: 'desktop', width: 1280, height: 800 },
];
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.txt': 'text/plain' };

if (!existsSync(DIST)) {
  console.error('No dist/ folder. Run `npm run build` first (npm run a11y does this for you).');
  process.exit(1);
}

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? htmlFiles(p) : p.endsWith('.html') ? [p] : [];
  });
}

const server = createServer((req, res) => {
  let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (!path.startsWith(BASE)) { res.writeHead(404); return res.end(); }
  path = path.slice(BASE.length) || '/';
  let file = join(DIST, path);
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
  if (!existsSync(file)) { res.writeHead(404); return res.end('Not found'); }
  res.writeHead(200, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream' });
  res.end(readFileSync(file));
});
await new Promise((r) => server.listen(PORT, r));

const pages = htmlFiles(DIST).map((f) => {
  const rel = relative(DIST, f).split(sep).join('/');
  return `http://localhost:${PORT}${BASE}/${rel.replace(/index\.html$/, '')}`;
});

const chromeLaunchConfig = { args: ['--no-sandbox'] };
if (process.env.PUPPETEER_EXECUTABLE_PATH) chromeLaunchConfig.executablePath = process.env.PUPPETEER_EXECUTABLE_PATH;

let total = 0;
let review = 0;
for (const url of pages) {
  for (const vp of VIEWPORTS) {
    const { name, ...viewport } = vp;
    const result = await pa11y(url, {
      standard: 'WCAG2AA',
      runners: ['axe', 'htmlcs'],
      viewport,
      chromeLaunchConfig,
      timeout: 60000,
    });
    // "Needs review" means the checker couldn't decide (common for text inside SVG drawings).
    // Those are listed for a human to look at, but don't fail the check.
    const errors = result.issues.filter((i) => i.type === 'error');
    const issues = errors.filter((i) => !i.runnerExtras?.needsFurtherReview);
    const unsure = errors.filter((i) => i.runnerExtras?.needsFurtherReview);
    total += issues.length;
    review += unsure.length;
    const label = `${url.replace(`http://localhost:${PORT}`, '')} [${name}]`;
    if (issues.length === 0) {
      console.log(`✓ ${label}${unsure.length ? `  (${unsure.length} item(s) need a human check)` : ''}`);
    } else {
      console.log(`✗ ${label}: ${issues.length} problem(s)`);
      for (const i of issues) {
        console.log(`   - ${i.message}\n     Rule: ${i.code} (${i.runner})\n     Element: ${i.selector}`);
      }
    }
  }
}

server.close();
if (review > 0) {
  console.log(`\n${review} item(s) need a human check. The checker could not measure them automatically,`);
  console.log('usually because the text is inside an SVG drawing. Make sure that text is dark on a light background.');
}
if (total > 0) {
  console.error(`\n${total} accessibility problem(s) found. Fix them before publishing.`);
  process.exit(1);
}
console.log(`\nNo accessibility problems found on ${pages.length} pages (phone and desktop).`);
