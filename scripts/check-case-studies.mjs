// Checks every case study before the site builds:
//   - the 10 required headings, in order
//   - constraints, options, and outcome sections are bulleted lists
//   - 600–900 words
//   - at least one illustrative visual (<Figure>)
//   - no real images (screenshots) embedded
// Runs as part of `npm run build`. Prints a clear message and stops the build if a rule is broken.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const DIR = 'src/content/case-studies';
const HEADINGS = [
  'What problem existed?',
  'Why did it matter?',
  'What constraints existed?',
  'What role did I play?',
  'What options were explored?',
  'What tradeoffs were considered?',
  'How did UX, engineering feasibility, and business strategy intersect?',
  'How was AI used in the process?',
  'What was learned?',
  'What was the outcome?',
];
const LIST_SECTIONS = new Set([2, 4, 9]); // constraints, options, outcome
const MIN_WORDS = 600;
const MAX_WORDS = 900;

const files = readdirSync(DIR).filter((f) => f.endsWith('.mdx') && !f.startsWith('_'));
let failed = false;

for (const file of files) {
  const raw = readFileSync(join(DIR, file), 'utf8');
  const body = raw.replace(/^---[\s\S]*?\n---\n/, '');
  const problems = [];

  const found = [...body.matchAll(/^##\s+(.+?)\s*$/gm)].map((m) => m[1]);
  if (JSON.stringify(found) !== JSON.stringify(HEADINGS)) {
    problems.push(
      'Headings must be exactly these 10, in this order (as "## " headings):\n' +
        HEADINGS.map((h, i) => `      ${i + 1}. ${h}${found[i] === h ? '' : `   <-- found: ${found[i] ?? '(missing)'}`}`).join('\n'),
    );
  } else {
    const sections = body.split(/^##\s+.+$/m).slice(1);
    sections.forEach((text, i) => {
      if (LIST_SECTIONS.has(i) && !/^\s*[-*]\s+/m.test(text)) {
        problems.push(`"${HEADINGS[i]}" should be a bulleted list.`);
      }
    });
  }

  if (!/<Figure[\s>]/.test(body)) {
    problems.push('Add at least one illustrative visual made in code, wrapped in <Figure>.');
  }
  if (/!\[[^\]]*\]\(|<img[\s>]|\.(png|jpe?g|gif|webp|avif)\b/i.test(body)) {
    problems.push('Real images are not allowed in case studies. Use a code-made visual instead.');
  }

  const prose = body
    .replace(/^import .*$/gm, '')
    .replace(/<[A-Z][\s\S]*?(\/>|<\/[A-Z]\w*>)/g, '') // components
    .replace(/^##\s+.+$/gm, '') // headings
    .replace(/[*_`#>-]/g, ' ');
  const words = prose.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
  if (words < MIN_WORDS || words > MAX_WORDS) {
    problems.push(`Word count is ${words}. Aim for ${MIN_WORDS}–${MAX_WORDS}.`);
  }

  if (problems.length) {
    failed = true;
    console.error(`\n✗ ${file}`);
    problems.forEach((p) => console.error(`  - ${p}`));
  } else {
    console.log(`✓ ${file} (${words} words)`);
  }
}

if (failed) {
  console.error('\nFix the case study issues above, then try again.\n');
  process.exit(1);
}
