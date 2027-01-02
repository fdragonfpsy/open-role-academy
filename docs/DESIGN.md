# Visual design playbook

This is the working base for the **design agent** (CLAUDE.md §16). It covers what research and practice say about visual design that makes people want to start learning, the brief for this site, the rules, the tools, and an ordered backlog.

Owner request (2026-12-04): after the learning-design agent, a graphic and web designer should make the site more beautiful and exciting, so that people think "great, now I want to learn".

## 1. What research and standards say (verified 2026-12-04)

| Topic | What the evidence says | Consequence here | Source |
|---|---|---|---|
| First impressions | Visual appeal is judged within about 50 ms, and these judgements match ratings made after a longer look. | The home page decides at a glance. It must look clear and intentional above the fold, on mobile too. | Lindgaard et al. 2006, *Behav. Inf. Technol.* 25(2) [doi](https://doi.org/10.1080/01449290500330448) |
| Simple and familiar | Low visual complexity and high prototypicality (looking like a typical site of its kind) are rated most beautiful, within 17–50 ms. | Be distinctive in palette, type and one signature element, but keep the layout familiar: logo top left, clear navigation, one primary action. No clutter. | Tuch et al. 2012, *IJHCS* 70(11) [doi](https://doi.org/10.1016/j.ijhcs.2012.06.003) |
| Beauty and usability | Perceived aesthetics and perceived usability correlate strongly, even after use. But when usability is really poor, usability changes the aesthetic judgement, not the other way round. | Beauty never compensates for friction. Every visual change keeps or improves usability (keyboard, focus, reading). | Tractinsky, Katz & Ikar 2000, *Interact. Comput.* 13(2) [doi](https://doi.org/10.1016/S0953-5438(00)00031-X); Tuch, Roth, Hornbæk, Opwis & Bargas-Avila 2012, *Comput. Hum. Behav.* |
| Emotional design in learning | Pleasant colours and friendly, face-like shapes in *learning graphics* helped learning a little: retention d = 0.39, comprehension d = 0.32 (Brom et al. 2018); in a replication, retention g = 0.35, transfer g = 0.27, comprehension g = 0.29 (Wong & Adesope 2021). | Warm, friendly visual language is justified, especially in diagrams and feedback states. Keep it purposeful. | Brom, Stárková & D'Mello 2018, *Educ. Res. Rev.* 25 [doi](https://doi.org/10.1016/j.edurev.2018.09.004); Wong & Adesope 2021, *Educ. Psychol. Rev.* 33(2) |
| Seductive details | Interesting but *irrelevant* material lowers learning (58 studies). The harm is greater when it sits next to relevant diagrams or stays constantly on screen. | Inside units: no decorative images, mascots, animations or jokes next to the learning content. Decoration belongs to the frame (home, dashboard, empty states), never to the text being learned. | Sundararajan & Adesope 2020, *Educ. Psychol. Rev.* 32(3); [WSU summary](https://news.wsu.edu/press-release/2020/03/19/seductive-details-inhibit-learning) |
| Reading comfort | WCAG 1.4.8 (AAA, our target for unit text): no more than 80 characters per line, no justified text, line spacing at least 1.5, paragraph spacing at least 1.5 × line spacing. | Unit body text: measure 60–75 characters, left-aligned, line-height ≥ 1.5. Today it is about 105 characters on desktop. | [W3C Understanding 1.4.8](https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation) |
| WCAG 2.2 AA (binding, CLAUDE.md §3) | Contrast 4.5:1 for text and 3:1 for UI parts and large text. New in 2.2: targets at least 24 × 24 CSS px (2.5.8), and focus not fully hidden, e.g. by sticky headers (2.4.11). | Every token pair is checked by script. Sticky headers must not cover focus. Keep the current `min-h-11` buttons. | [W3C: What's new in WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/) |
| Performance | Core Web Vitals "good" at the 75th percentile: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1. | Budget: no layout shift from fonts or images (set sizes, `font-display: swap` with metric fallback), little JS, compressed SVG/WebP. | [web.dev thresholds](https://web.dev/articles/defining-core-web-vitals-thresholds) |
| Fonts and privacy (Germany) | LG München I, 20 Jan 2022 (3 O 17493/20): loading Google Fonts from Google's servers without consent violated the GDPR (damages of EUR 100). | **Self-host every font, icon and image** under `public/`. No request to any third-party host (CLAUDE.md §2). | [IHK summary](https://www.ihk.de/bergische/recht-und-steuern/wettbewerbsrecht/google-fonts-5646176) |

### Asset licences (checked 2026-12-04; re-check when adding)
- **Fonts:** SIL OFL only, self-hosted woff2, with the licence file in `public/fonts/`. A candidate for body text is **Atkinson Hyperlegible Next**: made by the Braille Institute for legibility, OFL, variable weight, 150+ languages ([Fontsource](https://fontsource.org/fonts/atkinson-hyperlegible-next/about)). The designer chooses; another OFL font is fine with a reason.
- **Icons:** **Lucide** (ISC, [license](https://lucide.dev/license)). Copy only the SVGs you need into the repo; no icon CDN, no runtime icon library.
- **Illustrations:** your own SVGs (preferred) or CC0 sets such as **Open Peeps** (CC0 1.0, Pablo Stanley).
  - No other licences without an entry in `docs/ASSETS.md`.
  - No stock photos of people presented as learners.
  - No AI-imitated famous styles.
  - No known characters, mascots, logos or brand looks. In particular, do not imitate Duolingo's owl and green look, or any other learning app.

## 2. Brief

- **Subject:** everyday work in a company: invoices, tickets, contracts, spreadsheets, payslips, meetings, customers, code. The platform teaches the basics of a job role, at your level, for free.
- **Audience:** adults in Germany and the EU. They are new to a role, switching roles or levelling up, and use phones in short breaks and desktops at work. Many are not "learners by hobby", so the site must look **grown-up, trustworthy and energising, not childish**.
- **Primary job of the design:**
  1. In 3 seconds: "this is for my job, it's free, I can start now".
  2. While learning: calm, readable text and satisfying interactions.
  3. Coming back: visible progress makes you want the next step.
- **Personality:** encouraging, clear, competent, a little playful in the frame (never in the learning text).
- **Today (audit 2026-12-04, screenshots at 1280 px and 390 px):**
  - Clean and accessible, but generic: default Tailwind slate and blue, the system font, no brand, no imagery, every element a white box with a grey border.
  - The home hero is text only; the role list is identical boxes in alphabetical order (Controlling first), with no icons or orientation.
  - Unit text runs to about 105 characters per line, and long unit titles dominate the page.
  - The mobile navigation wraps to two lines.
  - The dashboard empty state is bare.
  - There is no visual sense of progress.

### Avoid the generic defaults (they read as template or AI-made)
- Cream background with a serif display font and a terracotta accent.
- Near-black page with one acid-green accent.
- Hairline newspaper layouts.
- The SaaS card kit: every block the same rounded card with the same soft shadow and gradient washes.
- An ALL-CAPS label above every heading, `A · B · C` meta strings, `→` appended to every button.
- Accenting one word of a headline in a different colour or italics.
- Fade-and-slide-in on every section, and hover animations on every card.
- Numbered markers (01/02/03) unless the content really is a sequence (onboarding steps are a sequence; role lists are not).

**Spend boldness in one place.** Pick one signature element (for example the role path or the competency map as a visual motif) and keep everything around it quiet. Before shipping, remove one decoration.

## 3. Rules for every change

1. **Tokens first:** colours, type scale, spacing, radii and elevation live in one place (Tailwind 4 `@theme` in `src/styles/`). After D1, components use tokens, not raw hex or ad-hoc Tailwind colours. Radii and elevation follow hierarchy (not one radius for everything).
2. **Accessibility (WCAG 2.2 AA):**
   - The contrast script passes for every text/background token pair.
   - Visible focus that is never hidden.
   - Targets ≥ 24 px.
   - No colour-only meaning (icon plus text for right/wrong).
   - `prefers-reduced-motion` honoured.
   - Text resizable to 200 % without horizontal scrolling.
   - `lang` attributes kept.
3. **Learning content stays clean:** inside unit text and quiz items, no decoration and no motion. Emotional design applies to feedback states, diagrams and the frame.
4. **Behaviour is not yours:** do not change learning flows, engine logic, item content or texts' facts. Restyle what the learning-design agent built; if its behaviour is the problem, open a `qa` issue.
5. **Copy:**
   - Plain, active, sentence case, in en and de (du-form). A button says what happens.
   - **No invented social proof:** no fake testimonials, user counts, ratings or logos of companies.
   - Honest trust signals only: free, no account, no tracking, open licences, AI-draft label.
6. **Performance:**
   - No third-party requests.
   - Fonts ≤ 2 woff2 files (subset if needed), preloaded.
   - No image above 150 KB; SVG preferred.
   - No new runtime JS for pure looks; CSS first.
   - CLS stays ≈ 0.
7. **Dependencies:** dev-only tools are fine with a line in `docs/DECISIONS.md` (for example `@axe-core/playwright`, MPL-2.0, for automated accessibility checks). Runtime UI libraries need a strong reason.
8. **Proof:**
   - Screenshots before and after: desktop 1280 px and mobile 390 px, en and de, plus one with reduced motion if motion changed. Look at them yourself and critique them against this file.
   - The PR description lists what changed and links the Cloudflare Pages **preview URL taken from the PR's Cloudflare check or comment** (never guessed).
   - The full check command plus `npm run e2e` is green.

## 4. Tools

- **Screenshots:** `scripts/screenshots.mjs` (created in D1). It uses Playwright with system Chrome if available (`/usr/bin/google-chrome`), otherwise `npx playwright install chromium`. It captures home, start, catalog, dashboard (empty and with seeded progress), one unit and the mastery check, in en and de, at 1280 and 390 px, into `reports/screenshots/` (gitignored). If no browser can run, say so in the PR and the STATUS entry, and rely on CI e2e.
- **Contrast check:** a script, or a Vitest test, that reads the token pairs and fails below 4.5:1 for text and 3:1 for UI parts.
- **Accessibility scan:** axe via Playwright on the key pages, added to `npm run e2e` (D1 or D10).
- **CI artifact (optional, D1):** upload the screenshots as a GitHub Actions artifact on PRs (free for public repos), so the owner can look without running anything.

## 5. Backlog (one slice per weekly run, top to bottom)

Status: `open` · `in-progress` · `done (date, PR)`.

**Rule for each run** (Saturday night, after the weekly review has audited last Sunday's learning-design element): if that element looks out of place, style it first, as its own small slice or as part of the current slice if the files overlap.

| # | Slice | What "done" means | Status |
|---|---|---|---|
| D1 | Design foundation | Written direction (brief → token plan: 4–6 named colours, type families and roles, type scale, spacing, radii and elevation by hierarchy, the one signature element), checked against §2's defaults list. Self-hosted OFL font with licence. Tokens in `@theme`; header, footer and base layout moved onto tokens; mobile navigation that does not wrap awkwardly. Screenshot script and contrast check added. `docs/ASSETS.md` started. Direction summary added to §6 of this file. | done (2026-12-05, PR #149) |
| D2 | Home page | A hero that says what this is for and has one primary action, built around the signature element. Roles shown with a Lucide icon each, the core track clearly marked, sensible order (core track, then §4.3 order) instead of alphabetical. "How it works" as a real sequence. Honest trust line. A great first view on mobile. | done (2026-12-19, PR #181) |
| D3 | Unit reading experience | Measure 60–75 characters, a type rhythm for h2/h3, long titles handled typographically (no content change), the objectives panel restyled, distinct but calm styles for worked example, tables and key takeaways, the AI-draft label integrated. No decoration inside content. | done (2026-12-26, PR #195) |
| D4 | Quiz and mastery check | Large, clearly separated answer options; checked, correct and incorrect states with icon plus text; calm feedback; a satisfying (reduced-motion-safe) completion state; consistent styles for the learning-design elements L1–L4. | done (2027-01-02, PR #217) |
| D5 | Dashboard | An inviting empty state (an action, not a mood), the next unit prominent, progress per competency shown visually (ready for L2's mastery map), the review queue as a clear task list. | open |
| D6 | Onboarding / start | Role choice as visual cards with icons, level choice with plain descriptions, a step indicator (this is a real sequence), placement-check framing that lowers anxiety ("no score, helps us place you"). | open |
| D7 | Catalog | Role cards with icon and unit counts, prominent search, filters as accessible controls, a helpful no-results state. | open |
| D8 | Illustration set | 4–6 original SVG spot illustrations in one style (empty dashboard, 404, onboarding done, all reviews done); `alt=""` when decorative; never inside unit content. | open |
| D9 | Dark mode | `prefers-color-scheme` theme from the same tokens; contrast script passes for both themes; no flash of the wrong theme. | open |
| D10 | Polish and performance | Core Web Vitals budget checked on built pages (LCP, CLS via Playwright PerformanceObserver), font subsetting, focus styles audit, 404 page, print stylesheet for units (useful at work), axe scan clean. | open |

## 6. Design system (filled in by D1, then kept current)

Defined in D1 (2026-12-05). Source of truth: `@theme` in `src/styles/global.css`; contrast pairs in `tests/contrast.test.ts`.

**Direction.** "Workbench, not classroom": a calm, cool, grown-up frame in petrol and ink, with one warm saffron-ochre signal colour that only ever means progress and level. Boldness is spent on one signature element, the **level track**; everything around it stays quiet and flat.

**Signature element: the level track.** Three steps (Foundation, Practitioner, Advanced), always in one geometry: separate blocks, the reached part solid `signal`, the part still needed for the target outlined (`signal` border on `signal-soft`, so it does not rely on colour alone), the rest `sunken`. Used in the logo mark and favicon (as rising steps) and in the dashboard bars; D2 builds the home hero around it, D5 develops the dashboard version.

**Colour tokens** (Tailwind default palette removed; use only these)
| Token | Hex | Use | Key contrast |
|---|---|---|---|
| `paper` | #F4F6F5 | page background (cool grey, not cream) | — |
| `surface` | #FFFFFF | header, footer, panels, inputs | — |
| `sunken` | #E8ECEB | code, table headers, empty track | ink 13.5 |
| `ink` | #18222B | text, headings, focus ring | 14.9 on paper |
| `muted` | #475560 | secondary text | 7.1 on paper |
| `line` | #CDD5D8 | decorative dividers and panel borders (no contrast duty) | — |
| `line-strong` | #6E7B83 | borders of controls and outline buttons | 4.0 on paper |
| `brand` / `brand-strong` / `brand-soft` | #0A6273 / #074552 / #E1EFF1 | primary actions, links, current nav; hover; info panel | white on brand 7.0 |
| `on-brand` | #FFFFFF | text on brand and danger | — |
| `signal` / `signal-soft` | #C46A00 / #FBE7C7 | progress and level track only | signal 3.6 on paper |
| `ok` / `ok-soft` | #1F6B3B / #E3F2E7 | correct, passed | 5.6 |
| `danger` / `danger-strong` / `danger-soft` | #A3282B / #7F1D20 / #FBE6E6 | wrong, delete | 6.1 |
| `note` / `note-soft` | #5A3E8C / #EFEAF7 | AI-draft label, notices, "not yet" states | 7.1 |
| `focus` | #18222B | 3 px outline, 2 px offset, 2 px `surface` inner ring | 14.9 on paper |

**Type.** One family, Atkinson Hyperlegible Next (OFL), variable 200–800, two self-hosted woff2 files, normal preloaded, metric-matched Arial/Liberation fallback. Body 400, labels 600, headings 700 with −0.01em tracking, `text-wrap: balance` and `hyphens: auto` (long German compounds). Scale (rem, line height): xs .8125/1.45 · sm .875/1.5 · base 1.0625 (17 px)/1.6 · lg 1.3125/1.35 · xl 1.5/1.3 · 2xl 1.875/1.2 · 3xl 2.375/1.15. Unit measure (60–75 ch) is D3.

**Space, radius, elevation, motion.** Spacing: Tailwind's 4 px base. Radius by hierarchy: `rounded-sm` 4 px (badges, chips, inputs, track blocks), `rounded-md` 8 px (buttons, panels; bare `rounded` is not used), `rounded-lg` 14 px (one feature panel per page). Elevation: flat with a border by default; `shadow-raised` only for interactive cards (not used yet). Motion: colour transitions only; everything is cut to ~0 under `prefers-reduced-motion`; no entrance animations.

**Home page (D2).** One feature panel (`rounded-lg`): the level-track figure in the hero, in the same geometry as the logo and dashboard (reached = solid `signal`, target = outlined on `signal-soft`, later = `sunken`; text labels visible, graphic `aria-hidden`). Hero: h1, intro (max 60 ch), one primary and one outline button, the privacy line in `muted`. Sections are divided by hairlines, not boxes. "How it works" is a real sequence (numbers 1–4 in `brand` squares). Role list: core track first as a full-width `brand-soft` panel with `brand` border, then the §4.3 order in two columns; each role has a Lucide icon in a `sunken` square (`brand` icon, 3:1 pair in the contrast test); summaries clamped to 3 lines on the home page only. The display order lives in `src/lib/role-icons.ts` (`homeRoleOrder`); `getRoles()` order (used by onboarding and catalog) is unchanged.

**Unit page (D3).** Reading column `max-w-[34rem]`, centred, text 17 px (`.prose-unit` sets `text-base`; the rest of the site still inherits 16 px), which gives about 65–70 characters per line on desktop (measured: full lines 65–73 in en and de) and about 44 on a 390 px phone. Left-aligned, line height 1.6, paragraph gap 1em (baseline distance 2.6 lines against the 2.4 that WCAG 1.4.8 asks for). Hierarchy by size, weight, space and one hairline above each h2 (`border-line`), no decoration inside the text: h2 xl/700, h3 lg/600, list markers `muted`, links underlined with offset. Header: competency as a small label, h1 split at the first ": " into a main line (2xl/3xl, 700) and a subtitle (lg/xl, 500, `muted`) with the same text (`src/lib/unit-title.ts`); then a row with the level chip (the level-track glyph, filled up to the unit's level, plus the words), the minutes as plain text and the AI-draft label (`rounded-sm`, `note`). Two panel types only: **summary** = `brand-soft`, `rounded-md`, no border (learning objectives at the top, key takeaways at the end) and **example** = `surface` with a `line` border (worked example). Tables: no vertical rules, `sunken` header with a `line-strong` rule, rows separated by `line`, tabular numbers. Resources: hairline-separated list, title in semibold `brand`, metadata on its own line. Resources, sources and mastery check each start after a hairline. The two panels are wrapped at build time (`src/lib/unit-sections.ts`, a Sätteri hast plugin set as `markdown.processor` in `astro.config.mjs`), so there is no layout shift; the takeaways wrapper is the same `<section data-recall>` that L1 used to create at runtime.

**Quiz and mastery check (D4).** Shared parts in `@layer components` of `src/styles/global.css`, used by the quiz, the mastery check and the L3 pre-question panel: `.btn-primary` (brand, `brand-strong` on hover, the first hover state in the system), `.choice` (answer row: `surface`, `line-strong` border for a control, `brand` border on hover, `brand-soft` plus an inner 1 px `brand` line when chosen, native radio/checkbox 20 px with `accent-color: brand`, whole row is the target, at least 44 px) and `.state-badge` (24 px or 44 px `rounded-sm` square, white glyph on a state colour, the same shape as the role icon squares). After a check every row is marked by icon **and** words, never colour alone: **right** (chosen and correct: `ok` line, `ok-soft`, check, "Your answer, correct"), **wrong** (chosen and not correct: `danger` line, `danger-soft`, x, "Your answer, not correct"), **missed** (correct but not chosen: `ok` line on `surface`, check, "Correct answer") and plain rows (`line`, nothing added). The verdict panel is `sunken` with ink text; a check in an `ok` badge for right, an x in a `note` badge for "Not quite." (red is for the marked option only, so the verdict stays calm). The question header is two plain lines, "Question 2 of 4" (semibold) and the instruction (muted), instead of a `·` string. Completion panel (`rounded-lg`): `ok` badge with check on `ok-soft` when passed, `note` badge with a book on `note-soft` when not yet; the L2 level-up box keeps `signal-soft` and now shows the level track (reached blocks solid `signal`) next to the words. The L3 pre-question panel uses the same rows; its intro is small and muted on phones, and its verdict carries the same badge. No motion was added; only the existing level-up fade remains. Icons: Lucide check, x, book-open (`src/lib/ui-icons.ts`).

**Header and footer.** Logo mark plus name top left; nav as text links with a 3 px `brand` bar under the current page (`aria-current="page"`); language switch as a small outline chip. Under 640 px the nav becomes an equal-width strip under the logo row (no hamburger, wraps at 200 % zoom). Not sticky. Footer: licences on two lines, links on the right, no `A · B · C` trust string.

**Rejected.** Amber for the AI-draft label (three oranges: progress, warning, focus were too close); an orange focus ring (invisible on `signal`); a second display font (file budget, no clear gain); a hamburger menu; a darker, duller petrol (#0B5566, read as "insurance portal"); ascending bar-chart logo (read as a phone-signal icon; now steps that match the track).

## 7. Log

Newest first. One entry per run: date, slice, PR, preview URL, what changed, what you removed (Chanel rule), what was deferred.

### 2027-01-02 — D4 Quiz and mastery check (PR #217), with an L3 style pass
- Preview: https://claude-design-d4-quiz.open-role-academy.pages.dev (first deploy: https://0f093393.open-role-academy.pages.dev)
- Before (screenshots `reports/screenshots/before`): answer rows were thin white boxes with a 16 px native control; after checking, right and wrong were shown by border colour alone (plus one verdict line below), the disabled ghost ticks were faint, the counter read "Question 2 of 4 · Select all that apply.", the completion panel was a tinted box with a line of text, primary buttons had no hover state, and the L3 pre-question panel repeated the old row style with a long intro on a phone.
- Changed: see §6 "Quiz and mastery check (D4)". The quiz form is used in the mastery check, the placement check and the dashboard review, so all three changed together. L3 (newest learning-design element): same rows and buttons, smaller muted intro on phones, answer panel verdict with badge. Screenshot script: new quiz states (pre-question before, locked and answered; mastery start, empty, selected, checked right and wrong, result) and it now stops the preview server it starts (`astro preview` daemonises; a stale server served an old build and made two e2e runs time out).
- Tokens: none new. Contrast test gained `brand`, `ok`, `danger` on `surface` (row lines), white on `ok`, `danger`, `note` (badges) and `muted` on `ok-soft` and `note-soft`.
- Strings: three new pairs (`quiz.tagRight`, `quiz.tagWrong`, `quiz.tagMissed`), du-form in German.
- Removed before shipping: a check mark that drew itself on the completion panel (extra motion next to the level-up fade). Also decided against segment bars for question progress; the words are enough.
- Tested: lint, typecheck, 215 unit tests, validate:content (0 errors), build, full e2e (keyboard paths for placement, mastery check, review and L3 unchanged).
- Deferred: the dashboard review and the placement check get their framing in D5 and D6 (only the shared quiz form changed here); L4 (confidence rating) will need a slot in `.choice` rows when it is built; disabled native controls stay faint after checking (the words carry the state); primary buttons elsewhere (home, start, dashboard) still have no hover state and move to `.btn-primary` in their slices.

### 2026-12-26 — D3 Unit reading experience (PR #195), plus a small L2 pass
- Preview: https://claude-design-d3-unit-readin.open-role-academy.pages.dev (first deploy: https://bd953f53.open-role-academy.pages.dev)
- Before: text about 105 characters per line at 16 px, objectives in a white bordered box, h2 and h3 only 3 px apart in size, long titles as one heavy block, level/minutes as a `·` string, the AI-draft chip loose under the title, resources as bordered boxes with run-in metadata.
- Changed: see §6 "Unit page (D3)". Worked example and key takeaways wrapped at build time. L2 (the newest learning-design element): the status word chip on the mastery map no longer wraps inside narrow cards (`whitespace-nowrap`); nothing else in L2 changed (the full dashboard pass is D5).
- Removed before shipping: the bordered box around the minutes (now plain text).
- Tested: unit tests for the section plan and the title split; the e2e check "no-JS: takeaways render as authored" now looks for the list inside the wrapped section (same assertion: at least 2 items, visible, no JS); contrast test gained `brand` on `brand-soft` (list markers).
- Deferred: 4 units (two marketing-analytics-attribution units, en/de) have another section between the worked example and the takeaways, so their example is not in a panel; body text is still 16 px outside units (D10 or a site-wide step); no print stylesheet (D10); a table of contents was not added (new feature, not a restyle).

### 2026-12-19 — D2 Home page (PR #181)
- Preview: https://claude-design-d2-home.open-role-academy.pages.dev (first deploy: https://0a3285e1.open-role-academy.pages.dev)
- Before: text-only hero, plain numbered list, 14 identical bordered boxes in A–Z order (Controlling first), about 5060 px tall on mobile.
- Changed: hero with the level-track figure as the one signature element; primary "Start learning" plus a secondary "Browse the catalog" (existing route, one new UI string pair); privacy line moved under the buttons; "How it works" as four numbered steps; roles with Lucide icons, core track first and highlighted, then the §4.3 order in two columns, summaries clamped to 3 lines; `home.core` was tried and removed. Mobile page is about 3780 px. Contrast test gained the pair `brand` on `sunken` (icons).
- Removed before shipping: the "For every role" badge on the core card (the title already says it).
- Deferred: role cards as links with unit counts (D7 / D6, needs a deep link into start or catalog, which is a behaviour change); the hero is not yet using an illustration (D8); dark mode (D9); the L1 recall panel in units (D3/D4).

### 2026-12-05 — D1 Design foundation (PR #149)
- Preview: https://claude-design-d1-foundation.open-role-academy.pages.dev (first deploy: https://2569aa96.open-role-academy.pages.dev)
- Before: default Tailwind slate/blue, system font, text-only "OR" favicon, mobile nav wrapping to two ragged lines, AI-draft label in amber.
- Changed: design direction and tokens (§6); default palette removed and every component migrated to tokens; Atkinson Hyperlegible Next self-hosted (2 woff2, OFL, preloaded, metric fallback); header with level-track mark, current-page bar and a three-item mobile strip; footer on two lines; two-tone focus ring; level-track blocks on the dashboard; violet `note` for AI-draft and notices; `scripts/screenshots.mjs`; `tests/contrast.test.ts` (41 pairs); `docs/ASSETS.md`.
- Opus critique of the plan (once, as required): adopted brighter petrol, own colours for focus and AI-draft, one track geometry with a non-colour target cue, no dotted trust line, larger `lg` step.
- Removed before shipping: the brand text colour on the current nav item (the bar alone marks it).
- Deferred: axe scan in e2e (D10); screenshots as a CI artifact (optional, later); unit measure (D3); home hero around the level track (D2); hover states for primary buttons (D4); the dashboard's `A · B · C` meta line (D5).
