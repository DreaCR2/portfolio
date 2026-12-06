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

## Images received (ES repo, case-study/)
- **Before.** Nanuk Demo Zone, Tuesday Oct 24 (2023; the offers run through 10/31/23).
  - D541CC1D… .pdf: the 22x28 advertising poster, the only asset social received.
  - 6835B16E… .jpg: Drea's 1920x1080 social adaptation.
  - 70B11464… .jpg: Drea's 1080x1920 social adaptation (4500x8000).
  - What the poster looks like: B&H Photo-Video-Audio logo, Futura-style caps, red offer
    cards, a DATE / TIME / LOCATION / ABOUT THE EXPERIENCE block, and "Come, learn, and
    enjoy".
- **First new-ES graphic.** IMG_1606.jpeg: From Fear to Flash, A Midtown Photowalk, with
  JC Carey (Westcott). Wednesday June 25 (2025). Made in Photoshop.
  - Montserrat in white and blue. The "New" script is already in the location line, with
    "Learn More" in script by the QR code.
  - This is a screenshot. The original PDF wasn't uploaded, but the screenshot is enough.
- **Newsletter, August 2026 (issue 2 of 2).** 4422A777… .png, 1300x10029.
  - Header: a B&W group photo with "August" in script at the B&H Event Space.
  - Featured module (wide, with a brush-stroke backing): Content Creation for Musicians.
  - 2-up event cards: the Square artboard art, a yellow brush date bar, description and a
    REGISTER NOW pill.
  - "Never miss a moment!" YouTube band.
  - Footer: New B&H Event Space marker, "Free in-store workshops & online education",
    Full Schedule / Visit / Contact icons, social icons.
  - About 12 events, Aug 17 to Sep 2.
- **Newsletter, November 2026 (coded version).** 1B7BD371… .pdf, 1083x14400.
  - Same modules. About 25 events, Nov 2–30, including Nikon Day (Nov 19, 2026) as a
    featured module and a multi-date EufyMake demo.
  - "Please note: this photowalk does not begin at the B&H Superstore" tag on off-site
    photowalks.
- So the newsletter started in July 2026: about 10 issues by early December.
- Nanuk images (2 JPGs) and Nanuk 22x28 v2.pdf
- Fear to Flash Photowalk.pdf
- ES August 2of2 Desktop 1300x.png (newsletter)
- ES November - Final Final-001.png (latest newsletter)

## Still open
- [ ] Time for one 9-format campaign: before the system, with 1.0, and with the builder now?
- [ ] Confirm the newsletter started July 2026, about 10 issues so far
- [ ] Number of producers (about 7?)
- [ ] When did digital signage schedules and the weekly banner start?

## Newsletter redesign case study (Drea's docx, "Event_Space_Newsletter_Case_Study.docx")
Title: "The Event Space Newsletter: A System & Strategy Redesign".

### Before
- The newsletter already went out twice a month, but as an automated event feed.
- The sends pulled events by date window, so the first send carried about 20 events and
  the second as few as 6.
- Issues the doc identifies:
  1. No visual hierarchy: a uniform grid where every event looked the same.
  2. No brand identity: a sage-green frame and buttons, with only a small logo in the
     footer.
  3. Read like a database: repeating Speaker / Event Type / Date / Time rows. A duplicate
     listing went unnoticed.
  4. Masthead used a small B&H icon, too small to read and unbalanced against partners.
  5. Too long, with too much per-event copy and a past-events feed competing at the
     bottom.

### After
- Each send covers half the month (1st–15th and 16th–31st), so the load is balanced.
- One feature event per week, with a full graphic and expanded copy. Smaller cards for
  the rest of the week, some reduced to a title-only square.
- The full ES visual system: Bild Yellow, black, script-accent titles, the headshot
  "with" treatment and the location-marker sign-off.
- Full B&H wordmark at equal weight to partner logos.
- Restyled CTAs. A YouTube channel banner replaces the past-events feed. Trimmed copy.
- A modular build: swappable month headers and a container structure for non-linear
  elements, coordinated with development for hand-off.

### Scorecard
- 7 categories, 1–10 each, maximum 70. The production target for a send is 56–63.
- Total: 27/70 before, 64/70 after (39% to 91%, +37).

| Category | Before | After |
|---|---|---|
| Visual Hierarchy & Layout | 3 | 9 |
| Creative Direction Fit | 3 | 9 |
| Asset Quality & Execution | 5 | 9 |
| Typography | 3 | 9 |
| Brand Consistency | 3 | 10 |
| CTA Clarity & Placement | 5 | 9 |
| Mobile Readability | 5 | 9 |

### Questions about the docx
- [x] Scorecard: built from structured critiques Drea ran in Claude chats (no manager or peer designers to review). Not an official or team score. Draft uses the seven criteria without the numbers.
- [ ] Is there a screenshot of the old automated newsletter for a before/after?

## Round 2 answers (CaseStudy_Questions_Round_2.md, Dec 6)

### Production time per event
1. **Old workflow, 2025, before the system.**
   - Each event got 3 digital signage graphics with a QR code, plus a printed poster for
     store display.
   - 1–2 days per event in Photoshop. Drea sourced and created all assets herself.
2. **Stakeholder meetings.**
   - These redefined how many graphics, what kinds, how they'd be used and how they'd be
     distributed.
   - That led to the move to Illustrator.
3. **In Illustrator, using the right tool.**
   - An event took about a day and produced 9 graphics.
   - Later it was 8: there was no real need for a Square with QR.
4. **End of August 2025.** The system was taking shape with each package. A few hours per
   event, 2–3 events a day.
5. **Fall 2025 to 2026, system documented and final.**
   - Event volume plus the extra work from each event made the workload unsustainable,
     with no extra help.
   - Drea took an AI approach and built 2.0: a web-based brand guide and designer's
     toolkit with the QR builder, Location Marker, all rules, workflows and scripts.
   - Fixed assets and rules (about 40%) are automated. Files arrive prepped in
     Illustrator, ready for the designer to create the title element, hierarchy, layout
     and composition across all aspect ratios (about 60% designer skill).
   - **Now 4–5 events a day.**
   - Same caveat throughout: it depends on assets being provided, strong imagery, and no
     extra design adjustments.
   - Built to process 200+ events a year, with different hero images and copy each time.
     "40% automation, 60% designer skill" is the best way to produce high-volume,
     well-designed marketing for the department.

### Other answers
- **Newsletter:** the redesign first went out mid-July 2026. 8 issues so far, after
  holiday breaks. Drea will send all of them later.
- **Weekly social schedules:** started the last week of January 2026.
- **Weekly banner:** goes with the Social Media Team's weekly insert. No date given.
- **Digital signage:** the original deliverable was 3 signage graphics per event.
  Schedules expanded to signage later. No exact date.
- **Producers:** not answered. Use "all Event Space producers".

### Round 2 images received (ES repo, case-study/)
- **Opening Week Reception with Ira Block, Monday July 21 (2025).**
  - 55E59353 (poster), 3945A9D2 (1080x1920), F3223A19 (1920x1080), BD7DC2AE (2000x2000).
  - The early set: 4 graphics. Montserrat with Better Times "Reception", the "with"
    headshot, Bild Yellow date punctuation, "New" script, QR code with "Learn More".
- **How to Find Yourself as a Photographer, with Derek Fahsbender, Monday Aug 11 (2025).**
  - 91DCF974: a Finder screenshot of the output files.
  - 9 files: FB Cover, H no QR, H QR, Letter PDF, Poster PDF, Sq no QR, Sq QR,
    V no QR, V QR. This is the first set of nine, including the Square with QR.
- **Strobe Lighting for Beginners, with Charles Chessler, Wednesday Sep 10 (2025).**
  - C013C977: a Finder screenshot of the output files.
  - 8 files, Square with QR already dropped. Already uses NewES_20250910_ folder naming.
  - The poster PDF's metadata says it was created Aug 20, 2025 by Adobe Photoshop 26.9.
- These three show the format count going 4, then 9, then 8 between July and September
  2025.

### Earlier list (now received)
- 55E59353 "PENING", 3945A9D2 "BH", F3223A19 "OPEN", BD7DC2AE "Event Space": early
  signage and poster work.
- 91DCF974 "Free Yourself"
- C013C977 "NewES_20250910_CChessle… Facebook Cover 1200x628"

## Newsletter issues received (ES repo case-study/, Dec 6)
| File | Issue | Notes |
|---|---|---|
| Event Space EBlast - JULY MID MONTH V2 - APPROVED.png | July 16–31, 2026 | Second issue. Lead feature: Lexar Soccer Fan Zone. |
| V3 -1300x - Full.png | July 1–16, 2026 | **The first issue** (confirmed by Drea, Dec 6). Lead feature: Photo Tech Camera & Lens Cleaning. |
| 4422A777… .png / ES August 2of2 Desktop 1300x.pdf | August, 2 of 2 | |
| SEPTEMBER V3 - Final V3 1.pdf | September, 1 of 2 | |
| ES SEP2 FULL V3.png | September, 2 of 2 | |
| Oct 2 of 2.png | October, 2 of 2 | 1300x15000, the longest |
| 1B7BD371… .pdf (ES November - Final Final) | November, 1 of 2 | Last sliced issue |
| (photos only) ES November 02 of 02.aic, ES December 01 of 02.aic | Nov 2 and Dec 1 | Coded, with live text |

### The coded build, from Drea's photos of Illustrator
- One artboard per event (November 02: 22 artboards; December 01: about 30). Each card
  exports at exactly the same size.
- Layers: Guides + Bars; Logo, Month, Date; 01–08 "2-Up" rows; Nikon Day; Feature 02;
  ES YouTube Banner; End Feature Event; Squiggles; Assets.
- A kit beside the artboards: location-marker lockups, the five swatches, Register Now
  button styles, the brush-stroke feature backing and B&H badges.
- Description copy is set to a 5-line limit.

## Production pipeline, confirmed Dec 6
1. Layouts are built in Illustrator.
2. Every exported image is opened in Photoshop for extra QC, then scaled to its final
   dimensions at 300 dpi.
3. The 2 print formats (Poster and Letter) are converted to PDF in Photoshop. That's why
   the print PDF metadata names Photoshop.

- Correction: the newsletter launched at the start of July 2026 (July 1–16 issue), not
  mid-July. Known issues sent: Jul 1, Jul 2, Aug 2, Sep 1, Sep 2, Oct 2, Nov 1, Nov 2,
  Dec 1. That's 9, against the earlier estimate of 8. **[confirm the count]**

- **Count confirmed, Dec 6: 10 issues in the redesigned system.**
  - Jul 1, Jul 2, Aug 1, Aug 2, Sep 1, Sep 2, Oct 2, Nov 1, Nov 2, Dec 1.
  - Oct 1 went out in the old automated format while Drea was on vacation.
  - Aug 1 file: "B&H Event Space E-Blast - August Full - V3 FINAL.png".
  - Dec 1 file: an inbox PDF from Outlook, 12 pages, sent Tue Dec 1, 2026, 10:04 AM ET.
    Subject: "'Tis the Season of Giving, Receiving, and LEARNING - December at the B&H
    Event Space". The descriptions are live text, which confirms the coded build.
- Oct 1, sent in the old format, could be the "before" example. **[ask Drea for it]**
