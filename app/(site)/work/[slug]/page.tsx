import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS, SERVICES, getProject, type Media } from "@/lib/projects";
import { Cover } from "@/components/Cover";
import { Kit, BeforeAfter } from "@/components/work/Kit";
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

const pad = (n: number) => String(n).padStart(2, "0");

/* Gallery as justified rows: images fill a row until their ratios add up to about 2.4 (two
   landscapes, or three squares or portraits); very wide frames take a row alone. Every image keeps
   its true ratio; a row's cells share one height. Nothing is cropped. */
function galleryRows(items: Media[]) {
  const rows: Media[][] = [];
  let buf: Media[] = [];
  let sum = 0;
  for (const m of items) {
    const r = m.width / m.height;
    if (r >= 2.2) {
      if (buf.length) rows.push(buf);
      rows.push([m]);
      buf = [];
      sum = 0;
      continue;
    }
    buf.push(m);
    sum += r;
    if (sum >= 2.4 || buf.length === 3) {
      rows.push(buf);
      buf = [];
      sum = 0;
    }
  }
  if (buf.length) rows.push(buf);
  return rows;
}

function Gallery({ items, tint, label }: { items: Media[]; tint: string; label: string }) {
  return (
    <div className="gallery" aria-label={label}>
      {galleryRows(items).map((row, k) => {
        const total = row.reduce((s, m) => s + m.width / m.height, 0);
        return (
          <div
            key={k}
            className={`gallery__row${row.length === 1 ? " gallery__row--solo" : ""}`}
            style={{ "--sum": total } as React.CSSProperties}
            data-reveal
          >
            {row.map((m) => {
              const r = m.width / m.height;
              return (
                <figure
                  key={m.src}
                  className={`gallery__cell frame tint-${tint}`}
                  style={{ "--r": r, aspectRatio: String(r) } as React.CSSProperties}
                >
                  <Image
                    className="frame__media"
                    src={m.src}
                    width={m.width}
                    height={m.height}
                    alt={m.alt}
                    sizes={`(max-width: 767px) 100vw, ${Math.round((r / total) * 100)}vw`}
                  />
                </figure>
              );
            })}
          </div>
        );
      })}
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
  // Portrait covers share the hero row with the first gallery image, so the hero never runs ~1700px tall.
  const heroRatio = coverRatio(p, true);
  const firstPool = p.gallery.length > 0 ? p.gallery : (p.chapters?.[0]?.items ?? []);
  const heroMate = heroRatio < 1.2 && firstPool.length > 0 ? firstPool[0] : null;
  const gallery = heroMate && p.gallery.length > 0 ? p.gallery.slice(1) : p.gallery;
  const chapters = (p.chapters ?? []).map((c, k) =>
    k === 0 && heroMate && p.gallery.length === 0 ? { ...c, items: c.items.slice(1) } : c,
  );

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

      {heroMate ? (
        <div className="wrap case-hero gallery__row" data-reveal style={{ "--d": "300ms" } as React.CSSProperties}>
          <div className="gallery__cell" style={{ "--r": heroRatio } as React.CSSProperties}>
            <Cover project={p} ratio={heroRatio} sizes="(max-width: 767px) 100vw, 50vw" preload />
          </div>
          <figure
            className={`gallery__cell frame tint-${p.tint}`}
            style={{ "--r": heroMate.width / heroMate.height, aspectRatio: String(heroMate.width / heroMate.height) } as React.CSSProperties}
          >
            <Image className="frame__media" src={heroMate.src} width={heroMate.width} height={heroMate.height} alt={heroMate.alt} sizes="(max-width: 767px) 100vw, 50vw" />
          </figure>
        </div>
      ) : (
        <div className="wrap case-hero" data-reveal style={{ "--d": "300ms" } as React.CSSProperties}>
          <div className="case-hero__solo" style={{ "--r": heroRatio } as React.CSSProperties}>
            <Cover project={p} ratio={heroRatio} sizes="(max-width: 767px) 100vw, min(1600px, 100vw - 80px)" preload />
          </div>
        </div>
      )}

      {p.stats && (
        <ul className="wrap case-stats">
          {p.stats.map((s, k) => (
            <li key={s.value} data-reveal style={{ "--d": `${k * 100}ms` } as React.CSSProperties}>
              <span className="stat case-stats__v">{s.value}</span>
              <span className="lede muted">{s.label}</span>
            </li>
          ))}
        </ul>
      )}

      {p.kit && <Kit project={p} />}
      {p.before && <BeforeAfter project={p} />}

      {p.beats ? (
        <section className="wrap case-beats" aria-label="The story">
          {p.beats.map((b, k) => (
            <div key={b.label} className="beat grid12" data-reveal>
              <p className="mono eyebrow beat__label">
                {pad(k + 1)} — {b.label}
              </p>
              <div className="beat__text">
                {b.title && <h2 className="d3 beat__title">{b.title}</h2>}
                {b.body.map((para, j) => (
                  <p key={j} className="body beat__body">
                    {para}
                  </p>
                ))}
                {b.list && (
                  <ul className="beat__list">
                    {b.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </section>
      ) : (
        <section className="wrap case-beats" aria-label="About the project">
          <div className="beat grid12" data-reveal>
            <p className="mono eyebrow beat__label">01 — The work</p>
            <div className="beat__text">
              <p className="lede beat__body">{p.summary}</p>
            </div>
          </div>
        </section>
      )}

      {p.video && (
        <section className="wrap case-films" aria-label="Films">
          <p className="mono eyebrow">Films</p>
          <div className="case-films__row">
            <video
              className="case-films__v"
              src={p.video.src}
              poster={p.video.poster}
              width={p.video.width}
              height={p.video.height}
              controls
              muted
              loop
              playsInline
              preload="none"
              data-inview-video
              aria-label={`${p.client} teaser film`}
            />
            {p.slug === "coco-marina" && (
              <video
                className="case-films__v"
                src="/work/coco-marina/lifestyle.mp4"
                poster="/work/coco-marina/lifestyle-poster.jpg"
                width={720}
                height={1280}
                controls
                muted
                loop
                playsInline
                preload="none"
                data-inview-video
                aria-label="Coco Marina lifestyle film"
              />
            )}
          </div>
        </section>
      )}

      {gallery.length > 0 && (
        <section className="wrap case-gallery" aria-label="Gallery">
          <Gallery items={gallery} tint={p.tint} label="Gallery" />
        </section>
      )}

      {chapters.map((c, k) => (
        <section key={c.title} className="wrap chapter" aria-labelledby={`ch-${k}`}>
          <header className="chapter__head grid12" data-reveal>
            <p className="mono eyebrow chapter__n">{pad(k + 1)}</p>
            <h2 id={`ch-${k}`} className="d3 chapter__title">
              {c.title}
            </h2>
            {c.body && <p className="body muted chapter__body">{c.body}</p>}
          </header>
          <Gallery items={c.items} tint={p.tint} label={c.title} />
        </section>
      ))}

      {!isCase && p.gallery.length === 0 && chapters.length === 0 && (
        <p className="wrap mono muted case-pending">More from this project is on its way.</p>
      )}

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
    </article>
  );
}
