// Runs automatically after `npm install` (via the "prepare" script).
// Points Git at the .githooks/ folder so the pre-push safety check is always on.
import { execSync } from 'node:child_process';
import { chmodSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';

try {
  execSync('git rev-parse --is-inside-work-tree', { stdio: 'ignore' });
} catch {
  console.log('[hooks] Not a Git repository, skipping hook setup.');
  process.exit(0);
}

if (process.env.CI) {
  console.log('[hooks] CI detected, skipping hook setup.');
  process.exit(0);
}

execSync('git config core.hooksPath .githooks');
if (existsSync('.githooks/pre-push')) chmodSync('.githooks/pre-push', 0o755);
console.log('[hooks] Safety check is on: .githooks/pre-push will run before every push.');

// Create the private capture/ folder (ignored by Git) with starter files.
mkdirSync('capture', { recursive: true });
if (!existsSync('capture/README.md')) {
  writeFileSync(
    'capture/README.md',
    `# capture/ (private)

Raw notes about real work go here. This folder is listed in .gitignore and the
pre-push hook blocks it, so nothing in here is ever uploaded.

Turn notes into a public case study only by following portfolio-safety-charter.md.
`,
  );
}
if (!existsSync('capture/banned-words.txt')) {
  writeFileSync(
    'capture/banned-words.txt',
    `# Private list of words that must never be uploaded.
# The pre-push hook blocks any push that adds one of these (whole word, any capitalization).
# One per line. Lines starting with # are ignored. This file is never uploaded.
#
# Examples (remove the # to turn one on):
# yourcompany.com
# ProjectCodename
# Customer Name
`,
  );
  console.log('[hooks] Created capture/banned-words.txt. Add your work email domain and project names there.');
}
