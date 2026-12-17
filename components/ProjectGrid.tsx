"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { SERVICES, type Media, type Project } from "@/lib/projects";

const serviceLabel = (id: string) => SERVICES.find((s) => s.id === id)?.label ?? id;

/* A uniform grid of work tiles (home + /work). Every tile is the same 4:5 frame, so rows line up;
   the image fills it (`thumb` stands in where the cover is a flyer or a round mark that wouldn't crop).
   Tiles rise in softly, a few at a time, as they enter the viewport, including after a filter change. */
export function ProjectGrid({
  projects,
  variant = "work",
  preloadFirst = false,
  override = {},
}: {
  projects: Project[];
  /** home: 4 → 2 columns, compact text. work: 4 → 3 → 2 → 1 columns. */
  variant?: "home" | "work";
  preloadFirst?: boolean;
  /** A different image for a project on this grid (e.g. the home hero already shows its cover). */
  override?: Record<string, Media & { pos?: string }>;
}) {
  const ref = useRef<HTMLUListElement>(null);
  const keys = projects.map((p) => p.slug).join(",");

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const tiles = Array.from(root.querySelectorAll<HTMLElement>(".tile:not(.is-in)"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      tiles.forEach((t) => t.classList.add("is-in"));
      return;
    }
    // stagger the tiles that arrive together, left to right
    let batch = 0;
    let frame = 0;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.style.setProperty("--d", `${Math.min(batch++, 7) * 70}ms`);
          el.classList.add("is-in");
          io.unobserve(el);
        }
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => (batch = 0));
      },
      { threshold: 0.12, rootMargin: "0px 0px -4% 0px" },
    );
    tiles.forEach((t) => io.observe(t));
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [keys]);

  const sizes =
    variant === "home"
      ? "(max-width: 1023px) 50vw, 25vw"
      : "(max-width: 519px) 100vw, (max-width: 859px) 50vw, (max-width: 1199px) 33vw, 25vw";

  return (
    <ul ref={ref} className={`pgrid pgrid--${variant}`}>
      {projects.map((p, i) => (
        <li key={p.slug} className="tile">
          <Tile project={p} sizes={sizes} preload={preloadFirst && i === 0} image={override[p.slug] ?? p.thumb} />
        </li>
      ))}
    </ul>
  );
}

function Tile({
  project: p,
  sizes,
  preload,
  image,
}: {
  project: Project;
  sizes: string;
  preload: boolean;
  image?: Media & { pos?: string };
}) {
  const c = p.cover;
  const media = image ?? (c.kind === "image" ? c : undefined);
  const tags = p.services.slice(0, 3).map(serviceLabel).join(" · ");
  return (
    <Link
      href={`/work/${p.slug}`}
      prefetch={true}
      className="tile__link"
      data-cursor="view"
      aria-label={`${p.client}: ${p.oneLiner}`}
    >
      <div className={`tile__frame tint-${p.tint}`}>
        {media ? (
          <Image
            className="tile__img"
            src={media.src}
            width={media.width}
            height={media.height}
            alt={media.alt}
            sizes={sizes}
            preload={preload}
            fetchPriority={preload ? "high" : undefined}
            style={image?.pos ? { objectPosition: image.pos } : undefined}
          />
        ) : c.kind === "type" ? (
          <div className="tile__img plate" role="img" aria-label={c.alt}>
            <span className="plate__small mono">{c.small}</span>
            <span className="plate__big">{c.big}</span>
            <span className="plate__mark" aria-hidden="true" />
          </div>
        ) : null}
        <span className="tile__hover" aria-hidden="true">
          {p.metric ? <span className="tile__metric">{p.metric}</span> : <span />}
          <span className="tile__view">
            {p.format === "case" ? "Read the case" : "See the work"} <span className="tile__arrow">→</span>
          </span>
        </span>
      </div>
      <div className="tile__text">
        <h3 className="tile__name">{p.client}</h3>
        <p className="tile__line">{p.oneLiner}</p>
        <p className="tile__tags">{tags}</p>
      </div>
    </Link>
  );
}
