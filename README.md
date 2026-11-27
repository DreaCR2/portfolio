# Portfolio

My personal portfolio, with a built-in system for writing case studies about confidential work safely.

Built with [Astro](https://astro.build), [Tailwind CSS](https://tailwindcss.com), and MDX. Published to GitHub Pages at https://dreacr2.github.io/portfolio/.

## Getting started

You need [Git](https://git-scm.com), [Node.js](https://nodejs.org) 22 or newer, and (optionally) the [GitHub CLI](https://cli.github.com).

```sh
npm install      # installs everything, turns on the safety hook, creates capture/
npm run dev      # preview at http://localhost:4321/portfolio/
```

## Everyday commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Live preview that updates as you edit. |
| `npm run build` | Checks case studies, then builds the site into `dist/`. |
| `npm run a11y` | Checks every page for accessibility problems (WCAG 2.1 AA), on phone and desktop sizes. |
| `npm run check:safety` | Scans every file for private material and banned words. |

## Where things live

| Path | What it is |
| --- | --- |
| `src/site.config.ts` | Your name, title, email, and links. Start here. |
| `src/pages/` | Home, Work, About, Resume pages. |
| `src/content/case-studies/` | Case studies (MDX). Copy `_template.mdx` to start a new one. |
| `src/components/visuals/` | Code-made diagrams for case studies. |
| `capture/` | **Private.** Raw notes about real work. Never uploaded. |
| `capture/banned-words.txt` | **Private.** Words the safety hook blocks (work email domain, project names). |
| `CLAUDE.md` | Rules for AI agents: voice, case-study structure, accessibility, mobile. |
| `portfolio-safety-charter.md` | What must never be public and how to generalize. Includes the Public Test. |
| `.githooks/pre-push` | Safety check that runs before every push. |
| `.github/workflows/deploy.yml` | Publishes the site when you push to `main`. |

## Writing a case study

1. Put raw notes in `capture/`.
2. Copy `src/content/case-studies/_template.mdx` to a new file, e.g. `my-project.mdx`.
3. Write a generalized version following `portfolio-safety-charter.md` and the voice rules in `CLAUDE.md`.
4. Preview with `npm run dev`. Unconfirmed case studies show a red "Local preview only" banner.
5. Run the Public Test. If it passes, set `publicTestConfirmed: true`.
6. Run `npm run build` and `npm run a11y`, then commit and push.

## Publishing

One-time setup on GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**. After that, every push to `main` publishes the site.
