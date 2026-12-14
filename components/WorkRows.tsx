import Link from "next/link";
import type { Project } from "@/lib/projects";
import { coverRatio, toRows } from "@/lib/rows";
import { WorkCard } from "./WorkCard";

/* Rows of work cards. Pairs are justified: each cell's flex-grow is its cover ratio, so both
   covers share one height at their true aspect ratio (no crop, no mats). */
export function WorkRows({
  projects,
  preloadFirst = false,
  reveal = true,
}: {
  projects: Project[];
  preloadFirst?: boolean;
  /** false when rows are re-rendered client-side (filters): they animate in via CSS instead. */
  reveal?: boolean;
}) {
  const rows = toRows(projects);
  const r = reveal ? { "data-reveal": "" } : {};
  return (
    <div className="rows">
      {rows.map((row, i) => {
        if (row.kind === "feature") {
          return (
            <div key={row.key} className="row row--feature" {...r}>
              <WorkCard
                project={row.project}
                ratio={coverRatio(row.project, true)}
                sizes="(max-width: 767px) 100vw, min(1600px, 100vw - 80px)"
                preload={preloadFirst && i === 0}
              />
            </div>
          );
        }
        const cells: { p?: Project; ratio: number }[] =
          row.kind === "pair"
            ? row.projects.map((p) => ({ p, ratio: coverRatio(p) }))
            : [{ p: row.project, ratio: coverRatio(row.project) }, { ratio: 4 / 5 }];
        const total = cells.reduce((s, c) => s + c.ratio, 0);
        return (
          <div key={row.key} className="row row--pair">
            {cells.map((c, j) => (
              <div
                key={c.p?.slug ?? "next"}
                className="row__cell"
                style={{ "--r": c.ratio, "--d": `${j * 120}ms` } as React.CSSProperties}
                {...r}
              >
                {c.p ? (
                  <WorkCard
                    project={c.p}
                    ratio={c.ratio}
                    sizes={`(max-width: 767px) 100vw, ${Math.round((c.ratio / total) * 100)}vw`}
                  />
                ) : (
                  <NextTile ratio={c.ratio} />
                )}
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}

/* /work: a masonry of equal-width cards. Column width is capped (≈280–440px) so a card is the
   same size on a phone, laptop or wide monitor; only the column count changes. Covers keep their
   true ratio (no crop); every project, feature or not, gets the same card. */
export function WorkGrid({ projects, preloadFirst = false }: { projects: Project[]; preloadFirst?: boolean }) {
  return (
    <div className="masonry">
      {projects.map((p, i) => (
        <div key={p.slug} className="masonry__item" style={{ "--d": `${Math.min(i, 8) * 60}ms` } as React.CSSProperties}>
          <WorkCard
            project={p}
            ratio={coverRatio(p)}
            sizes="(max-width: 639px) 100vw, 440px"
            preload={preloadFirst && i === 0}
          />
        </div>
      ))}
      <div className="masonry__item" style={{ "--d": `${Math.min(projects.length, 8) * 60}ms` } as React.CSSProperties}>
        <NextTile ratio={4 / 5} />
      </div>
    </div>
  );
}

function NextTile({ ratio }: { ratio: number }) {
  return (
    <Link href="/#start" className="card card--next" data-cursor="view">
      <div className="frame next-tile" data-theme="green" style={{ aspectRatio: String(ratio) }}>
        <span className="mono next-tile__eyebrow">Your brand, next</span>
        <span className="next-tile__head">
          This space is <span className="script">yours.</span>
        </span>
        <span className="btn btn--lime btn--sm next-tile__btn">
          Start a project <span className="arrow">→</span>
        </span>
      </div>
      <div className="card__title">
        <p className="card__line">Tell us what you&apos;re building.</p>
      </div>
    </Link>
  );
}
