import type { Metadata } from "next";
import Link from "next/link";
import { OptinForm } from "@/components/funnel/OptinForm";
import { StickyCta } from "@/components/funnel/StickyCta";
import { Cases, Faq, FinalCta, Fit, Founders, Pains, PosterImage, ProofNumbers } from "@/components/funnel/Sections";
import { LEARN, PROOF } from "@/lib/funnel";

/* Ad landing page (template "Landing Page"): audience callout → headline → thumbnail + opt-in →
   what you'll learn → CTA. Below the fold, the extra persuasion the template leaves out:
   proof, pains, case stories, fit, founders, FAQ and a closing CTA. */

export const metadata: Metadata = {
  title: "Free training: why good products get ignored",
  description:
    "A short free training for founders: why good products get ignored, the mistakes that keep marketing busy but directionless, and how we find the idea that makes people care.",
  openGraph: { images: ["/work/coco-marina/cover.jpg"] },
};

type CSS = React.CSSProperties;

const GetAccess = ({ label = "Click here to get access" }: { label?: string }) => (
  <Link href="#optin" className="btn f-cta">
    {label} <span className="arrow">→</span>
  </Link>
);

export default function OptinPage() {
  return (
    <>
      {/* ── Headline ─────────────────────────────────────── */}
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
            <ul className="f-mini" aria-label="Results from our clients">
              {PROOF.slice(0, 3).map((p) => (
                <li key={p.value}>
                  <span className="f-mini__v">{p.value}</span>
                  <span className="f-mini__l">
                    {p.label} · {p.client}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div id="optin" className="f-optin hero-in" style={{ "--d": "420ms" } as CSS} data-sticky-hide>
            <h2 id="optin-title" className="h3 f-optin__title">
              Enter your details to get instant access.
            </h2>
            <OptinForm />
          </div>
        </div>
      </section>

      {/* ── What you'll learn ────────────────────────────── */}
      <section className="section wrap f-learn" aria-labelledby="learn-title">
        <div className="sec-head grid12">
          <div className="sec-head__a">
            <p className="mono eyebrow" data-reveal>
              Inside the training
            </p>
            <h2 id="learn-title" className="d2" data-reveal>
              In this short, to-the-point video, you&apos;ll <span className="script">learn:</span>
            </h2>
          </div>
        </div>
        <ol className="f-learn__list">
          {LEARN.map((l, i) => (
            <li key={l.title} className="f-learn__item" data-reveal style={{ "--d": `${i * 160}ms` } as CSS}>
              <span className="f-learn__n" aria-hidden="true">
                {i + 1}
              </span>
              <h3 className="h3">{l.title}</h3>
              <p className="body muted">{l.body}</p>
            </li>
          ))}
        </ol>
        <div className="f-after" data-reveal>
          <GetAccess />
        </div>
      </section>

      <ProofNumbers />
      <Pains cta={<GetAccess label="Show me the training" />} />
      <Cases />
      <Fit cta={<GetAccess label="I'm a fit. Show me the training" />} />
      <Founders />
      <Faq />
      <div data-sticky-hide>
        <FinalCta
          title={
            <>
              Your product is good. Let&apos;s make sure people <span className="script">get it.</span>
            </>
          }
          sub="Watch the free training. If it makes sense for your brand, we'll talk."
          cta={<GetAccess label="Get the free training" />}
        />
      </div>

      <StickyCta href="#optin" label="Get the free training" watch="#optin" />
    </>
  );
}
