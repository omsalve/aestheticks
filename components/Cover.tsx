import Image from "next/image";
import type { Project } from "@/lib/projects";

/* A project's cover at its true ratio. The frame reserves the space (no layout shift) and
   shows the project tint while the image loads. Type plates stand in where assets are pending. */
export function Cover({
  project,
  sizes,
  preload = false,
  ratio,
  className = "",
}: {
  project: Project;
  sizes: string;
  preload?: boolean;
  ratio: number;
  className?: string;
}) {
  const c = project.cover;
  return (
    <div className={`frame tint-${project.tint} ${className}`} style={{ aspectRatio: String(ratio) }}>
      {c.kind === "image" ? (
        <Image
          className="frame__media"
          src={c.src}
          width={c.width}
          height={c.height}
          alt={c.alt}
          sizes={sizes}
          preload={preload}
          fetchPriority={preload ? "high" : undefined}
        />
      ) : (
        <div className="frame__media plate" role="img" aria-label={c.alt}>
          <span className="plate__small mono">{c.small}</span>
          <span className="plate__big">{c.big}</span>
          <span className="plate__mark" aria-hidden="true" />
        </div>
      )}
    </div>
  );
}
