# Build log

## 2026-12-13: Landing page + Work page (v1)

**Scope:** landing (`/`), work index (`/work`), 14 project pages (`/work/[slug]`), 404, shared header and footer.
**Stack:** Next 16.5.1 (App Router, Cache Components), React 19.3, Tailwind 4 (tokens only; the styling is plain CSS in `app/globals.css` and `styles/*.css`).

### Inputs used
- `Website FINAL.pdf`: sitemap, reference roles, page order, tone, banned words, founders' interview.
- Homepage copy doc: services (9), manifesto, principles (5), section headings, case-study copy.
- Drive project folders: 61 images and 2 Coco Marina films exported to `public/work/<slug>/`.
- `logos.zip`: mark and wordmark, converted to alpha masks in `public/brand/`.
- Live reference teardowns (8 sites, desktop and mobile captures): `docs/references/*.json`, synthesised into `docs/DESIGN_SPEC.md`.

### What was built
| Area | Files |
|---|---|
| Tokens, type, buttons, reveal grammar | `app/globals.css` |
| Header (hide on scroll down, inverts over green, mobile menu sheet), footer, cursor disc, lightbox, PiP | `components/Header.tsx`, `Footer.tsx`, `Enhancements.tsx`, `styles/chrome.css` |
| Landing: hero + reel plate, manifesto + route list, selected work, services index, 5-step sticky deck, client lattice, principles, numbers, closing CTA | `app/page.tsx`, `components/home/HeroReel.tsx`, `components/ClosingCTA.tsx`, `styles/home.css` |
| Work index with service filter (URL `?service=`, live region, arrow-key chips) | `app/work/page.tsx`, `components/work/WorkIndex.tsx` |
| Shared work grid and cards | `lib/rows.ts`, `components/WorkRows.tsx`, `WorkCard.tsx`, `Cover.tsx`, `styles/work.css` |
| Case study / showcase template | `app/work/[slug]/page.tsx` |
| Content | `lib/projects.ts`, `lib/site.ts`, `lib/image-dims.json` |

### Key decisions
- **No cropping anywhere.** Every frame uses its asset's own aspect ratio. Pairs are justified rows: both covers keep their true ratio and share one height. A lone last card pairs with a "your brand next" tile, so there are no orphans.
- **Hero WOW:** the 3:2 Coco Marina still with the 9:16 teaser playing in an inset card, plus "Play with sound" in a native `<dialog>`. A PiP shows only over the Intro, Clients and Principles sections (desktop only).
- **One cream ground** with fine film grain (a background layer, never over media). Green appears only in contained plates and the footer.
- Services is a sticky-aside index; How we work is the sticky card deck. They were swapped from the spec because the copy doc has 9 services.
- **Testimonials are omitted** until real quotes exist; none were fabricated.
- Fonts are the brief's alternates (Montserrat, Mulish, Pinyon Script, Fragment Mono) via `next/font`.

### Verification
- `npm run lint` → 0 problems. `npm run build` → 22 static pages, no errors.
- Playwright (Edge) at 1440×900 and 390×844 on home, work (and a filter), case and showcase pages, and the 404: no console errors and no horizontal overflow (the chip row scrolls by design).
- Fixed after the visual pass:
  - grain was too heavy; the tile was regenerated (mean alpha 2.6%);
  - the hero now puts the reel plate in the first viewport, with load animation instead of the scroll observer;
  - doubled section gaps;
  - mobile reel controls overlapped the reel card;
  - portrait case heroes were ~1700px tall (they now pair with the first gallery image);
  - the landing card repeated the hero still (it now uses another frame from the shoot).

### Open items (client input needed)
- Enquiry email, Instagram and LinkedIn handles, final domain (`lib/site.ts`, marked TBC).
- Testimonials (section ready to add), process-step parentheticals (`app/page.tsx`).
- Assets: August Villas and Atharva Realty imagery or films (type plates for now), Atlantis reels, client logo files for the lattice (text wordmarks for now).
- Project years (only Coco Marina 2026 and Energise 2025 confirmed).
- Licensed font files: Nexa, Europa, Bethany Elingston (swap to `next/font/local` in `app/layout.tsx`).
- Not built yet: About, Services and Contact pages; contact form (CTAs use `mailto:`).

---

## v2: Lenis, spacing, animated nav, bouncier motion (2026-12-13)

**Asked for:** Lenis smooth scroll, slightly more space, the pink/green mismatch logo at top left, an interactive animated nav bar, and bouncy, energetic motion instead of "very classy".

### What changed
| Area | Files |
|---|---|
| Lenis smooth scroll: singleton, scroll lock, hash links, popstate reset | `lib/lenis.ts`, `components/SmoothScroll.tsx`, `app/layout.tsx` |
| Mismatch badge logo: green disc with pink mark, swaps on hover and on green sections | `components/Logo.tsx`, `styles/chrome.css` |
| Nav: floating pill, a lime blob that follows hover and the current section (scrollspy), rolling labels, a CTA with a pulse dot; the wordmark collapses on scroll; mobile toggle morphs to an X; circular-reveal menu sheet | `components/Header.tsx`, `styles/chrome.css` |
| Spring and bounce easings via CSS `linear()` (`--ease-spring`, `--ease-bounce`) | `app/globals.css` |
| Spacing: `--section-y`, `--head-gap` and the new `--row-gap` raised about 10–15%; looser line-heights | `app/globals.css`, `styles/work.css` |
| Motion: reveals have spring overshoot and tilt; script words pop and wiggle; buttons, cards, chips and the reel card bounce; number count-up; the How-we-work deck tilts in | `globals.css`, `home.css`, `work.css`, `components/Enhancements.tsx` |
| New crossing marquee bands (lime and pink) after the hero, with a pause button; they pause when offscreen | `components/home/Marquee.tsx`, `styles/home.css` |

### Decisions
- **"Mismatch logo"** means the kit's Asset 11 (green disc, pink mark). On hover it spins and swaps to its twin, Asset 10.
- **The header never hides.** It compacts on scroll instead, because the nav is now a feature.
- **Hover transforms use individual `translate`/`rotate`/`scale` properties**, so they don't fight the reveal transforms. Entrance animations use `backwards` fill.
- Reduced motion: Lenis turns itself off, reveals are static, the marquee doesn't move (its toggle is hidden), and chrome keeps state changes without travel.

### Verification
- Review workflow: one adversarial pass with verify. Confirmed and fixed:
  - mobile menu hash links were dead;
  - anchors had a double offset (192px instead of 96px);
  - the lightbox scroll lock survived unmount and Back;
  - glide carried over Back navigation;
  - the menu used aria-modal with the toggle outside it (now a disclosure with an inert background);
  - resizing past 900px with the menu open;
  - aria-current on case pages;
  - the blob offset;
  - focus on green sections;
  - the wordmark collapse;
  - the CTA hover was blocked by the reveal;
  - the script wiggle;
  - chip-pop;
  - the mobile reel pop;
  - the lightbox wasn't centred;
  - the marquee had no pause control (WCAG 2.2.2).
- `npm run lint` → 0 problems. `npm run build` → 22 static pages.
- Playwright (Edge) results:
  - desktop: anchor lands at 96px, hash updates, the wordmark collapses from 135px to 0, the lightbox is centred and the lock releases on Esc, the marquee toggle pauses, and the CTA hover applies;
  - mobile: the menu inerts `#main`, a menu link closes the sheet and lands at 88px;
  - no console errors.

---

## v3: Ad funnel for Instagram / Meta ads (2026-12-14)

**Asked for:** a landing page built from the client's `Landing Page Structure.pdf`, in the main site's design, made more salesy.
**Built:** a 4-step funnel at `/audit`: opt-in → VSL (`/watch`) → apply + Calendly (`/apply`) → thank you (`/booked`). There's also a 4-email follow-up sequence. Details are in `docs/funnel/FUNNEL.md` and `docs/funnel/EMAILS.md`.

### What changed
| Area | Files |
|---|---|
| Route groups: the site keeps its header and footer; the funnel gets a nav-free shell (noindex) | `app/layout.tsx`, `app/(site)/layout.tsx`, `app/(funnel)/layout.tsx`, `app/not-found.tsx` (brings its own chrome) |
| Funnel pages | `app/(funnel)/audit/{page,watch/page,apply/page,booked/page}.tsx` |
| Lead capture: server actions with validation, POSTed to `LEAD_WEBHOOK_URL`; UTM and fbclid attribution | `app/(funnel)/audit/actions.ts`, `components/funnel/lead.ts` |
| Opt-in form; 4-step application with qualification routing and the Calendly embed | `components/funnel/OptinForm.tsx`, `ApplyForm.tsx` |
| VSL facade player (mp4, YouTube, Vimeo), sticky phone CTA, greeting by first name | `components/funnel/VslPlayer.tsx`, `StickyCta.tsx`, `Greeting.tsx` |
| Meta Pixel, site-wide (PageView, Lead, ViewContent, SubmitApplication, Schedule) | `components/funnel/Pixel.tsx` |
| Shared proof sections and styles | `components/funnel/Sections.tsx`, `styles/funnel.css` |
| Content | `lib/funnel.ts`, `.env.example` |

### Verification
- `npm run lint` → 0 problems.
- `npm run build` → 26 static pages.
- Playwright (Chromium) at 1440×900 and 390×844, walking the full flow (opt-in → watch → apply in 4 steps → booking placeholder → thank you):
  - no console errors and no horizontal overflow;
  - the name is prefilled on apply;
  - the UTMs arrive in the lead payload.
- Fixed after the visual pass:
  - the form was below the fold on desktop (it now sits beside the headline and stays in view as the page scrolls);
  - a 21px overflow on mobile (the grid needed `minmax(0, 1fr)`);
  - a heading was invisible on the green audit card;
  - the case card repeated the thumbnail still (it now uses the sunset-portrait frame);
  - the footer legal text wrapped badly.

### Open items
- Before launch: `LEAD_WEBHOOK_URL`, the Pixel ID, the VSL video and the Calendly link.
- Client TBCs: the offer name, the ₹1L budget threshold, the founders' portraits, the audit-steps copy, a privacy page and the email tool.

### v3.1: Opt-in hero refinements (2026-12-14)
- **Headline:** smaller, set as exactly three lines on every laptop and desktop (`white-space: nowrap` from 1024px up, `clamp(38px, 3.3vw, 64px)`). Phones wrap naturally (4 lines at 390px).
- **Labels removed:** "Free training · For founders" (header), "Free training · Watch now" (form) and the captions on the thumbnail.
- **Audience callout:** "For founders and business owners only." is now a quiet muted line with a pink rule, not a lime badge.
- **Video:** the left column now takes all the width the form doesn't need (the form is `clamp(340px, 27vw, 440px)`). Softer vignette and a deeper shadow.
- **Form:** the opt-in card is more compact, so the whole form, submit button included, fits the first screen from 1280×800 up.
- **"Inside the training" cards:** reveal with a long, soft rise and a clearing blur, a 160ms stagger, and the content layering in. No overshoot; hover eases smoothly.
- **Verified:** Playwright at 1024–2560px wide (3 lines everywhere, 65–83% of the video in the first screen on laptops, no overflow) and the full-flow rerun (no console errors). Lint is clean.

### v3.2: /work grid with smaller, fixed-size cards (2026-12-14)
- `/work` now uses `WorkGrid` (in `components/WorkRows.tsx`), a CSS-columns masonry, in place of the full-width feature rows and justified pairs. The landing page still uses `WorkRows`.
- Cards are 280–440px wide on every screen; only the column count changes (3 on desktop, 2 on tablet, 1 on phones). The grid's max width is `3 × 440px + gutters`, centred.
- Covers keep their true ratio (no crop). The type plates and the "your brand next" tile size their text to the card (`cqi`). The next tile closes the grid.
- Smaller card title and one-liner. A staggered spring entrance replaces the per-row animation.
- **Verified:** Edge headless screenshots at 1920, 1366, 820 and 390px. tsc is clean.

### v3.3: Responsive pass on /work and the /audit funnel (2026-12-14)
- **Audit:** Playwright (Edge) on /work, a /work filter and all four /audit steps at 320, 360, 390, 430, 600, 768, 900, 1024, 1280, 1440 and 1920px. It checks horizontal overflow, console errors, tap targets under 32px and text under 11px. Result: 66/66 clean.
- **Hydration fix:** `Enhancements` was adding `is-in` to /work hero elements before the streamed page segment had hydrated, which caused a className mismatch on every load. It now observes an element only once React has hydrated it, with a 2s fallback.
- **/work:** the "Work (14) lately" title scales with the phone (`25vw`) and no longer overflows at 320–360px. The header fits at 320px (smaller wordmark under 360px).
- **Funnel:** on phones the play disc and label are smaller and the label stays on one line, so it no longer covers the photo. Proof numbers are tighter (padding 24/28px, figures `11vw`); this also applies to the home page. The full-width submit is 58px. The closing CTA stays on one line down to 320px.
- **Global:** at 420px and below, `.btn` labels tighten and can wrap instead of spilling out of the pill. The footer "back to top" link and the funnel footer email are now 44px tap targets.
- **Not changed:** on tablets the opt-in form spans the full width (it reads fine). Card metadata can drop "Showcase" onto its own line when the tags are long.

### v4: Opt-in page restructured (2026-12-14)
- **Asked for:** /audit felt chaotic. Restructure it like high-converting founder opt-ins (journey, spacing, sections and persuasion, not branding), staying on the client's `Landing Page Structure.pdf`.
- **Research:** 9 live pages (Scalable "Scale Session", Acquisition.com, King Kong, Russell Brunson webclass, Million Dollar Coach, consulting.com, Agency Mastery, an Indian masterclass) and Unbounce/Leadpages guidance. The calm pages share these traits:
  - one goal;
  - 3–4 CTAs with identical copy;
  - a single column below the hero;
  - no eyebrow labels;
  - proof in one block;
  - a problem → mechanism → proof → objections → ask order;
  - about 10 sections.
- **Before:** 11,054px tall at 1440 wide.
  - Section headings were larger than the H1.
  - The same numbers appeared 3 times.
  - There were 8 different layout patterns, a mono eyebrow on every section, and tilted multicolour cards.
  - Pains came after the proof.
- **After:** 7,164px tall at 1440 wide.
  - Order: hero (template) → trust line → problem/reframe → you'll learn + CTA → results → for/not for + CTA → founders → next steps → FAQ → close.
  - One heading scale (`.o-h2`, max 46px against an H1 of up to 64px), centred heads, one card style, and a rule between sections.
  - The hero is unchanged except that the mini-proof row moved out and the form title now uses the template wording ("unlock your next steps").
- **Files:**
  - new `components/funnel/OptinSections.tsx`;
  - `app/(funnel)/audit/page.tsx`;
  - `lib/funnel.ts` (REFRAME, LEARN, RESULTS, FOR_YOU, NOT_FOR_YOU, NEXT_STEPS, FAQS_OPTIN, TRUST_NAMES, OPTIN_CTA);
  - `styles/funnel.css` (the `.o-*` block; dead `.f-learn`, `.f-pain`, `.f-fit`, `.f-founders` and `.f-clients` CSS removed);
  - the unused `Pains`, `Fit` and `Founders` components removed from `Sections.tsx`.
- **Verified:**
  - eslint and tsc are clean;
  - Playwright/Edge on all 4 funnel steps at 320, 390, 768, 1024, 1440 and 2560px: 0 overflow and 0 console errors;
  - the H1 stays at 3 lines from 768px up.
  - `npm run build` wasn't run, because the dev server was live.
- **Not changed:** `/audit/watch` still uses the older proof, cases, audit and FAQ stack. It could get the same calm pass.
- **New TBC:** the "Repeat client" card (Coco Marina) has no number. Swap one in if the client has one.

### v5: Portfolio rebuilt from the Portfolio Building Document, client logos (2026-12-15)
- **Asked for:** rewrite the work portfolio from `Portfolio Building Document.pdf` (parent folder) and its linked assets, creatively; use logos wherever brand names are listed together, tinted to our palette; brand colours only on that brand's own page.
- **Sources:** the doc text; public Drive folders it links (Pioneer, Tasmmay, Neelow, Wowel, Mostly Run Club, Atlantis + chemicals); local `logos/` (Vakratunda 2026 brand board PDF, old Vakratunda logo, `pioneer.ai`). The Vakratunda Drive folders are private, so the local board was used. PDFs/AI rendered with PyMuPDF (scratchpad only, not a project dependency).
- **New projects:** Pioneer Realty, Wowel Tours, Rishumi (17 total). Rishumi's folder is linked under Atlantis in the doc; added as a showcase from its brand guideline. TBC with the client.
- **Rewritten:** Vakratunda (new 2026 identity: 19 board panels, before/after, live-site link; old gold-V images removed), Neelow, Tasmmay, Mostly Run Club, Atlantis (rebrand + chemicals sub-brand added to the social case).
- **Template (`app/(site)/work/[slug]/page.tsx`):**
  - `Kit` plate (`components/work/Kit.tsx`): logo in the brand's own colours, palette swatches (hex from the brand files; names only where the brand named them), typefaces. The only place client colours appear.
  - `BeforeAfter` for projects with a `before` logo.
  - Beats render for showcases too; `Beat.list` for deliverables. `chapters` = titled gallery sections.
  - Gallery rows fill to a ratio sum of ~2.4 (2 landscapes / 3 portraits) and are capped at ~60svh tall, centred. No cropping.
- **Logos:** `public/logos/*.png` are alpha masks (12 brands), `lib/logo-dims.json`, `lib/logos.ts`, `components/LogoMark.tsx` (mask over `currentColor`, optical width balancing). Used in the home Clients lattice (ink, pink on hover; "your brand" tile fills the last row via CSS `mod()`) and the /audit trust line (`TRUST_LOGOS`).
- **Verified:** tsc, eslint clean; `npm run build` OK (29 pages); Playwright/Edge at 1440 and 390 on home, /work, /audit and 9 case pages: 0 overflow, 0 console errors; visual review of every changed page.
- **TBC:** logo files for Atharva Realty, Coco Marina, August Villas, Duke & D'or, Energise, Waywell, Raju ki Chai, Nirali NG, Zanuff (show as type); Pioneer corporate deck (pptx, not shown); Tasmmay school signage (Canva link, not fetched); Mostly Run Club social creatives (none in folder); Tasmmay/Wowel/MRC hexes sampled from artwork, not from a guideline.
