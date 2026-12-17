import type { Project } from "./projects";

/** Width ÷ height of a project's cover. Type plates are 4:5 in pairs and 16:9 as features. */
export function coverRatio(p: Project, asFeature = false) {
  if (p.cover.kind === "image") return p.cover.width / p.cover.height;
  return asFeature ? 16 / 9 : 4 / 5;
}
