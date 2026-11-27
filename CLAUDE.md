# CLAUDE.md

Rules for any AI agent (or person) editing this site. Read this and `portfolio-safety-charter.md` before making changes. If a request conflicts with these rules, stop and ask.

## About this project

- Static portfolio site: Astro 7, Tailwind CSS 4, MDX. Published to GitHub Pages at `https://dreacr2.github.io/portfolio/`.
- Pages: Home (`src/pages/index.astro`), Work (`src/pages/work/`), About (`src/pages/about.astro`), Resume (`src/pages/resume.astro`).
- Personal details (name, title, links) live in one place: `src/site.config.ts`.
- Case studies: `src/content/case-studies/*.mdx`. Start new ones from `_template.mdx`.
- Code-made visuals: `src/components/visuals/`. Wrap each in `src/components/Figure.astro`.
- The site is served under the `/portfolio` base path. Build internal links with `url()` from `src/site.config.ts`, never a bare `/path`.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Installs everything and turns on the pre-push safety hook. |
| `npm run dev` | Local preview at http://localhost:4321/portfolio/ |
| `npm run build` | Checks case-study format, then builds the site into `dist/`. |
| `npm run a11y` | Builds, then checks every page for WCAG 2.1 AA problems at phone and desktop widths. |
| `npm run check:safety` | Scans every tracked file for capture files and banned words. |
| `npm run check:case-studies` | Checks headings, lists, word count, and visuals in case studies. |

Run `npm run build` and `npm run a11y` before saying a change is done. Both must pass.

## Safety rules (non-negotiable)

- Follow `portfolio-safety-charter.md`. When unsure whether something is private, treat it as private.
- Never read from `capture/` to write public content unless the user asks, and then only generalize per the charter.
- Never copy text, names, numbers, or code from `capture/` into any other file.
- Never add files to `capture/` to Git, never edit `.gitignore` to un-ignore it, never weaken or delete `.githooks/pre-push`.
- Never push with `--no-verify`.
- Never set `publicTestConfirmed: true` yourself. Only the user does that, after running the Public Test.
- Never add real screenshots or photos of products to case studies. Visuals are made in code and labelled as illustrative.
- Never use real customer, coworker, or company names, internal project names, or non-public metrics.

## Writing voice

The voice is plain and direct. Write like a clear-thinking person explaining their work to a smart colleague.

### Do

- Use short sentences and everyday words.
- Lead with the point. Put the conclusion first, then the reason.
- Use "I" for my work and "we" for team work. Be honest about which is which.
- Be specific about decisions and reasoning: what I chose, what I gave up, and why.
- Credit other people and teams by role.
- Say what went wrong or what I'd change. It builds trust.
- Use active voice: "I ran five interviews," not "Five interviews were conducted."
- Cut any sentence that doesn't add information.
- Keep a calm, professional tone.

### Don't

- No corporate buzzwords: leverage, synergy, utilize, robust, seamless, holistic, best-in-class, cutting-edge, empower, unlock, drive impact, move the needle, deep dive, circle back.
- No hype or superlatives: revolutionary, game-changing, world-class, incredible, massive, transformative, passionate, rockstar, ninja.
- No inflated claims: don't say "I single-handedly" or "I led" when the work was shared.
- No exclamation points.
- No emoji.
- No filler openers: "In today's fast-paced world," "It's worth noting that," "At the end of the day."
- No vague claims without a reason behind them: "improved the experience" needs a "by" or a "because."

> Writing samples: none provided yet. When the user shares 2–3 samples, add them here as reference and update the lists above to match.

## Case-study structure

Every case study answers these 10 questions as `##` headings, in this exact order and wording:

1. What problem existed?
2. Why did it matter?
3. What constraints existed?
4. What role did I play?
5. What options were explored?
6. What tradeoffs were considered?
7. How did UX, engineering feasibility, and business strategy intersect?
8. How was AI used in the process?
9. What was learned?
10. What was the outcome?

Format:

- **Constraints, options, and outcome** are bulleted lists.
- **All other sections** are short paragraphs (2–4 sentences, one or two paragraphs).
- **Length:** 600–900 words of body text.
- **Visual:** at least one simple illustrative visual made in code (HTML/CSS or SVG), wrapped in `<Figure caption="...">`. Never a real screenshot, never a redrawn copy of a real screen, never an image file.
- **Frontmatter:** fill every field in `_template.mdx`. Keep `industry` and `timeframe` general. `sample: false` for real work. Leave `publicTestConfirmed: false`.
- `npm run build` checks the headings, lists, word count, visual, and absence of images, and fails if any rule is broken.

## Accessibility rules (WCAG 2.1 AA)

- One `<h1>` per page. Headings go in order (no skipping from h2 to h4).
- Text contrast at least 4.5:1 (3:1 for large text and UI parts). Use the theme colors in `src/styles/global.css`, which already pass. Don't use light gray text.
- Every image or visual needs a text alternative: `alt` on images, `role="img"` with `<title>` and `<desc>` on SVG charts, or real text in HTML diagrams. Purely decorative graphics get `aria-hidden="true"`.
- Don't rely on color alone to convey meaning. Pair it with text, shape, or weight.
- Links must say where they go. No "click here."
- Everything works with a keyboard. Keep the visible focus ring and the "Skip to main content" link.
- Use real elements: `<button>` for actions, `<a>` for navigation, lists for lists, `<nav>`, `<main>`, `<header>`, `<footer>` landmarks.
- Respect `prefers-reduced-motion`. No autoplaying motion.
- Set `lang` on `<html>` (already in `BaseLayout.astro`).
- `npm run a11y` must pass with no problems. For items marked "need a human check," confirm by hand that the text is dark on a light background.

## Mobile rules

- Design for a 375px-wide phone first, then add `sm:` / `md:` styles for larger screens.
- No horizontal scrolling at 320px width. Diagrams must stack or scale down.
- Tap targets at least 44×44px (`min-h-11` in Tailwind) for nav links and buttons.
- Body text at least 16px. Don't disable zoom.
- Keep line length readable (`max-w-3xl` content column).
- Check new pages in the browser's phone view before calling them done.
