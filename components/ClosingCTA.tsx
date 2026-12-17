import { SITE } from "@/lib/site";
import { PROJECTS } from "@/lib/projects";
import { FlowLinks, type FlowItem } from "./FlowLinks";

/* Closing CTA, reused on /work, /services and the case pages. No cards: a heading, then big link
   rows that fill with a moving lime band on hover (components/FlowLinks.tsx). */
export function ClosingCTA({
  title,
  sub = "Not just another campaign. Not just another identity. A brand people choose before they compare.",
  items,
}: {
  title?: React.ReactNode;
  sub?: string;
  items?: FlowItem[];
}) {
  const rows: FlowItem[] = items ?? [
    {
      label: "Start a project",
      note: "Tell us what you're building, where you're stuck, or where you want to go.",
      href: "/connect",
    },
    { label: "See the work", note: `${PROJECTS.length} brands. Real launches, real numbers, no filler.`, href: "/work" },
    { label: SITE.email, note: "Or write to us directly.", href: `mailto:${SITE.email}`, external: true },
  ];
  return (
    <section id="start" className="section wrap closing" aria-labelledby="start-title">
      <div className="closing__top">
        <h2 id="start-title" className="d2 closing__title" data-reveal>
          {title ?? (
            <>
              Let&apos;s build your <span className="script">unfair</span> advantage.
            </>
          )}
        </h2>
        <p className="lede muted closing__sub" data-reveal style={{ "--d": "120ms" } as React.CSSProperties}>
          {sub}
        </p>
      </div>
      <div data-reveal style={{ "--d": "200ms" } as React.CSSProperties}>
        <FlowLinks items={rows} label="Next steps" />
      </div>
    </section>
  );
}
