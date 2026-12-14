# Ad funnel (/audit)

Instagram and Meta ads point here. It follows the client's `Landing Page Structure.pdf` and uses the main site's palette, fonts, grain and motion. There's no site navigation, and the pages aren't indexed.

| Step | Route | What's on it |
|---|---|---|
| Opt-in | `/audit` | The "for founders only" callout, the headline, a video thumbnail, the form (name, email, WhatsApp, role), the disqualifier note, then "what you'll learn" + CTA |
| VSL | `/audit/watch` | The video and one Apply Now button (kept exact) |
| Apply | `/audit/apply` | The headline, a 4-step application, then the Calendly calendar |
| Thank you | `/audit/booked` | "Your application is being reviewed", what's next, the meeting link and the instructions |

The follow-up emails are in [EMAILS.md](EMAILS.md).

## Added beyond the template (for conversion)
- **Opt-in (v4, restructured 2026-12-14 from a study of calm strategy-call opt-ins, e.g. Scalable, Acquisition.com, Russell Brunson, consulting.com):** one linear story with 10 blocks:
  1. hero (template: callout, headline, thumbnail and form);
  2. a trust line of client names;
  3. problem → reframe ("It usually isn't the product…");
  4. "In this short, to-the-point video, you'll learn:" + CTA (template body);
  5. one proof block of 3 named results;
  6. for / not for + CTA;
  7. who you'll learn from;
  8. what happens after you click (watch → apply → free audit);
  9. FAQ (adds "Is this a sales pitch?");
  10. a closing CTA.

  The rules it follows:
  - every heading is a real sentence in one size, always smaller than the H1, with no eyebrow labels;
  - text runs in a 760px column and cards are capped at 1,120px;
  - one card style;
  - every in-page CTA reads "Click here to get access", with the same microcopy;
  - proof appears in one place only.
- **Personalisation:** the visitor is greeted by first name from the VSL onwards. The application is prefilled from the opt-in.
- **Qualification:** the template's budget and timeline questions route applicants. "No budget" or "more than 30 days" skips the calendar and lands on "under review". The rule is in `isQualified` in `lib/funnel.ts`.
- **Desktop:** the form stays beside the headline from the top of the page.
- **Phones:** a sticky CTA bar appears once the form has scrolled away.
- **Attribution:** UTM parameters and `fbclid` are kept from the first visit and sent with every lead.
- **Meta Pixel:**

  | Event | When it fires |
  |---|---|
  | `PageView` | Every page |
  | `Lead` | Opt-in |
  | `ViewContent` | Video play |
  | `SubmitApplication` | Application sent |
  | `Schedule` | Calendly booking |

- **Not added:** no countdowns, fake scarcity, guarantees or invented testimonials. The brief rules those out.

## Setup (`.env.example`)
| Variable | Purpose |
|---|---|
| `LEAD_WEBHOOK_URL` | **Required before launch.** Every opt-in and application is POSTed here as JSON (`type: "optin"` or `"application"`). Without it, leads only reach the server log. |
| `NEXT_PUBLIC_META_PIXEL_ID` | Turns on the Pixel. |
| `NEXT_PUBLIC_VSL_URL` | The training video (`.mp4`, YouTube or Vimeo). Without it, the player shows "Training video coming soon". |
| `NEXT_PUBLIC_BOOKING_URL` | The Calendly link. Without it, the apply page shows a placeholder with a Continue button. Name and email are prefilled. A booking fires `Schedule` and redirects to the thank-you page. |

## TBC with the client before ads go live
1. **Offer name.** It's "Brand Direction Audit" for now (`FUNNEL.offer`). The template's "C-Suite Presence Audit" belonged to another client.
2. **The training video itself, and its length.**
3. **Budget threshold.** The "₹1 lakh or more" option comes from the template; confirm it matches Aestheticks' minimum engagement.
4. **"90 days or a strong guarantee".** The template's headline slot was replaced with documented proof, because the brief bans guaranteed outcomes. Add a guarantee only if the founders want to offer one.
5. **Who takes the calls.** The thank-you page shows a founders' plate (Mallika & Chaitali) where the template has a profile photo. Supply portraits.
6. **The audit steps copy** (`AUDIT_STEPS`). It's proposed wording.
7. **Privacy page.** None exists yet. The footer has a short notice; a proper policy is advisable when collecting phone numbers from ads.
8. **Email tool and sender** for [EMAILS.md](EMAILS.md).

## Files
| Area | Files |
|---|---|
| Content and settings | `lib/funnel.ts` |
| Pages and shell | `app/(funnel)/layout.tsx`, `app/(funnel)/audit/**/page.tsx` |
| Server actions (validation, webhook) | `app/(funnel)/audit/actions.ts` |
| Components | `components/funnel/*`: forms, player, sticky CTA, pixel, shared sections |
| Styles | `styles/funnel.css` |
