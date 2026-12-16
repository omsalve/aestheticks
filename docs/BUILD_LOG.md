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

### v6: /work filter clip fix, Connect page + Resend enquiry form (2026-12-16)
- **Asked for:** the /work filter chips were cut off at the top during their hover/pop animation; build the contact form per `Website FINAL.pdf` §9 (Connect), sending email through Resend.
- **Filter fix (`styles/work.css`):** `.filters__row` has `overflow-x: auto`, which also clips vertically. Row padding is now `10px 6px` with a matching negative margin, so the lifted/tilted chip stays inside the scroll box. Verified: hovered chip top is inside the row.
- **Connect (`/connect`):** opening (copy from the Services doc's closing CTA) → enquiry form → direct contact (email, phone if `SITE.phone` is set, office) → careers/collaborations → social links. Privacy acknowledgement line under the submit button.
  - Form (`components/connect/ConnectForm.tsx`): required name, company, email, service interest (11 checkbox chips: the 10 service categories + "Not sure yet"), project brief; optional phone, budget range, timeline. Options in `lib/connect.ts`.
  - Submits via `onSubmit` + `useTransition`, not the form `action` prop: React resets action forms after every submit, which wiped input on validation errors. Errors focus the first invalid field and scroll to it through Lenis.
  - Server action `app/(site)/connect/actions.ts`: validation, honeypot + 2.5s minimum fill time (bots get a silent ok), Resend send with `replyTo` = enquirer and an idempotency key per form load. Optional autoreply (`CONTACT_AUTOREPLY=on`). Without Resend env vars: dev logs and succeeds; production returns an error with the fallback email.
  - `/connect/thanks` (noindex) confirmation; Lenis is reset before navigating so it lands at the top.
- **`/privacy`:** short notice describing what the forms collect, Resend, the Meta Pixel on campaign pages, and how to request deletion. Linked from the form and the footer bar.
- **Links:** header "Let's talk", menu CTA, footer "Connect" and the ClosingCTA green card now go to `/connect` (were `/#start` / mailto).
- **Env (`.env.example`):** `RESEND_API_KEY`, `CONTACT_TO_EMAIL` (comma-separated), `CONTACT_FROM_EMAIL` (domain verified in Resend), `CONTACT_AUTOREPLY`.
- **Dependency:** `resend` 6.45.
- **Verified:** tsc, eslint clean; `npm run build` OK (32 pages); Playwright/Edge at 1440, 2560, 390: 0 overflow, 0 console errors, H1 2 lines; empty submit shows all 5 errors and keeps typed values; valid submit reaches `/connect/thanks` at scrollY 0. A real Resend send was not tested (no API key).
- **TBC:** enquiry inbox + sender domain, phone/WhatsApp, full office address, careers/collab addresses (use the main email for now), budget ranges, reply-time promise, autoreply copy, legal review of /privacy.

### v6.1: case-study images woven into the text (2026-12-16)
- **Asked for:** case pages stacked all images as a gallery after the text; spread them through the story instead.
- **How (`app/(site)/work/[slug]/page.tsx`):** each untitled gallery row, each titled chapter and the films are one "unit"; `spread()` places units evenly in the gaps after the beats (in order; neighbouring rows merge into one gallery). Films are pinned to the beat whose copy mentions "film" (Coco Marina → Execution). Projects without beats get one "The work" beat with the summary, media after it.
- **Chapters** now render as an h3 caption (title left, note right) above their images, no separate numbering (beats keep 01, 02…).
- **CSS (`styles/work.css`):** `.story-media*` replaces `.chapter*`, `.case-gallery`, `.case-films` margins.
- **Verified:** tsc, eslint clean; Playwright/Edge 1440 + 390 on 14 case pages: text/image order e.g. Coco `T I T T I T I T I`, Vakratunda `T I T I T I T I`.

### v6.2: one picture, one paragraph + updated case studies (2026-12-16)
- **Asked for:** v6.1 still clustered images; wanted one picture beside one block of text, spaced out. Use the updated case studies for Atlantis, August Villas, Coco Marina, Student Housing (and Atharva Realty) with their Drive links.
- **Layout (`app/(site)/work/[slug]/page.tsx`, `styles/work.css`):** the story is a run of rows. A beat sits beside at most one picture (`.beat--media`, text 5 cols sticky, picture 6 cols, sides alternate). Pictures without a beat get their own captioned row (`.solo`, caption = chapter title/note or the alt text). Pictures cap at 80svh tall. Justified gallery rows, the portrait "hero mate" pair and the films strip are gone. Projects can pin pictures in data: `Beat.shot` (beside) and `Beat.extra` (own rows after); the rest of `gallery`/`chapters` is spread evenly over beats without one. "Why it mattered:" / "What it did:" etc. render as bold lead-ins; long lists go single-column with the first sentence bold. New `Project.audience` (head details) and `Project.closing` (closing line before Next up).
- **Content (`lib/projects.ts`, from `Website FINAL.pdf` pp. 34–47):** Atlantis, August Villas, Coco Marina rewritten (about, opportunity, brief, challenge, approach, the work 01–05, impact, how we work, closing line); new `student-housing` case (type cover, no imagery yet); Atharva Realty summary updated. Coco films pinned: lifestyle.mp4 → "We Took the Walls Down", teaser.mp4 → "Buy the Horizon"; BTS stills after the launch film, ferry/yacht with "Closer Than You Think". Atlantis numbers now 200 → 55K+, 6.2M reel, 100+ calls/day, also on home (`NUMBERS`) and funnel (`PROOF`, `CASES`, `RESULTS`).
- **Drive:** the master folder and the Atlantis folder are private (sign-in wall; connector account can't see them). No new imagery pulled.
- **Verified:** tsc, eslint, `npm run build` OK; Playwright/Edge 1440 + 390 on 7 case pages: 0 horizontal overflow.
- **TBC:** Drive access (share "anyone with link" or download), August Villas + Student Housing imagery/reels, Atlantis stock pool photography (client's visual direction), Student Housing logo, confirm teaser.mp4 is the "Buy the Horizon" film.

## 2026-12-16 — /work plain white ground
- `/work` index: beige ground + grain replaced with plain `#fff` on `.page` and the sticky `.filters` bar (`styles/work.css`, scoped via `.page:has(.work-head)`). Case pages and the rest of the site unchanged. Verified in Edge at 1440px.

### v6.3: real case-study imagery from the Drive links (2026-12-16)
- **Asked for:** go through the Drive links now in `Website FINAL.pdf` (Atlantis, August Villas, Coco Marina) and put the best pictures into the case studies.
- **Reachable:** Coco Marina's three folders are public (Photoshoot 23 graded stills; Campaign films with Photos/Edited 23, Aditya's Selection 24, Selected 110, Campaign Photos 414 raw, plus reels). August Villas: 2 of 6 file links are public (4K interior reel `1G12Q7…`, villa film `1Xrl7q…`). **Not reachable:** August photoshoot folder `18zOsEw…`, August files `1vHvWl…`, `1qoS_C…`, `1ggAZ9…`, `1nJJ3F…`, Atlantis folder `10nm3e9…` (sign-in wall; the Drive connector is on a different Google account than realomsalve@gmail.com).
- **Review:** contact sheets of Edited, Aditya's and Selected (Selected/Aditya's are ungraded alternates of the Edited finals, so picks come from Edited). Video frames for August sampled every 2s; burned-in subtitles avoided.
- **Coco Marina (new):** blanket-wide (About), into-the-sea (Opportunity), horizon (Approach), gangway + yacht-deck (Closer Than You Think), post-horizons, the "Beyond New Horizons" post (After the launch). Re-placed: reading → Brief, shoreline → Impact, sunset-portrait + bts-night after the launch film. Dropped from the page: yacht.jpg, bts-dusk.jpg (files kept).
- **August Villas (new):** cover = aerial-mountains (frame from the villa film); villa-exterior (About), sofa-reading (Opportunity), poolside (Approach), living-room (Slow Sundays), kitchen (Room for Everyone), stills from the interior reel; `bigger-picture.mp4` (720p, 7.3 MB) + poster with The Bigger Picture.
- **Atharva Realty:** one picture from each project.
- Images: 2400px long edge, JPEG q82 progressive; dims added to `lib/image-dims.json`.
- **Verified:** tsc, eslint, `npm run build` (33 pages); Playwright 1440 + 390: 0 overflow.
- **TBC:** share the private August folder/files and the Atlantis folder as "anyone with the link" (or download them locally); Student Housing links.

### v6.5: campaign films + no repeated-looking images (2026-12-17)
- **Asked for:** re-check four Drive links (Coco extra folder `1qYBOob8…`, Atlantis folder `10nm3e9…`, August `1G12Q7…`, `1ggAZ9…`), analyse all videos for use in the case studies, and make sure no displayed image looks repeated. Videos themselves stay as they are.
- **Access:** `1qYBOob8…` and `1G12Q7…` public. `10nm3e9…` (Atlantis) and `1ggAZ9…` (August) still redirect to Google sign-in for anonymous fetches; the Drive connector is a different account.
- **Video analysis:** 60 files downloaded, ~36 distinct cuts (the extra folder repeats the Campaign 1/2/3 finals in 720p). Mislabel fixed: the old "Buy the Horizon" clip was Teaser 1; real film = Campaign 1 "Lift Video". "We Took the Walls Down" = "Living Room Setup Video".
- **Coco Marina films (720×1280 H.264 crf28, +faststart, own posters):** launch-film (01), buy-the-horizon (02), the-journey (03), alibag-growth-story (Approach), sound-of-coco-marina + nine-am (04 extras). Launch-film poster = its "We took the walls down" title frame (sunset frame was too close to post-horizons).
- **August Villas films:** township (About, extra folder drone reel), villa-reel (04 extra, cinematic reel ending on the logo); bigger-picture poster switched to a host frame (old poster = cover).
- **Dedupe of stills/posters (dHash + visual audit of each page's rendered media):** Coco dropped reading, shoreline, sunset-portrait, horizon, gangway (near-twins of other shots); Atlantis dropped id-logo, id-mark, id-palette, mark, chem-shield-yellow (same mark repeated), legacy beat = id-shutter; Atharva uses villa-garden + ferry-seats (not used on their own pages). Unused files left on disk.
- **Verified:** per-page audit = 0 repeated sources, 0 cross-page repeats; tsc, eslint, `npm run build` OK; Playwright 1440 + 390 on coco-marina, august-villas, atharva-realty, atlantis-pool: 0 overflow.
- **TBC:** Atlantis folder + August `1ggAZ9…` (and `18zOsEw…`, `1vHvWl…`, `1qoS_C…`, `1nJJ3F…`) need "Anyone with the link" or a local download; Student Housing links.

### v6.6: more films, reel rails, docked player + film viewer (2026-12-17)
- **Asked for:** add the talking-head videos, RORO reels etc. for variety; a pop-up video on the side of case pages that can be played; make it appealing.
- **New films (19, 720×1280 crf28, posters picked to not echo any still on the same page):**
  - Coco Marina: talking series (`talk-boom`, `talk-celebrities`, `talk-opportunity`, `talk-escape`), `connectivity` (Atal Setu / Revas–Karanja / RORO / speedboats), feed reels `monday-blues`, `roro`, `key`, `yacht`, `slow-down-here`, `dropping-anchor`.
  - Atharva Realty (`public/work/atharva-realty/`): `reside-in-paradise`, `resort-you-check-into`, `sample-flat`, `site-walk`, `breathe`, `progress`, `creator-journey`, `pause`.
- **Data (`lib/projects.ts`):** `film(path, title, label, seconds)` helper; `Video.title/duration`; `Beat.rail` (sideways row of films). Coco: "The talking series" rail after Our approach, connectivity reel in The work · 03, "From the feed" rail (8 reels) in The work · 04 (replaces the two solo reels). Atharva Realty: one beat + "Monthly reels" rail (8).
- **UI (`components/work/Films.tsx`, `styles/work.css`):**
  - `ReelRail`: caption + count/runtime + arrows on the left, 9:16 cards bleeding off the right edge, scroll-snap, hover plays a muted preview, click opens the viewer. Entrance slides the track (not the cards: moving snap children left the row scrolled 40px).
  - `FilmDock`: docked player bottom-right on any case page with 2+ films. Shows after the hero, hides at Next up and whenever a film is on screen; previews the next film further down the page, muted, then moves on; ✕ hides it for the visit.
  - Viewer: native `<dialog>`, film with sound, progress bar, play/pause, mute, ←/→/Esc, thumbnail strip, auto-advance; mobile = full-bleed with tap zones and caption overlay.
- **Verified:** tsc, eslint, `npm run build` OK; Playwright 1440 + 390: rails, dock and viewer screenshots, viewer steps/closes, 0 console errors, 0 overflow on 4 case pages; repeat audit (stills + posters) clean.
- **Weight:** public/work coco-marina 96 MB, atharva-realty 59 MB; films are `preload="none"` (dock loads metadata for one film).

### v6.7: films near the top + a different film on each pop-up (2026-12-17)
- **Asked for:** show the film rows earlier in the case study, not after two or three sections; the pop-up kept showing the same film.
- **Films section moved up:** new `Project.films?: Rail[]` renders right after the stats (`.case-films`), before the story. Coco Marina: one section with tabs, "The talking series" (4) / "From the feed" (8). Atharva Realty: "Monthly reels" (back to no beats; the v6.6 beat was a repeat of the summary). `Beat.rail` still supported but unused.
- **Tabs:** `role="tablist"`, count badge per tab; the caption column is top-aligned so tabs don't jump when the caption length changes; switching tabs replays the card fade-up (cards animate vertically only, so scroll-snap stays at 0).
- **Pop-up rotation:** each appearance picks, at random, a film not previewed yet this visit (stored per page in `sessionStorage`), never one on or within 300px of the screen; when a preview ends the next pick follows the same rule; resets after all are seen, never straight back to the last. The dock now watches `.rail` (stable) instead of the track, which remounts per tab.
- **Verified:** tsc, eslint, `npm run build` OK; Playwright: 5 successive pop-ups on Coco showed 5 different films, a reload started on another; dock stays hidden over the films after a tab switch; 0 overflow at 1440/390 on 4 case pages; repeat audit clean; 0 console errors.
