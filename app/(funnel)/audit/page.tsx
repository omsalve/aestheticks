import type { Metadata } from "next";
import Link from "next/link";
import { OptinForm } from "@/components/funnel/OptinForm";
import { StickyCta } from "@/components/funnel/StickyCta";
import { PosterImage } from "@/components/funnel/Sections";
import { Close, Fit, Founders, Learn, NextSteps, Problem, Questions, Results, TrustLine } from "@/components/funnel/OptinSections";

/* Ad landing page, following the client's template: audience callout → headline → thumbnail + opt-in →
   "you'll learn" → CTA. Below it, one linear story (problem → proof → fit → who → next steps →
   objections → ask), modelled on calm, high-converting strategy-call opt-ins. */

export const metadata: Metadata = {
  title: "Free training: why good products get ignored",
  description:
    "A short free training for founders: why good products get ignored, the mistakes that keep marketing busy but directionless, and how we find the idea that makes people care.",
  openGraph: { images: ["/work/coco-marina/cover.jpg"] },
};

type CSS = React.CSSProperties;

export default function OptinPage() {
  return (
    <>
      {/* ── Headline + thumbnail + form ──────────────────── */}
      <section className="wrap f-hero" aria-labelledby="hero-title">
        <div className="f-hero__grid">
          <div className="f-hero__head">
            <p className="f-for hero-in" style={{ "--d": "60ms" } as CSS}>
              For founders and business owners only.
            </p>
            {/* three fixed lines on every laptop and desktop; phones wrap naturally */}
            <h1 id="hero-title" className="f-title f-title--hero hero-rise" style={{ "--d": "120ms" } as CSS}>
              <span className="line" style={{ "--i": 0 } as CSS}>
                <span>How good businesses</span>
              </span>
              <span className="line" style={{ "--i": 1 } as CSS}>
                <span>become brands</span>
              </span>
              <span className="line" style={{ "--i": 2 } as CSS}>
                <span>
                  people <span className="script">choose.</span>
                </span>
              </span>
            </h1>
            <p className="f-hero__sub hero-in" style={{ "--d": "380ms" } as CSS}>
              The thinking that cut one developer&apos;s cost per lead from <mark>₹1,750 to ₹150</mark> and sold all 80
              villas ahead of schedule.
            </p>
          </div>
          <div className="f-hero__media hero-in" style={{ "--d": "300ms" } as CSS}>
            <Link href="#optin" className="f-thumb" aria-label="Get access to the free training: fill in the form">
              <PosterImage priority sizes="(max-width: 1023px) 100vw, 66vw" />
              <span className="f-thumb__shade" aria-hidden="true" />
              <span className="f-play" aria-hidden="true">
                <span className="f-play__disc">
                  <span className="f-play__tri" />
                </span>
                <span className="f-play__label">Why good products get ignored</span>
              </span>
            </Link>
          </div>

          <div id="optin" className="f-optin hero-in" style={{ "--d": "420ms" } as CSS} data-sticky-hide>
            <h2 id="optin-title" className="h3 f-optin__title">
              Enter your details to unlock your next steps.
            </h2>
            <OptinForm />
          </div>
        </div>
      </section>

      <TrustLine />
      <Problem />
      <Learn />
      <Results />
      <Fit />
      <Founders />
      <NextSteps />
      <Questions />
      <Close />

      <StickyCta href="#optin" label="Get the free training" watch="#optin" />
    </>
  );
}
