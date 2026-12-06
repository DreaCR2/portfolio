# Case study notes: B&H Event Space Graphic System

Working notes for the portfolio case study, delivered as a PDF. Versions: 1.0 is the
PDF style guide, 2.0 is the website plus the Package Builder, 3.0 is coming later.
Author: Andrea Ortado, Associate Art Director, Consumer & Social Marketing.

## Confirmed facts

### 1.0, the style guide
- "01 BH Event Space Graphic System Style Guide V1.0.1.pdf": 18 pages, exported May 11, 2026.
- Example events run from Nov 10 to May 27.
- Philosophy: a visual representation of the photographic artistry and technical skill
  that Event Space programming is known for. The guide has short sections on reasoning,
  flexibility and scope.
- Scope: three subsystems.
  - Core Event / Demo / Photowalk campaign system: 9 formats.
  - Weekly Schedule System: 6 formats.
  - Featured Event Banner for email.
- The 9 formats: Poster 27x33 in, Letter 8.5x11 in, Horizontal with QR, Horizontal no QR,
  Vertical with QR, Vertical no QR, Square, Facebook Event Cover, Store Wayfinder.
- Type: Montserrat as the primary typeface. Better Times as the primary accent, used only
  inside the title element. Every title element is bespoke.
- Color, five core colors:
  - Bild Yellow #FFBD00 (CMYK 0, 28, 100, 0)
  - True White #FFFFFF
  - Not White #FAF9F5
  - True Black #000000
  - Not Black #2E2E2E
- Standards covered: logo, sponsor, headshot, QR, date and time (with the punctuation
  contrast rule) and location.
- 1.0 also drove the modular build of the New Event Space bi-monthly newsletter (Drea,
  Dec 6).
- Values in 1.0 that disagree with each other:
  - Poster QR is 170 in one place and 320 in another; the site now uses 300.
  - Letter logo is 100 px in one place and 60 px in another.
  - One label reads "Bild Yellow #FFFFFF".
  - The Facebook cover is listed as 320x1080 in the logo table.

### 2.0, the website and tools (from git history, all 2026)
- Oct 12: repo created. Oct 15: QR Maker. Oct 21: yellow QR PNG option.
- Nov 4–6: the whole standards site:
  - Artboard pages
  - Headshot, Logo, QR, Typography & Color, and Date/Time/Location pages
  - Workflows, with a checklist that saves progress
  - Location Maker
  - Order form
- Nov 6–7: the Package Builder (9 layered SVGs from a form), the single-file offline
  build and the Illustrator placement script.
- Through Dec 5: refinements, and the Producer Order Form went live.
- More than 200 commits between Oct 12 and Dec 5.

## Answers from Drea (B27.1.md, Dec 6)

### Before the system
- Event graphics were designed by the store advertising department. Social received only
  one poster-size print, from a single template used for every event.
- That file often had technical or copy errors. It wasn't editable and wasn't the right
  size or aspect ratio for social (1920x1080 and 1080x1920).
- Example: "Nanuk 22x28 v2.pdf".
- Drea built her own Photoshop templates by eye so she could scale for social faster,
  cropping the hero image out of the PDF.
- At the time Drea was a Social Media Specialist, Tier 3. She designed all organic social
  graphics, managed several channels, built an evergreen content library, and turned
  other departments' assets into social-ready versions.

### Origins
- The original in-store Event Space went on hiatus when the store closed in 2020. It
  became a live-stream-only channel.
- After reopening, ES stayed live-stream only, with in-store demo zones, until spring
  2025, when the new space was approved and built.
- First graphic for the new Event Space: "Fear to Flash Photowalk.pdf", made in
  Photoshop. It was Drea's first evolution of the old style files, and the system grew
  from it.

### Team
- Drea is the only designer, which is why the system was needed, and still is.
- All of the Event Space producers (about 7, to confirm) use the order form as part of
  their production workflow in Asana.
- August 2025: Drea promoted to Associate Art Director.

### Volume: 340 events total
| Period | Events |
|---|---|
| May–Aug 2025 | 12 |
| Aug–Dec 2025 | 85 |
| Jan–Jun 2026 | 95 |
| Jul 2026–Dec 5, 2026 | 148 |

- Weekly ES schedules for social started the last week of January 2026.

### Package Builder
- Drea uses it daily. It's a tool she built for herself and keeps private on purpose,
  since she is the only designer in the system.

### Case study scope
1. Lead with the 9-board system.
2. Then show how it scaled:
   - weekly schedules for social
   - the schedules expanded to digital signage
   - a weekly banner to go with the Social Media Team's weekly insert
   - the branded bi-weekly newsletter

### The 1.0 inconsistencies
- 2.0 took in all the corrections to 1.0. Frame it as 2.0 resolving them.

### Newsletter
- First version mid-July (year to confirm). Sent twice a month since.
- Original workflow (until the mid-November issue):
  1. Drea made each event's normal package.
  2. She copied artboard #7 (Square), removed unneeded elements, resized it and placed it
     in the email template .ai file.
  3. She shortened and edited each event description from the website.
  4. She exported a PNG, then resized and sliced it in Photoshop for mobile and desktop.
  5. The slices and a PDF of links went into the email department's JIRA ticket.
- Since the coded version (mid-November):
  - Drea still makes every event graphic and copies the assets into a new file.
  - Each event or feature now has its own artboard, so every one exports at exactly the
    same size.
  - She still edits the event descriptions.
- Results: no data available. Drea asked repeatedly and was given nothing.
  Case study angle: show output and volume, not metrics.

### Hosting
- The ES repo is private, but dreacr2.studio is a public GitHub Pages site. The 1.0 PDF
  in assets/ is publicly downloadable (checked: HTTP 200). Flagged to Drea.

## Images referenced in B27.1.md (not received yet)
- Nanuk images (2 JPGs) and Nanuk 22x28 v2.pdf
- Fear to Flash Photowalk.pdf
- ES August 2of2 Desktop 1300x.png (newsletter)
- ES November - Final Final-001.png (latest newsletter)

## Still open
- [ ] Time for one 9-format campaign: before the system, with 1.0, and with the builder now?
- [ ] Newsletter: first issue July 2025 or July 2026? Issues so far?
- [ ] Number of producers (about 7?)
- [ ] When did digital signage schedules and the weekly banner start?
