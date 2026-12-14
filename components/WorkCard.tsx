import Link from "next/link";
import type { Project } from "@/lib/projects";
import { SERVICES } from "@/lib/projects";
import { Cover } from "./Cover";

const serviceLabel = (id: string) => SERVICES.find((s) => s.id === id)?.label ?? id;

/* Shared card for the landing page and /work (DESIGN_SPEC §5.2). One link per card. */
export function WorkCard({
  project,
  ratio,
  sizes,
  preload = false,
  headingLevel = 3,
}: {
  project: Project;
  ratio: number;
  sizes: string;
  preload?: boolean;
  headingLevel?: 2 | 3;
}) {
  const H = `h${headingLevel}` as "h2" | "h3";
  const meta = [project.services.slice(0, 2).map(serviceLabel).join(" · "), project.industry, project.year]
    .filter(Boolean)
    .join(" · ");
  return (
    <Link
      href={`/work/${project.slug}`}
      prefetch={true}
      className="card"
      data-cursor="view"
      aria-label={`${project.client}: ${project.oneLiner}`}
    >
      <Cover project={project} ratio={ratio} sizes={sizes} preload={preload} className="card__frame" />
      <div className="card__title">
        <H className="card__client">
          <span className="underline-draw">{project.client}</span>
        </H>
        <p className="card__line">{project.oneLiner}</p>
      </div>
      <div className="card__meta mono">
        <span className="card__tags">{meta}</span>
        <span className="card__badges">
          <span className={project.format === "case" ? "badge badge--case" : "badge"}>
            {project.format === "case" ? "Case study" : "Showcase"}
          </span>
          {project.metric && <span className="chip-metric">{project.metric}</span>}
        </span>
      </div>
    </Link>
  );
}
