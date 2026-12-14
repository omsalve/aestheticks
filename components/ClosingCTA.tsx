import Link from "next/link";
import { SITE } from "@/lib/site";
import { PROJECTS } from "@/lib/projects";

/* Closing CTA pair (DESIGN_SPEC §L9), reused on /work. Whole card is the link; the circle
   arrow morphs into a pill on hover/focus. */
export function ClosingCTA({ eyebrow = "08 — Start" }: { eyebrow?: string }) {
  return (
    <section id="start" className="section wrap closing" aria-labelledby="start-title">
      <p className="mono eyebrow" data-reveal>
        {eyebrow}
      </p>
      <h2 id="start-title" className="d2 closing__title" data-reveal>
        Let&apos;s build your <span className="script">unfair</span> advantage.
      </h2>
      <p className="lede muted closing__sub" data-reveal>
        Not just another campaign. Not just another identity. A brand people choose before they compare.
      </p>
      <div className="closing__cards">
        <a href={`mailto:${SITE.email}?subject=New%20project`} className="cta-card cta-card--green" data-theme="green" data-reveal>
          <span className="mono cta-card__eyebrow">Start a project</span>
          <span className="d3 cta-card__head">
            Tell us what you&apos;re building, where you&apos;re stuck, or where you want to go.
          </span>
          <span className="cta-card__foot">
            <span className="morph" aria-hidden="true">
              <span className="morph__arrow">→</span>
              <span className="morph__label">Let&apos;s talk</span>
            </span>
            <span className="lede cta-card__email">{SITE.email}</span>
          </span>
        </a>
        <Link href="/work" className="cta-card cta-card--paper" data-reveal style={{ "--d": "120ms" } as React.CSSProperties}>
          <span className="mono eyebrow cta-card__eyebrow">The work</span>
          <span className="d3 cta-card__head">
            {PROJECTS.length} brands. Real launches, real numbers, no filler.
          </span>
          <span className="cta-card__foot">
            <span className="morph" aria-hidden="true">
              <span className="morph__arrow">→</span>
              <span className="morph__label">See the work</span>
            </span>
          </span>
        </Link>
      </div>
    </section>
  );
}
