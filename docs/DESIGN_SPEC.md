# Aestheticks: Design Spec (Landing + Work)

Scope: Landing (`/`), Work index (`/work`), shared header and footer, and the work card → case-study hero pattern. Stack: Next 16 + Tailwind 4 (repo `aestheticks/aestheticks`, assets in `public/brand/mark.png` and `wordmark.png`).
Reference keys: **HUGE** (hugeinc.com), **KHWD**, **ARYZ** (aryz31), **RNO1-W** (rno1 /work), **RNO1-CS** (reach-talent / takeup), **RNO1-A** (about/services/connect), **KOTO** (amazon case study), **CLAY** (joe & the juice), **SAND** (sandwich.co), **TASTE** (the user's standing feedback).

---

## 0. Conflict resolutions (decided)

| Conflict | Decision | Why / from |
|---|---|---|
| Page ground: HUGE white→black flip, RNO1/KOTO all-black, ARYZ banding, KHWD single cream | **One cream ground (#EADFC4) for every section of both pages.** The only full-bleed flip is the footer (deep green), done as a curtain reveal. Colour elsewhere comes in contained plates (cards, panels) that sit on the cream. | KHWD + TASTE (one ground). HUGE: at most one deliberate flip. |
| Dark clients band (KHWD) | Rejected. Clients stay on the cream ground as a hairline logo lattice. | TASTE |
| Showreel: a hero slot (brief) vs persistent PiP (HUGE) | **Both, in sequence.** The reel plate is the WOW object inside the hero's first viewport. Once it scrolls out, a minimisable PiP takes over, shown only over sections without dense text. | brief + HUGE; HUGE avoid list (PiP covered text) |
| Work presentation: HUGE/KHWD pinned horizontal track, RNO1 uniform 3:2 grid, ARYZ variable ratio, SAND 3-up strips | **No horizontal pinning.** A vertical 12-col grid with feature rows (full width) and pairs (6+6). Each frame uses the cover's true ratio, chosen from 16:9, 3:2, 4:5 and 1:1. The two cards in a pair always share a ratio. | TASTE (no crop, true aspect); HUGE/KHWD avoid (dead pin scroll); RNO1-W avoid (orphans, monotony) |
| Margins: 24/32/40/48/75/144 | **40px at 1440, 20px at 390**, one left axis | HUGE grid; every reference's "inconsistent axis" avoid note |
| Nav: always fixed (HUGE), none (KHWD), hidden until after hero (SAND), hide-down/show-up (RNO1/CLAY) | **Fixed header, visible on load. Hides on scroll down and shows on scroll up. Inverts over green.** | RNO1-W + HUGE invert; KHWD/CLAY avoid |
| Floating elements: ARYZ rotating badge + orange bubble, HUGE PiP | **PiP only.** No badge or bubble. | ARYZ avoid ("keep only one") |
| Signature device: SAND rainbow underline bars, KHWD serif-italic word swap, HUGE full stops | **Pinyon Script word swap only**, at most 1 per viewport and 6 per page. No underline bars and no full-stop device. | KHWD; HUGE avoid (don't copy voice) |
| Display contrast: RNO1 tonal grey display (≈2.5:1) | Display type is always solid green (≥6:1). There is no tonal or ghost display text, except the footer wordmark artwork, which is decorative and has an accessible label. | RNO1 avoid |
| Buttons: KHWD square 1px outlines vs pills (HUGE/ARYZ/RNO1) | **Pills** for actions. The **1px green outline** ("stationery" feel) is kept for chips, secondary buttons, tiles and inputs. | ARYZ/HUGE pills; KHWD outline |
| Filter: RNO1 centred dropdown vs visible chips | **Visible, left-aligned chips on the A1 axis, filtering by service.** | RNO1-W avoid; HUGE/RNO1-A chip style |
| Case-study title: RNO1 (idea is H1, client is eyebrow) vs CLAY (client name in black) | **H1 = client name in black (#141414). The idea line is the lede directly under it.** | CLAY (client asked for brand name in black) |
| Mobile display: RNO1/ARYZ marquee fragments, SAND vw collapse | **Clamped sizes with floors** (H1 ≥44px). No marquees on titles. | RNO1-A/SAND avoid |

---

## 1. Design tokens

### 1.1 Colour roles
| Token | Hex | Role |
|---|---|---|
| `--ground` | #EADFC4 cream | Page ground on every page and section |
| `--paper` | #F4EEDF | Raised surfaces on the ground: tiles, inputs, secondary cards (derived) |
| `--ink` | #11574A deep green | All headings, body copy, rules, primary button fill, footer ground |
| `--ink-press` | #0B3A31 | Hover and pressed state of green fills (derived) |
| `--ink-muted` | #3F6158 | Secondary text at any size (5.18:1 on cream) (derived) |
| `--ink-muted-lg` | #5D8775 | Two-tone descriptor, **≥24px only** (3.06:1, AA large) (derived) |
| `--black` | #141414 | Case-study client names; black logo variant |
| `--accent` | #E03890 magenta | Script words ≥40px, the cursor disc, PiP ring, focus-free decoration. **Never small text.** |
| `--accent-text` | #B8236F | Magenta for small text on cream or paper: mono indices, metric chips, eyebrows (4.52:1) (derived) |
| `--highlight` | #D2DB76 lime | Accent on green surfaces: labels, active states, CTA hover fill, script words on green |
| `--blush` | #F3B9DD pink | Plate colour (testimonials, service card, placeholders); text on it is green |
| `--on-ink` | #EADFC4 | Text on green |
| `--on-ink-muted` | #CFC9AE | Secondary text on green (5.08:1) |
| `--rule` | rgba(17,87,74,.18) | Hairlines on cream |

**Approved pairings (WCAG 2.2):** green on cream 6.38 · green on paper 7.30 · green on lime 5.69 · green on pink 5.15 · cream on green 6.38 · lime on green 5.69 · #CFC9AE on green 5.08 · #B8236F on cream 4.52 · #3F6158 on cream 5.18 · black on cream ≈14.
**Forbidden:** magenta text on green (2.07). Magenta text under 24px on cream (3.09). Any text on magenta under 24px (cream 3.09, white 4.09). Lime or pink text on cream (1.1–1.2). Opacity-based descriptors (65% green = 3.06, which fails for body text; use the solid tokens).

**Project plate tints** (card frame grounds and lazy placeholders, assigned per project): `#D2DB76`, `#F3B9DD`, `#DCCFAE` (cream −8%), `#11574A`. From: RNO1-W placeholder idea, softened per its avoid note.

### 1.2 Texture
- Fine monochrome film grain: a 256px PNG tile rendered from SVG `feTurbulence` (baseFrequency .85, 3 octaves). It is a **background-image layer** on `body` and on coloured plates (opacity .07 multiply on cream, .10 soft-light on green). Because it is a background and not an overlay, photos and video sit above it, so **grain never covers media**. It is static, not animated. From: TASTE; ARYZ (grain only on flat grounds).

### 1.3 Typography
Families: **Montserrat** (Nexa stand-in) 700/800 for display, headings and uppercase labels. **Mulish** (Europa) 400/500/600 for body. **Pinyon Script** (Bethany) 400 for the accent word only. **Fragment Mono** 400 for numbers, data and meta. Load with `next/font`, using `display: swap` and size-adjusted fallbacks.

| Token | Family/weight | Size (clamp; value at 1440 / 390) | LH | Tracking | Use |
|---|---|---|---|---|---|
| `d1` | Montserrat 800 | clamp(44px, 7.6vw, 112px) → 109 / 44 | .92 | −.04em | Hero H1 |
| `d-work` | Montserrat 800 | clamp(96px, 21vw, 300px) → 300 / 96 | .86 | −.05em | Work page H1 |
| `d2` | Montserrat 800 | clamp(40px, 6.4vw, 92px) → 92 / 40 | .95 | −.035em | Section openers |
| `d3` | Montserrat 700 | clamp(28px, 3.9vw, 56px) → 56 / 28 | 1.05 | −.025em | Manifesto, values, CTA card heads |
| `h3` | Montserrat 700 | clamp(22px, 2.2vw, 32px) → 32 / 22 | 1.1 | −.015em | Step titles, card client names (24 fixed on cards) |
| `lede` | Mulish 500 | clamp(18px, 1.6vw, 24px) → 23 / 18 | 1.4 | −.01em | Supporting lines, card one-liners |
| `body` | Mulish 400 | clamp(16px, 1.2vw, 18px) → 17 / 16 | 1.55 | 0 | Paragraphs (measure ≤ 62ch) |
| `small` | Mulish 500 | 14px | 1.5 | 0 | Captions, legal |
| `label` | Montserrat 700 caps | 12px (11 on mobile) | 1.2 | +.14em | Nav, buttons, chips |
| `mono` | Fragment Mono caps | 12px | 1.4 | +.04em | Meta rows, indices, eyebrows, clock |
| `stat` | Fragment Mono | clamp(56px, 7.2vw, 104px) | 1.0 | −.03em | Outcome numbers |
| `script` | Pinyon Script | 1.2× the surrounding size, min 40px | .8 | 0 | One accent word inline; colour `--accent` on cream, `--highlight` on green |

Scale is intentionally varied: d1 > d2 > d3, so section openers do not all shout at one size (HUGE avoid). Uppercase is used only for `label` and `mono` (CLAY avoid). Hierarchy inside UI chrome comes from colour (green vs muted) as well as size (KOTO, RNO1).

### 1.4 Spacing
`4 · 8 · 12 · 16 · 24 · 32 · 40 · 56 · 80 · 120 · 160`
- Section padding Y: `clamp(80px, 11.1vw, 160px)`, which is 160 at 1440 and 80 at 390. This caps HUGE's 197 and avoids SAND's ~300px dead gaps.
- Heading → content: `clamp(32px, 3.9vw, 56px)`. From: HUGE (60).
- Card row gap: 80 desktop / 48 mobile. From: ARYZ (≈79), RNO1-W (64).
- Radius: card 12 · plate/large card 20 · input 8 · pill 999.

### 1.5 Grid
| | 1440 | 390 |
|---|---|---|
| Margins | 40 | 20 |
| Content | 1360 (max 1600, centred above 1680vw) | 350 |
| Columns | 12 × 91.33 | 4 × 78.5 |
| Gutter | 24 | 12 |

Margin token: `clamp(20px, 4vw, 40px)`. Container: `width: min(100% - 2*margin, 1600px)`.

**Axes (1440)**, used on every page:
- **A1 = x40** (col 1): logo, all headings, card left edges, filters, footer contact. From: HUGE master axis.
- **A2 = x732** (col 7): nav links, CTAs beside a heading, supporting paragraphs, footer column 2. This axis converges across ARYZ (720–775), CLAY (728), KOTO (col 7) and RNO1 (720 footer).
- **A3 = x1078** (col 10): route list, meta columns. From: HUGE (1072).
- **Right edge = x1400**: header CTA, grid edge, clock.
Column starts: 40 / 155 / 271 / 386 / 501 / 617 / 732 / 847 / 963 / 1078 / 1193 / 1309. A 6-col span is 668. 16:9 at full width is 1360×765. 4:5 at half width is 668×835. 3:2 at half width is 668×445.
Mobile: one axis at x20. All splits stack.

### 1.6 Motion tokens
- `--ease-out: cubic-bezier(.16,1,.3,1)` for all reveals. `--ease-io: cubic-bezier(.65,0,.35,1)` for morphs and the deck.
- Durations: micro 180ms · UI 300ms · reveal 700ms · hero 900ms · page morph 600ms.
- Reveal = opacity 0→1 + translateY 24px. Line mask-rise = translateY 105%→0 inside `overflow: clip`. Each plays once and triggers at 15% visibility.

---

## 2. Header (shared)

**Desktop (1440):** height 72, fixed, `z 50`.
- Logo: green slashed-A mark + serif-italic wordmark, 28px tall, at A1 (x40, vertically centred). Links to `/`. From: KOTO/CLAY avoid notes (keep the logo on the axis).
- Links: Work · Services · Approach · About, set as `label` 13px with a 40px gap, **starting at A2 (x732)**. Active link has a 2px `--accent-text` underline, 6px offset.
- CTA: "Let's talk" pill, 44×(auto, 24px h-pad), green fill, cream `label`, right edge at x1400. Hover: lime fill with green text, 180ms. From: HUGE pill.
- Background: none at scroll 0. Once scrolled, a **progressive blur band**: `backdrop-filter: blur(14px)` + `background: rgb(234 223 196 / .72)`, masked by a linear gradient fading out over the bottom 24px, so there is no hard bar. From: HUGE.
- Behaviour: hides (`translateY(-100%)`, 300ms `--ease-out`) after 120px of downward scroll; shows on any upward scroll ≥8px; always shows at top and when focus enters it. From: RNO1-W, CLAY avoid.
- Theme invert: if the element under the header is `[data-theme="green"]` (footer, green plates), links switch to cream, the logo to its cream variant, the CTA to cream fill with green text, and the blur tint to green/.72. 200ms colour transition. From: HUGE.

**Mobile (390):** height 64. Mark + wordmark 24px tall at x20. A **"Menu" text pill** (40px tall, 1px green outline, `label`) right-aligned to x370 (text label, no hamburger icon: from RNO1/HUGE). Same hide/show behaviour.
- Menu sheet: a full-screen green panel with grain, entering with clip-path from top-right, 500ms `--ease-io`. Links are Montserrat 800 at 40px in cream, 56px pitch, mask-rising with a 60ms stagger. A lime "Start a project" pill sits below. At the bottom: mono email, WhatsApp and Mumbai clock. The toggle label swaps to "Close". It has a focus trap, closes on Esc, locks body scroll and returns focus to the toggle.

---

## 3. Landing page

Order follows the brief. Every section is on `--ground`. Section `id`s match the route list.

### L0. Load
- **No preloader.** The hero is in the SSR HTML and visible with JS off. KHWD avoid (3s blank).
- On the first visit of a session only, a **6px four-colour edge frame** (green top, magenta right, lime bottom, pink left) retracts to 0 in 700ms `--ease-io` while the hero lines rise. Skipped for repeat visits and reduced motion. From: SAND (curtain border).

### L1. Hero / banner (first viewport 1440×900)
Layout (y values at 1440×900):
- y112: **meta row**. `mono` "BRANDING · SOCIAL · LAUNCHES · EVENTS" at A1. Right-aligned to x1400: "MUMBAI · 20:34 IST", a live clock, `--ink-muted`. From: KOTO clock.
- y160: **H1 `d1`** at A1, 2 lines, spanning up to 12 cols: "We make brands / people *talk* about." The script word "*talk*" is Pinyon in magenta at 1.2× size, sitting 0.08em below the baseline. **Max 18 characters per line at 1440**; copy is editable but must keep this limit.
  - **Rotating script word** (from HUGE statement): talk → swipe → queue → talk, with a 1.6s hold per word and a 500ms vertical slot transition (`--ease-io`). It **stops on "talk" after one cycle (≈4.8s)**, which satisfies WCAG 2.2.2. Rotating spans are `aria-hidden`; the H1's accessible text is static.
- y408: **support row**. `lede` at A1, cols 1–5 (max 553px), 2–3 lines: who we are, Mumbai, the founders. At **A2**: primary pill **"Start a project"** (56px tall, green/cream, → glyph) + 24px gap + secondary text link **"See the work ↓"** (`label`, 1px underline, scrolls to `#work`).
- y536: **Reel plate, the WOW set piece.** A1 to x1400, 1360×765 (16:9), radius 20, ground `#11574A`. About 364px of it is visible in the first viewport, so real work appears above the fold (brief: "show strong work early"; TASTE: WOW early).
  - Content: a muted autoplay montage of 25–40s with hard cuts every ~1.2s (KOTO sizzle). Footage: Coco Marina armchair on Kihim, Atlantis reel, August Villas, Mostly Run Club. H.264 + WebM, ≤4MB, AVIF poster, `preload="metadata"`.
  - Spec captions inside the plate (from KOTO): `mono` cream at 20px inset, top-left "SHOWREEL 2026", top-right "0:42 · 9 PROJECTS".
  - Bottom-left, 20px inset: a glass pill "▶ Play with sound" (cream/20 fill + blur, cream `label`). Bottom-right: a 32px circular pause button (KOTO).
  - Click → fullscreen lightbox player with sound and native controls; Esc closes.
  - Videos are shown uncropped: the montage is cut natively at 16:9, and mobile gets a separate 4:5 edit (never a crop of the 16:9). From: TASTE.
- Motion: H1 lines mask-rise 900ms, stagger 90ms, start at 100ms. The script word fades and drops 12px, 600ms, at 500ms. Meta row and support row fade up 700ms at 350ms. The plate rises 24px with a fade, 800ms, at 300ms. **Everything is settled by 1.4s.** From: RNO1-CS intro stagger.
- **Mobile:** meta row shows only "MUMBAI · IST" (y84). H1 at 44px over 3 lines ("We make / brands people / *talk* about."). Lede is full width. CTAs stack full width (52px tall, 12 gap). The reel plate is 350×438 (4:5 edit), radius 12, positioned so its top ~120px shows in the first viewport.

**PiP (persistent showreel), from HUGE:**
- Appears when the hero plate's bottom passes the viewport top: 320×180, radius 12, 2px `--accent` ring, bottom-right 24px from the edges, fade-up 400ms. Muted loop of the same reel. Click → lightbox. Has a ✕ minimise control (persisted in sessionStorage) that collapses it to a 48px magenta disc with a ▶.
- **Shown only over** sections tagged `data-pip="ok"`: Intro, Clients, Values. **Hidden** (fade 200ms) over Selected Work, Services, Process, Proof and Closing, and hidden before the footer.
- On mobile and under reduced motion there is no PiP: the hero plate already serves as the reel.

### L2. Agency intro / headliner (`#intro`)
- `mono` eyebrow at A1: "01 — WHO WE ARE" in `--accent-text`.
- **Manifesto** `d3` (56px) at A1, cols 1–8 (w 784), 4–5 lines. **Two-tone**: the first sentence in `--ink`, the rest in `--ink-muted-lg` (allowed because it is ≥24px). From: HUGE two-tone, RNO1 two-tone lead.
- **Route list** at **A3 (x1078)**, top-aligned to the manifesto's first line. 5 links in Montserrat 700 22px, 44px pitch, each followed by →: "See the work", "What we do", "How we work", "Who we've worked with", "Start a project". Hover: arrow moves 4px right (180ms) and a 1px underline draws left→right (300ms). From: HUGE route list (the brief's "clear routes").
- Motion: a scroll-scrubbed word colour sweep on the manifesto. Each word starts at #BFC2A6 and ends at its final tone, over section progress 15%→60% (CSS `animation-timeline: view()`, IntersectionObserver fallback). Route links fade up with a 60ms stagger. From: HUGE.
- Mobile: manifesto at 28px; route list stacks below with a 32px gap, 20px links, 48px pitch (touch target).

### L3. Selected Work (`#work`): 5 projects
**Header row** (ARYZ header pattern + HUGE count):
- At A1: `d2` "Selected work" + `mono` "(05)" in `--accent-text`, set as a superscript.
- At A2, bottom-aligned to the heading: `body` 2-line intro (max 480) + outline pill "All work (24) →" (44px tall, 1px green border; hover: green fill with cream text).

**Grid** (the same `WorkCard` component as `/work`, so both pages share one system; from RNO1-CS):
| Row | Cards | Media ratio | Project |
|---|---|---|---|
| 1 | 12-col feature | 16:9 (1360×765) | **Coco Marina, Alibag**: "We took the walls down." |
| 2 | 6 + 6 | 4:5 (668×835) | **Atlantis Pool Solutions**: "From 200 to 50,000+ followers." · **August Villas, Karjat**: "80 villas. Sold out." |
| 3 | 6 + 6 | 3:2 (668×445) | **Mostly Run Club**: events + brand (one-liner TBC) · **Duke & D'or** (one-liner TBC) |

Row gap 80, column gap 24. Vertical 9:16 reels (Atlantis) sit **contained** inside a 4:5 plate of the project tint, centred at 86% of plate height with radius 12, never cropped (from KOTO/RNO1 plates; TASTE).

**WorkCard anatomy** (see §5.2) · Motion: each row fades up 700ms; the cards in a pair stagger by 120ms.
Mobile: single column, each card at its own ratio, 48px gap. The "All work" pill moves below the last card, full width.

### L4. Services (`#services`): sticky card deck
From HUGE (sticky stack), with KHWD/RNO1-A content structure. The cap is met because every ~600px of scroll brings in a new card, so there is no empty pin distance.
- Header: `d2` "What we *do*" (script word "do") at A1; `body` intro at A2.
- 5 cards, each 1360 wide × min 480 tall, radius 20, padding 56, with grain. `position: sticky; top: calc(96px + i*24px)`. The spacer between cards is 120px.
  | # | Service | Card ground | Text |
  |---|---|---|---|
  | 01 | Branding & identity | green | cream; index + script in lime |
  | 02 | Social media | pink | green; index `--accent-text`? No: green (5.15) |
  | 03 | Launch campaigns | lime | green |
  | 04 | Performance marketing | paper + 1px `--rule` | green; index `--accent-text` |
  | 05 | Events & experiences | green | cream |
- Card layout: top-left `mono` "01 / 05". **Left (cols 1–6):** service name in `d2` 80px, max 2 lines; anchored at the bottom, a one-line promise in `lede` 24px. **Right (A2, cols 7–12):** deliverables as a **hanging list** with 8px square bullets outdented 18px so the text stays flush on A2 (Mulish 18/1.5, 36px pitch). Below it, a `mono` proof line: "SEEN IN → Atlantis Pool · Atharva Realty", with linked project names. From: RNO1-A hanging bullets.
- Depth: when a card is covered, it scales to `1 - .025*depth` and gets a 6% darkening overlay per step, driven by scroll with `--ease-io`. From: HUGE.
- Mobile: still sticky, with `top: 76px + i*12px`, padding 24, names at 40px; the deliverables list sits below the promise; card min-height 440.
- Reduced motion: no sticky; a plain stack with a 16px gap and no scaling.

### L5. How we work (`#approach`): 5 steps
The steps are named to match the case-study beats, so the process reads as one system (Challenge → Observation → Idea → Execution → Outcome).
- **Sticky left (cols 1–5):** `d2` "How we *work*"; `body` 3 lines; a text link "Not sure where to start? Book a call →". `position: sticky; top: 120px`. From: CLAY (sticky text + scrolling column).
- **Right (A2, cols 7–12):** 5 rows, each with a 1px green rule on top and 40px vertical padding. Row anatomy: `mono` "STEP 01 / 05" → `h3` title → a **witty parenthetical** in Mulish italic 18 `--ink-muted` (from KHWD) → `body` 2–3 lines.
  - 01 The brief *(we ask the awkward questions first)*, 02 The dig, 03 The idea, 04 The make, 05 The proof. Parenthetical copy is TBC.
- Motion: when a row crosses viewport centre, its rule draws left→right (600ms) and its step number turns `--accent-text`.
- Mobile: no sticky; heading, then the rows.

### L6. Clients (`#clients`)
- Header: `d2` "Who we've *worked* with" at A1; a `mono` count "19 BRANDS AND COUNTING" at A2.
- **Hairline lattice**: 5 cols × 4 rows of cells, 272×160 each, with 1px `--rule` borders and no fills. Logos are single-colour green SVGs at max 44px tall / 140px wide, shown at 70% opacity; hover goes to 100% and reveals a `mono` sector caption at the bottom of the cell (200ms).
  - Logo order: Atlantis Pool Solutions, Atharva Realty, Coco Marina, August Villas, Duke & D'or, Energise, Waywell, Mostly Run Club, Etherreal, Tasmmay, Neelow, With Love Lila, Niche Tea, Vakratunda, Acadzo, Raju ki Chai, Wowel Tours, Nirali NG, Zanuff.
  - The 20th cell is a "Your logo here? →" link in Montserrat 700 18 to the contact form. It gets a pink fill on hover.
  - From: ARYZ 5×2 pitch, HUGE tile wall. KHWD's dark marquee is rejected (TASTE, and marquees hide logos).
- Motion: cells fade in along a diagonal with a 30ms stagger.
- Mobile: 2 cols × 175px cells (8 visible) + a "Show all 19" toggle that expands in place (`aria-expanded`).

### L7. Core values (`#values`)
- Header: `d2` "Five things we won't *budge* on".
- 5 rows separated by 1px rules, 40px vertical padding. Each row: **left (A1, cols 1–6)** `mono` index + value name in `d3` 56px; **right (A2, cols 7–11)** `body` 2-line explanation. Values: Bold, not loud · Thoughtful · Warm · Witty · Curious (copy TBC).
- Motion: value names mask-rise 700ms; explanations fade 150ms later.
- Mobile: name 28px, explanation directly below, 24px padding.
- From: RNO1-A (text on A2), KOTO (divider rows). KHWD's sticky-text + rising-card treatment is not reused here because Process already uses sticky.

### L8. Proof: numbers + testimonials (`#proof`)
**Numbers** (SAND "We got numbers too", KHWD stats now linked to work):
- `d2` "We have *receipts*" at A1.
- 2×2 grid; each cell spans 6 cols with a 1px top rule and 32px padding:
  - `8.2M` "views on one reel": ATLANTIS POOL →
  - `200 → 50K+` "followers": ATLANTIS POOL →
  - `₹1,750 → ₹150` "cost per lead": AUGUST VILLAS →
  - `80/80` "villas sold out": AUGUST VILLAS →
- Each cell: `stat` in green → `lede` label → `mono` client link in `--accent-text`, linking to the case study. This fixes KHWD's orphaned stats.
- The final value is in the SSR HTML. The count-up (1.2s `--ease-out`, once) is an enhancement only.

**Testimonials** (contained plate, no ground switch):
- A pink `--blush` plate, 1360 wide, radius 20, padding 80, with grain.
- A Pinyon “ mark in magenta at 160px at the plate's top-left. Quote in Montserrat 600 40/1.2 green, cols 2–10 (start x155). Attribution in `mono`: "MALLIKA? NO, THE CLIENT · BRAND · ROLE".
- 3–4 quotes. **No autoplay.** Prev/next 48px circle buttons (1px green outline) at bottom-right, plus dash pagination (30×3px; active green, inactive green/25). Slide crossfade 400ms. From: SAND dashes.
- Mobile: plate padding 24, quote 24px, controls below.
- Quote copy and attributions are TBC (client to supply).

### L9. Closing CTA (`#start`)
Two equal cards, 6+6 (668×480), gap 24, radius 20. From: HUGE CTA pair.
- **Card A, "Start a project"**: green ground with grain. `mono` lime eyebrow "START A PROJECT". `d3` cream "Got a brief? Or just a *hunch*?" with the script word in lime. Below it, the email in `lede` cream.
- **Card B, "See the work"**: paper ground with a 1px `--rule` border. `mono` `--accent-text` eyebrow "THE WORK". `d3` green "24 projects. Zero filler."
- Both have a **64px circle-arrow button** at bottom-left, 40px inset, 1px border in the text colour. On hover or focus it morphs to a pill of 64×240 (400ms `--ease-io`): fill lime (A) or green (B), with a marquee label ("Let's talk · Let's talk ·" or "See the work ·") moving at 40px/s. The whole card is the link.
- Mobile: cards stack, 350×360; the circle stays a circle (no hover).
- Reduced motion: the pill morph happens without the marquee.

Then the footer (§6) is revealed beneath via the curtain.

---

## 4. Work page (`/work`)

### W1. Header
- y128: `mono` breadcrumb "AESTHETICKS / WORK" at A1 (from KOTO).
- **H1 "Work"** in `d-work` (300px at 1440), solid green, at A1, lh .86. Superscript `mono` "(24)" in `--accent-text` at the word's top-right. A Pinyon "*lately*" in magenta at 96px overlaps the bottom-right of the "k" by about 0.15em (decorative, `aria-hidden`). The H1 leaves the right ~45% empty. From: RNO1-W (giant word, asymmetric), HUGE (count). RNO1's tonal grey is rejected for contrast.
- 56px below: a **two-tone subline** `lede` 24/36, cols 1–7: the lead clause in green, the rest in `--ink-muted`. Example: "Launches, feeds and brands we've built. / Pick a service to narrow it down." From: RNO1-W.
- Motion: per-letter mask-rise on "Work" (translateY 105%→0, 700ms `--ease-out`, 50ms stagger). The subline's lead clause fills from #BFC2A6 to green over 700ms, starting at 400ms. From: RNO1-W.
- Mobile: "Work" at 96px (no marquee), the script word at 40px, subline at 18px.

### W2. Filter (one system: **service**)
- A row of chips on A1, 40px below the subline: **All (24) · Branding · Social · Launch campaigns · Performance · Events**. Each count is in `mono` inside the chip.
- Chip: 44px tall, 0 20px padding, `label` 12px, 1px green border, radius 999. Hover: `--paper` fill. **Active:** green fill, cream text. `button[aria-pressed]`.
- The row is **sticky** under the header: `top: 0` (or 72 when the header is visible). Once stuck it gets a cream + grain background and a 1px bottom `--rule`.
- Behaviour: client-side filtering with the URL synced (`?service=social`) and shareable. A live region announces "Showing 8 projects". Industry is shown only in card meta, never as a second filter.
- Transition: View Transitions API with a 300ms reflow. Outgoing cards fade in 150ms; incoming cards fade up 24px over 300ms with a 40ms stagger. Without VT support: instant swap plus fade-up.
- Mobile: a horizontally scrolling chip row with `scroll-snap` and a 24px cream fade mask at the right edge.
- From: RNO1-A chip style, HUGE pills, KHWD outline. RNO1-W's dropdown is rejected.

### W3. Grid rhythm
- 12-col grid. Column gap 24, row gap 80. It starts 64px below the filter.
- **Repeating 5-card cycle:** a **feature** (12 cols, 16:9 or 3:2) → a **pair** (6+6, both 4:5) → a **pair** (6+6, both 3:2). Pair ratios come from the CMS `coverRatio` field and must match within a pair; the build validates this.
- **Feature slots accept full case studies only.** Showcases fill pairs.
- **No orphans:** if a filter leaves a single last card, it renders as a 12-col feature at its own ratio (RNO1-W avoid).
- Media frames reserve `aspect-ratio` (no CLS). The placeholder is the project tint plus a 24px blur-up LQIP. From: RNO1-W placeholders (softened), ARYZ mobile-gap avoid.

### W4. Ordering (default "All", editorial by strength)
1 Coco Marina, Alibag (feature) · 2 Atlantis Pool · 3 August Villas, Karjat · 4 Mostly Run Club · 5 Duke & D'or · 6 Energise (feature) · 7 Atharva Realty · 8 Waywell · 9 Acadzo · 10 Etherreal · 11 Student housing campaigns (feature, if upgraded to a case study, otherwise a pair) · 12 Tasmmay · 13 Neelow · 14 With Love Lila · 15 Niche Tea · 16 Vakratunda · 17 Raju ki Chai · 18 Wowel Tours · 19 Nirali NG · 20 Zanuff.
- **Full case studies:** Coco Marina, Atlantis, August Villas, Mostly Run Club, Duke & D'or, Energise. **Showcases:** all others. The client can promote a showcase later.
- Within a filtered view the same relative order holds.

### W5. Closing
"Didn't see your industry? *Good.*" in `d3` at A1, then the **L9 closing CTA pair** (reused), then the footer.

---

## 5. Shared components

### 5.1 Two formats
| | Full case study | Short showcase |
|---|---|---|
| Card badge (meta row) | `mono` "CASE STUDY" in `--accent-text` | `mono` "SHOWCASE" in `--ink-muted` |
| Metric chip | required | optional |
| Grid slot | feature or pair | pair only |
| Page | title block → hero → stat row → 5 beats (Challenge / Observation / Idea / Execution / Outcome) → gallery → next | title block → hero → one paragraph → gallery (3 tile types) → next |

### 5.2 WorkCard anatomy (landing + work)
1. **Media frame**: radius 12, background = project tint, `aspect-ratio` from the CMS, `object-fit: contain` (the asset is exported at its slot ratio, so contain never shows bars except on reels, which are deliberately plated). Video covers play muted only when ≥50% in view and pause when out of view; poster first. From: RNO1-W, TASTE.
2. 16px below: **title line** (two-tone, one baseline on desktop): client name in Montserrat 700 24px green + one-liner in Mulish 500 20px `--ink-muted-lg`. On mobile they stack on two lines. From: RNO1-W caption, HUGE two-tone.
3. 8px below: **meta row**, `mono` 12px. Left: services · industry · year, e.g. "SOCIAL · POOLS & WATER · 2024". Right (aligned to the card's right edge): badge (§5.1) + metric chip, e.g. "8.2M VIEWS", in `--accent-text` with a 1px `--accent-text` border, 24px tall, radius 999. From: ARYZ meta line, KHWD tags.
4. The whole card is one `<a>`, with an accessible name of "{Client}: {one-liner}".

**Hover (pointer: fine only):**
- The frame insets to `scale(.97)` while the media scales to `1.05` inside (counter-zoom). 400ms `--ease-out` in, **220ms out** (no double hover states).
- An **80px magenta disc** follows the cursor (lerp .18) with a cream → arrow (28px; graphic contrast 3.09 ≥ 3:1). From: RNO1-W.
- The client name underlines (1px, drawn in 300ms).
- Touch: no hover. All info is always visible (ARYZ avoid: info hidden behind hover).
- Focus-visible: a 2px `#0E2B25` outline at 4px offset on the frame, plus the same inset state.

### 5.3 Card → case-study hero continuity
- **Navigation morph:** the card's media frame and the hero media share `view-transition-name: media-{slug}`, and the client name and H1 share `title-{slug}`. 600ms `--ease-io`. The rest of the page crossfades in 200ms. The hero media **is the same asset** as the card cover. From: RNO1-CS (hero = thumbnail).
- Fallback (no VT support, or reduced motion): a standard navigation; the hero media rises 24px and fades in over 700ms.
- **Case-study hero anatomy (1440):**
  - y128: an 8px magenta square + `mono` eyebrow "CASE STUDY · REAL ESTATE · 2025" at A1 (from RNO1-CS square bullet).
  - y176: **H1 = client name** in Montserrat 800 `clamp(48px, 6.4vw, 92px)`, **#141414**, at A1 (CLAY).
  - 24px below: the **idea line** as `lede` at 28px, two-tone, cols 1–8 (e.g. "We took the walls down. / A launch built around one armchair on Kihim beach.").
  - At A3 (cols 10–12), top-aligned to the H1: `mono` Details list (services, year, timeline, team) at a 28px pitch. On mobile it moves *above* the idea line (RNO1-CS mobile).
  - 40px below: the **hero media**, 1360 wide at its true ratio, radius 12. Rises 24px with a fade, 800ms, after the title.
  - Directly under it: a **3-up stat row** (cols 4+4+4) of `stat` numbers with `lede` labels, so outcomes surface early (KOTO avoid).
  - The case-study pages keep the cream ground. Beats use `mono` "01 — CHALLENGE" labels, two-tone paragraphs at A2 (KOTO/CLAY), and a gallery with 3 tile types (full 16:9, full 3:2, half 1:1) at a 24px gap on palette plates (RNO1-CS).
  - The page ends with a **"Next up"** block: `mono` label, the next client name in `d2` with →, and its cover at its ratio; the whole block is the link. From: KOTO/CLAY.

---

## 6. Footer (shared)
- The single full-bleed **theme flip: green #11574A with grain**, `data-theme="green"`.
- **Curtain reveal**: the footer is `position: sticky; bottom: 0; z-index: 0` under `<main>` (cream, `z 1`), so the page lifts off it. Disabled when the footer is taller than the viewport (mobile) or under reduced motion. From: HUGE.
- Layout (1440, padding 120 top / 40 bottom):
  - Row 1 at A1: a Pinyon "*Say hello,*" in lime at 56px, then the **email** in Montserrat 800 `clamp(32px, 4.4vw, 64px)` cream. Hover: 2px lime underline drawn in 300ms.
  - Row 2 (80px below), three columns, each with a `mono` lime heading:
    - **Contact** at A1 (cols 1–4): phone, WhatsApp, studio address in Mumbai (`body` cream).
    - **Pages** at A2 (cols 7–8): Work, Services, Approach, About, Contact (Montserrat 700 22px cream, 44px pitch).
    - **Elsewhere** at A3 (cols 10–12): Instagram, LinkedIn, Behance (same style).
  - Row 3 (120px below): **the logo wordmark artwork in lime**, scaled to the full 1360 width (`aria-label="Aestheticks"`). It bookends the hero H1 and closes on the mark (from KHWD watermark and HUGE "Bye." bookend). As it enters, it rises from a mask (900ms).
  - Bottom bar (32px below, 1px `--on-ink-muted` rule above): `mono` 12 `--on-ink-muted`: "© 2026 AESTHETICKS" · "MUMBAI 20:34 IST" · "PRIVACY" · "BACK TO TOP ↑" (right-aligned).
- Mobile: 20px margins, columns stacked (32px gaps), email at 32px, the wordmark at 350px wide.
- The footer keeps the **40/20 axis** (HUGE avoid: its 24px footer margin broke the axis).

---

## 7. Motion principles
1. **One easing family, one reveal grammar** (fade + 24px rise, or line mask-rise) everywhere. From: RNO1-A (single motion signature).
2. **Display moves; body doesn't.** Only `d1`/`d2`/`d-work` and card media animate beyond a fade.
3. **No scroll-jacking.** Sticky positioning only, and no section holds the viewport without content changing (HUGE/KHWD/ARYZ avoid). Scroll-linked effects use CSS scroll-driven animations with an IntersectionObserver fallback.
4. **Content is visible by default.** Hidden initial states apply only under `html.js-ready`; a 2s safety timeout forces everything visible. From: RNO1-A/CLAY avoid.
5. **Media budget:** one autoplay video in the first viewport (the hero reel). All other video plays in view only and pauses out of view. With `Save-Data` or `prefers-reduced-data`, posters only. From: SAND avoid (India mobile data).
6. Per-word timing caps: hero settled by 1.4s; reveals ≤900ms; hover ≤400ms in and ≤250ms out.

**Reduced motion (`prefers-reduced-motion: reduce`):** no edge wipe, mask-rises, translations or scale. Everything fades over 150ms or appears instantly. The rotating word stays static ("talk"). No scrubbed colour sweep (final colours shown). No PiP, and no video autoplay (poster + play button). No count-up. The services deck becomes a plain stack. No marquee on CTA pills. View transitions become a 150ms crossfade. No cursor disc (the arrow shows inline next to the client name on hover instead). No curtain.

---

## 8. Accessibility
- Contrast: only the pairings in §1.1. Magenta is decorative or large only; `--accent-text` covers small magenta text.
- Focus: `:focus-visible`, a 2px `#0E2B25` outline at 3px offset on cream surfaces and a 2px lime outline on green. Never removed.
- Targets ≥44×44 (chips 44, nav pill 44, mobile route links 48 pitch).
- Landmarks: skip link "Skip to content"; one `h1` per page; sections are `h2`; card client names are `h3`. `lang="en-IN"`.
- Script: Pinyon words are always part of real text; the meaning never depends on the script alone; script never appears below 40px.
- Video: every autoplay video has a visible pause control, plus `muted playsinline` and captions in the lightbox. The rotating word stops within 5s (WCAG 2.2.2).
- Filters: `aria-pressed` chips, a live result count, URL state, and full keyboard support (arrow keys move within the chip group).
- Carousel: no autoplay, labelled prev/next, `aria-roledescription="carousel"`, slides as `group` with "2 of 4".
- Menu sheet: dialog semantics, focus trap, Esc, focus return.
- Images: descriptive alt for work; `alt=""` for decorative tints. Logos in the lattice carry alt = the brand name.
- The PiP is never over text columns (section allow-list) and can be dismissed.

---

## 9. Copy rules (applied to all placeholder copy)
- Voice: bold, thoughtful, warm, witty, curious. Sentence case for headings. One joke per section at most (SAND: rationed wit).
- **Banned words:** curated, elevate, unleash, unlock, crafted. Also avoid slogans like "Radical. Results." (RNO1 avoid).
- One-liners describe the idea or outcome, not the deliverable ("We took the walls down.", not "Brand campaign for Coco Marina").
- Everything marked **TBC** (testimonials, the Duke & D'or and Mostly Run Club one-liners, process parentheticals, value explanations, footer contact details) needs client input before launch.
