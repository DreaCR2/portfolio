# Portfolio Safety Charter

This portfolio describes real work done for employers and clients. That work belongs to them. This charter sets the rules for showing my contribution without exposing anything private.

It applies to everything published from this repository: case studies, the About and Resume pages, images, code, commit messages, and file names. It applies to people and to AI agents.

## 1. What must never appear publicly

| Never publish | Why |
| --- | --- |
| Employer or client source code, including snippets and pseudo-code copied from it | It's their property and can reveal how their systems work. |
| Internal documents: specs, PRDs, strategy decks, research reports, design files, wiki pages, Slack or email threads | Confidential by default, even when they're old. |
| Roadmaps, unreleased features, launch dates, or plans | Can hurt the company competitively and break NDAs. |
| Customer names, logos, or details that identify a customer | Customers didn't agree to appear in my portfolio. |
| Coworker names, photos, or quotes, unless they gave written permission | Their privacy and their choice. |
| Non-public metrics: revenue, conversion rates, user counts, growth numbers, costs, headcount | Financial and performance data is confidential. |
| Internal screenshots or recordings of products, tools, dashboards, or prototypes | They show unreleased or private details, often by accident. |
| Internal project code names, team names, system names, or work email domains | They identify confidential projects and are easy to search. |
| Security details: architecture, vulnerabilities, access methods, vendors | Could put the company at risk. |
| Anything marked confidential, internal, proprietary, or under NDA | The label settles it. |

If I'm unsure whether something is public, I treat it as private.

## 2. Where raw material goes

- Raw notes, drafts, and anything with real names or numbers go in `capture/`. That folder is in `.gitignore` and is never uploaded.
- My private banned-words list (work email domain, project code names, customer names) lives in `capture/banned-words.txt`.
- Only the generalized, rewritten version moves into `src/content/case-studies/`.

## 3. How to generalize: turn specifics into portfolio-safe language

The goal is to keep the shape of the problem and my reasoning while removing what identifies the company, the people, or the numbers.

### Rules

1. **Name the category, not the company.** "A B2B software company," "a large healthcare provider."
2. **Name the role, not the person.** "The engineering lead," "a product manager," "our support team."
3. **Use direction and scale, not numbers.** "Most," "about half," "far fewer," "doubled." Use a real number only if it's already public, and link the public source.
4. **Describe the kind of system, not the system.** "An internal permissions service," not its name or how it's built.
5. **Blur time.** Use a year and a rough length ("2024 · about 4 months"), not exact dates tied to launches.
6. **Draw your own visuals.** Every visual is a simple illustration made in code: a flow, a 2×2 chart, a before-and-after diagram. Never a screenshot, and never a redrawn copy of a real screen.
7. **Talk about my decisions, not their secrets.** Focus on what I did, why, and what I learned. That's the part that belongs to me.
8. **Mix or remove details that could identify the project together.** Industry + year + feature + city can identify a project even if each one alone is harmless.

### Examples

| Specific (private) | Portfolio-safe |
| --- | --- |
| "At Acme Corp, I redesigned Project Falcon, the checkout flow." | "At a mid-size e-commerce company, I redesigned the checkout flow." |
| "Conversion went from 2.1% to 3.4%, adding $4M ARR." | "Checkout completion improved significantly." |
| "Priya, our VP of Product, pushed back on the timeline." | "Product leadership raised concerns about the timeline." |
| "We had to work around the legacy OrderRouter service in Java." | "We had to work within an older backend service we couldn't change that quarter." |
| "Walmart was our biggest customer and hated the old flow." | "Our largest customers found the old flow slow." |
| "Here's a screenshot of the new dashboard." | A code-drawn diagram of the dashboard's structure, labelled as illustrative. |
| "This shipped in Q3 ahead of the Series C." | "This shipped in 2024." |
| "We used Jira, Figma, and our internal 'Beacon' analytics tool." | "We used standard design and tracking tools, plus an internal analytics tool." |

## 4. The Public Test

Before anything is published, I ask:

> **If my manager, a lawyer, a future employer, and the original company all read this, would they agree it shows my contribution without exposing anything private?**

All four have to say yes:

- **My manager:** Is this accurate, and does it credit the team fairly?
- **A lawyer:** Does it break an NDA, employment agreement, or anyone's privacy?
- **A future employer:** Does it show clearly what I did and how I think?
- **The original company:** Would they be comfortable seeing this online?

If any answer is "no" or "not sure," revise or cut it.

Only after a case study passes the test do I set `publicTestConfirmed: true` in its frontmatter. Until then, it shows up in local preview with a warning and is never published.

## 5. Automatic safeguards

These help. They don't replace judgment.

- `capture/` is in `.gitignore`.
- The pre-push hook (`.githooks/pre-push`) blocks a push that includes capture files, any word in `capture/banned-words.txt`, or generic confidentiality phrases in site content. It prints the Public Test every time.
- `npm run check:safety` runs the same checks on every file.
- The build refuses case studies with real images and only publishes those with `publicTestConfirmed: true`.

Never bypass the hook with `git push --no-verify`.

## 6. If something private gets published

1. Remove it from the site and push the fix right away.
2. Remember that Git history still contains it. Deleting the file is not enough. Get help to rewrite history and force-push, and treat any copies (forks, caches) as exposed.
3. Tell the affected party if it's serious. Being upfront is better than being found out.
4. Add the term to `capture/banned-words.txt` so it can't happen again.
