import type { Metadata } from "next";
import { PROJECTS } from "@/lib/projects";
import { WorkIndex } from "@/components/work/WorkIndex";
import { ClosingCTA } from "@/components/ClosingCTA";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Launches, feeds and brands by Aestheticks: Coco Marina, Atlantis Pool, Vakratunda, Pioneer Realty, Neelow and more.",
};

const WORD = "Work";

export default function WorkPage() {
  return (
    <>
      <header className="work-head wrap">
        <p className="mono work-head__crumb" data-reveal>
          Aestheticks / Work
        </p>
        <h1 className="d-work" aria-label={`Work, ${PROJECTS.length} projects`}>
          <span className="work-head__word" data-rise aria-hidden="true">
            {WORD.split("").map((ch, i) => (
              <span key={i} className="line" style={{ "--i": i } as React.CSSProperties}>
                <span>{ch}</span>
              </span>
            ))}
          </span>
          <span className="count" aria-hidden="true">
            ({String(PROJECTS.length).padStart(2, "0")})
          </span>
          <span className="script work-head__script" aria-hidden="true">
            lately
          </span>
        </h1>
        <p className="lede work-head__sub" data-reveal style={{ "--d": "300ms" } as React.CSSProperties}>
          Launches, feeds and brands we&apos;ve built. <span className="muted">Pick a service to narrow it down.</span>
        </p>
      </header>
      <WorkIndex />
      <ClosingCTA
        title="Didn't see your industry? Good."
        sub="Most of our best work started in a category we'd never touched. Tell us what you're building."
      />
    </>
  );
}
