import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS, SERVICES, getProject, type Beat, type Project, type Rail, type Shot, type Video } from "@/lib/projects";
import { Cover } from "@/components/Cover";
import { Kit, BeforeAfter } from "@/components/work/Kit";
import { FilmDock, ReelRail } from "@/components/work/Films";
import { coverRatio } from "@/lib/rows";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: `${p.client}: ${p.oneLiner}`,
    description: p.summary,
    openGraph: p.cover.kind === "image" ? { images: [p.cover.src] } : undefined,
  };
}

/* ── The story: one picture, one block of text ──────────────────────────────────────────────────
   A case page is a run of rows. A beat (a block of text) sits beside at most one picture; pictures
   that have no beat to sit beside get a row of their own with a short caption. Rows alternate sides,
   so the page never stacks images together and never runs long stretches of text alone.

   Beats can name their own picture (`shot`) and follow-ups (`extra`). Everything else (the gallery
   and the chapters) is spread evenly, in order, over the beats that don't have a picture yet. */

type Caption = { title?: string; body?: string };
type Row =
  | { kind: "beat"; beat: Beat; shot?: Shot }
  | { kind: "solo"; shot: Shot; caption: Caption }
  | { kind: "rail"; rail: Rail };
type PoolItem = { shot: Shot; head?: Caption };

const asShot = (m: { src: string; width: number; height: number; alt: string }): Shot => ({ kind: "image", ...m });

function buildStory(p: Project, beats: Beat[]): Row[] {
  const pool: PoolItem[] = [
    ...p.gallery.map((m) => ({ shot: asShot(m) })),
    ...(p.chapters ?? []).flatMap((c) =>
      c.items.map((m, i) => ({ shot: asShot(m), head: i === 0 ? { title: c.title, body: c.body } : undefined })),
    ),
  ];

  const open = beats.map((_, k) => k).filter((k) => !beats[k].shot && (beats[k].list?.length ?? 0) <= 6);
  const targets = pool.length <= open.length && open.length > 0 ? open : beats.map((_, k) => k);
  const T = targets.length;
  const at: PoolItem[][] = beats.map(() => []);
  pool.forEach((item, j) => {
    const t = pool.length === 1 ? Math.floor((T - 1) / 2) : Math.round((j * (T - 1)) / (pool.length - 1));
    at[targets[t]].push(item);
  });

  const rows: Row[] = [];
  beats.forEach((beat, k) => {
    const mine = [...at[k]];
    let shot = beat.shot;
    // the first spread picture sits beside the beat when the beat has room and no picture of its own;
    // a chapter's opening picture keeps its own row, so its title stays with it
    if (!shot && mine[0] && !mine[0].head && (beat.list?.length ?? 0) <= 6) shot = mine.shift()!.shot;
    rows.push({ kind: "beat", beat, shot });
    for (const s of beat.extra ?? []) rows.push({ kind: "solo", shot: s, caption: {} });
    for (const m of mine) rows.push({ kind: "solo", shot: m.shot, caption: m.head ?? {} });
    if (beat.rail) rows.push({ kind: "rail", rail: beat.rail });
  });
  return rows;
}

/* Every film on the page, in reading order: the viewer and the docked player walk through these. */
function filmsOf(p: Project, rows: Row[]): Video[] {
  const out: Video[] = [];
  const add = (v: Video) => out.some((f) => f.src === v.src) || out.push(v);
  for (const r of p.films ?? []) r.items.forEach(add);
  for (const r of rows) {
    if (r.kind === "rail") r.rail.items.forEach(add);
    else if (r.shot?.kind === "video") add(r.shot);
  }
  return out;
}

const ratio = (s: Shot) => s.width / s.height;

function ShotMedia({ shot, tint, sizes }: { shot: Shot; tint: string; sizes: string }) {
  const r = ratio(shot);
  if (shot.kind === "video") {
    return (
      <video
        className="shot shot--video"
        style={{ "--r": r } as React.CSSProperties}
        src={shot.src}
        poster={shot.poster}
        width={shot.width}
        height={shot.height}
        controls
        muted
        loop
        playsInline
        preload="none"
        data-inview-video
        aria-label={shot.label}
      />
    );
  }
  return (
    <div className={`shot frame tint-${tint}`} style={{ "--r": r, aspectRatio: String(r) } as React.CSSProperties}>
      <Image className="frame__media" src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} sizes={sizes} />
    </div>
  );
}

/* "Why it mattered:", "What it did:" and similar lead-ins are set in bold. */
const LEAD =
  /^(Why it mattered|Why it worked|What it did|What they thought they needed|What they actually needed|Content pillars|Always on):\s*/;

function Para({ text, className }: { text: string; className: string }) {
  const m = text.match(LEAD);
  if (!m) return <p className={className}>{text}</p>;
  return (
    <p className={className}>
      <strong className="lead-in">{m[1]}:</strong> {text.slice(m[0].length)}
    </p>
  );
}

function BeatList({ items }: { items: string[] }) {
  const long = items.some((t) => t.length > 60);
  return (
    <ul className={`beat__list${long ? " beat__list--long" : ""}`}>
      {items.map((item) => {
        const cut = long ? item.indexOf(". ") : -1;
        return (
          <li key={item}>
            {cut > 0 ? (
              <span>
                <strong>{item.slice(0, cut + 1)}</strong> {item.slice(cut + 2)}
              </span>
            ) : (
              item
            )}
          </li>
        );
      })}
    </ul>
  );
}

function BeatText({ beat, lede, kicker }: { beat: Beat; lede: boolean; kicker: boolean }) {
  return (
    <div className="beat__text">
      {kicker && <p className="mono eyebrow beat__kicker">{beat.label}</p>}
      {beat.title && <h2 className="d3 beat__title">{beat.title}</h2>}
      {beat.body.map((para, j) => (
        <Para key={j} text={para} className={`${lede ? "lede" : "body"} beat__body`} />
      ))}
      {beat.list && <BeatList items={beat.list} />}
    </div>
  );
}

/* The slug is URL data: it's read inside <Suspense> so every case page shares one App Shell
   (instant navigation). Links to case pages use prefetch={true}, so the body is usually ready
   before the click and the skeleton rarely shows. */
export default function CasePage({ params }: PageProps<"/work/[slug]">) {
  return (
    <Suspense fallback={<CaseSkeleton />}>
      <CaseBody params={params} />
    </Suspense>
  );
}

function CaseSkeleton() {
  return (
    <article className="case" aria-busy="true" aria-label="Loading project">
      <header className="case-head wrap grid12">
        <div className="case-head__main">
          <span className="skel skel--eyebrow" />
          <span className="skel skel--title" />
          <span className="skel skel--line" />
          <span className="skel skel--line skel--short" />
        </div>
      </header>
      <div className="wrap case-hero">
        <span className="skel skel--hero" />
      </div>
    </article>
  );
}

async function CaseBody({ params }: { params: PageProps<"/work/[slug]">["params"] }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const i = PROJECTS.indexOf(p);
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  const services = p.services.map((s) => SERVICES.find((x) => x.id === s)!.label);
  const isCase = p.format === "case";
  const heroRatio = coverRatio(p, true);
  const beats: Beat[] = p.beats ?? [{ label: "The work", body: [p.summary] }];
  const rows = buildStory(p, beats);
  const hasMedia = !!p.films?.length || rows.some((r) => r.kind === "rail" || r.shot);
  const films = filmsOf(p, rows);
  let side = 0;

  return (
    <article className="case">
      <header className="case-head wrap grid12">
        <div className="case-head__main">
          <p className="mono case-head__eyebrow" data-reveal>
            <span className="sq" aria-hidden="true" />
            {isCase ? "Case study" : "Showcase"} · {p.industry}
            {p.year ? ` · ${p.year}` : ""}
          </p>
          <h1 className="case-head__title" data-rise>
            <span className="line">
              <span>{p.client}</span>
            </span>
          </h1>
          <p className="case-head__idea" data-reveal style={{ "--d": "200ms" } as React.CSSProperties}>
            {p.oneLiner} <span className="muted">{p.summary}</span>
          </p>
        </div>
        <dl className="case-head__details mono" data-reveal style={{ "--d": "250ms" } as React.CSSProperties}>
          <div>
            <dt>Project</dt>
            <dd>{p.project}</dd>
          </div>
          <div>
            <dt>Services</dt>
            <dd>{services.join(", ")}</dd>
          </div>
          <div>
            <dt>Our role</dt>
            <dd>{p.role.join(", ")}</dd>
          </div>
          {p.audience && (
            <div>
              <dt>Audience</dt>
              <dd>{p.audience}</dd>
            </div>
          )}
          {p.link && (
            <div>
              <dt>Live</dt>
              <dd>
                <a className="text-link" href={p.link.href} target="_blank" rel="noopener noreferrer">
                  {p.link.label} ↗
                </a>
              </dd>
            </div>
          )}
        </dl>
      </header>

      <div className="wrap case-hero" data-reveal style={{ "--d": "300ms" } as React.CSSProperties}>
        <div
          className={`case-hero__solo${heroRatio < 1.2 ? " case-hero__solo--tall" : ""}`}
          style={{ "--r": heroRatio } as React.CSSProperties}
        >
          <Cover project={p} ratio={heroRatio} sizes="(max-width: 767px) 100vw, min(1600px, 100vw - 80px)" preload />
        </div>
      </div>

      {p.stats && (
        <ul className={`wrap case-stats${p.stats.length > 3 ? " case-stats--many" : ""}`}>
          {p.stats.map((s, k) => (
            <li key={s.value} data-reveal style={{ "--d": `${k * 100}ms` } as React.CSSProperties}>
              <span className="stat case-stats__v">{s.value}</span>
              <span className="lede muted">{s.label}</span>
            </li>
          ))}
        </ul>
      )}

      {p.films?.length ? (
        <div className="wrap case-films">
          <ReelRail rails={p.films} />
        </div>
      ) : null}

      {p.kit && <Kit project={p} />}
      {p.before && <BeforeAfter project={p} />}

      <section className="wrap case-beats" aria-label={p.beats ? "The story" : "About the project"}>
        {rows.map((row, k) => {
          if (row.kind === "beat" && !row.shot) {
            return (
              <div key={k} className="beat grid12" data-reveal>
                <p className="mono eyebrow beat__label">{row.beat.label}</p>
                <BeatText beat={row.beat} lede={!p.beats || !isCase} kicker={false} />
              </div>
            );
          }
          const flip = side++ % 2 === 1;
          if (row.kind === "rail") return <ReelRail key={k} rails={[row.rail]} />;
          if (row.kind === "beat") {
            return (
              <div key={k} className={`beat beat--media grid12${flip ? " beat--flip" : ""}`} data-reveal>
                <BeatText beat={row.beat} lede={!p.beats || !isCase} kicker />
                <div className="beat__shot">
                  <ShotMedia shot={row.shot!} tint={p.tint} sizes="(max-width: 1023px) 100vw, 50vw" />
                </div>
              </div>
            );
          }
          const { shot, caption } = row;
          return (
            <figure key={k} className={`solo grid12${flip ? " solo--flip" : ""}`} data-reveal>
              <div className="solo__media">
                <ShotMedia shot={shot} tint={p.tint} sizes="(max-width: 1023px) 100vw, 60vw" />
              </div>
              <figcaption className="solo__cap">
                {caption.title && <h3 className="h3 solo__title">{caption.title}</h3>}
                {caption.body ? (
                  <p className="body muted">{caption.body}</p>
                ) : (
                  !caption.title && <p className="body muted">{shot.kind === "video" ? shot.label : shot.alt}</p>
                )}
              </figcaption>
            </figure>
          );
        })}
      </section>

      {p.closing && (
        <p className="wrap case-closing d2" data-reveal>
          {p.closing}
        </p>
      )}

      {!isCase && !hasMedia && <p className="wrap mono muted case-pending">More from this project is on its way.</p>}

      <nav className="wrap next-up" aria-label="Next project">
        <Link href={`/work/${next.slug}`} prefetch={true} className="next-up__link" data-cursor="view">
          <span className="mono eyebrow">Next up</span>
          <span className="d2 next-up__title">
            {next.client} <span aria-hidden="true">→</span>
          </span>
          <span className="lede muted">{next.oneLiner}</span>
        </Link>
        <Link href="/work" className="btn btn--outline btn--sm">
          All work
        </Link>
      </nav>

      {films.length > 1 && <FilmDock films={films} client={p.client} />}
    </article>
  );
}
