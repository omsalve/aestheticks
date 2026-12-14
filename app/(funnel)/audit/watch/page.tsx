import type { Metadata } from "next";
import Link from "next/link";
import { Greeting } from "@/components/funnel/Greeting";
import { StickyCta } from "@/components/funnel/StickyCta";
import { VslPlayer } from "@/components/funnel/VslPlayer";
import { AuditSteps, Cases, Faq, FinalCta, PosterImage, ProofNumbers, Steps } from "@/components/funnel/Sections";
import { FUNNEL, ROUTES } from "@/lib/funnel";

/* VSL page (template: "KEEP EXACT"): the video and one Apply Now button stay exactly as specified
   at the top. Everything after the first Apply button is extra proof for people who scroll. */

export const metadata: Metadata = {
  title: "Watch the training",
  description: "The free Aestheticks training for founders, and how to apply for a free 1:1 audit.",
};

type CSS = React.CSSProperties;

const ApplyNow = ({ label = "Apply now" }: { label?: string }) => (
  <Link href={ROUTES.apply} className="btn btn--lime f-cta f-cta--big">
    {label} <span className="arrow">→</span>
  </Link>
);

export default function WatchPage() {
  return (
    <>
      <section className="wrap f-vsl" aria-labelledby="vsl-title">
        <div className="hero-in" style={{ "--d": "60ms" } as CSS}>
          <Steps current={1} />
        </div>
        <p className="mono eyebrow f-vsl__hi hero-in" style={{ "--d": "140ms" } as CSS}>
          <Greeting fallback="You're in." suffix=", you're in." />
        </p>
        <h1 id="vsl-title" className="f-title f-title--center hero-rise" style={{ "--d": "160ms" } as CSS}>
          <span className="line">
            <span>
              Watch this <span className="script">before</span> you apply.
            </span>
          </span>
        </h1>
        <p className="lede muted f-vsl__sub hero-in" style={{ "--d": "300ms" } as CSS}>
          It&apos;s short and to the point. By the end, you&apos;ll see where your marketing is losing people, and
          whether we&apos;re the right team to fix it.
        </p>

        <div id="player" className="f-vsl__player hero-in" style={{ "--d": "380ms" } as CSS}>
          <VslPlayer url={FUNNEL.videoUrl} poster={<PosterImage priority sizes="(max-width: 1200px) 100vw, 1100px" />} />
        </div>

        <div className="f-vsl__apply hero-in" style={{ "--d": "520ms" } as CSS} data-sticky-hide>
          <ApplyNow />
          <p className="f-micro mono">Free 1:1 {FUNNEL.offer} · Takes 2 minutes to apply</p>
        </div>
      </section>

      <AuditSteps />
      <ProofNumbers eyebrow="Why listen to us" />
      <Cases eyebrow="What that looks like in practice" />
      <Faq />
      <div data-sticky-hide>
        <FinalCta
          title={
            <>
              Seen enough? Let&apos;s look at <span className="script">your</span> brand.
            </>
          }
          sub={`Apply for a free 1:1 ${FUNNEL.offer}. If we can help, we'll show you how. If we can't, we'll say so.`}
          cta={<ApplyNow label="Apply for the free audit" />}
        />
      </div>
      <StickyCta href={ROUTES.apply} label="Apply now" watch="#player" />
    </>
  );
}
