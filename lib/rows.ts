import type { Project } from "./projects";

/* Grid rhythm (DESIGN_SPEC §W3, adapted for no-crop):
   - feature projects take a full row at their own ratio;
   - everything else pairs up as a justified row: both covers keep their true ratio and share one height;
   - a leftover single card is paired with the "your brand next" tile, so there is never an orphan. */
export type Row =
  | { kind: "feature"; key: string; project: Project }
  | { kind: "pair"; key: string; projects: [Project, Project] }
  | { kind: "single"; key: string; project: Project };

export function toRows(list: Project[]): Row[] {
  const rows: Row[] = [];
  let pending: Project | null = null;
  for (const p of list) {
    if (p.feature) {
      rows.push({ kind: "feature", key: p.slug, project: p });
    } else if (pending) {
      rows.push({ kind: "pair", key: `${pending.slug}+${p.slug}`, projects: [pending, p] });
      pending = null;
    } else {
      pending = p;
    }
  }
  if (pending) rows.push({ kind: "single", key: pending.slug, project: pending });
  return rows;
}

/** Width ÷ height of a project's cover. Type plates are 4:5 in pairs and 16:9 as features. */
export function coverRatio(p: Project, asFeature = false) {
  if (p.cover.kind === "image") return p.cover.width / p.cover.height;
  return asFeature ? 16 / 9 : 4 / 5;
}
