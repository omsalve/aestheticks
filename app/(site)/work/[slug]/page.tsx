import type { Metadata } from "next";
import { Fragment, Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS, getProject, type Project, type Shot, type Video } from "@/lib/projects";
import { buildCase, type Section } from "@/lib/case";
import { Kit, BeforeAfter } from "@/components/work/Kit";
import { FilmDock, ReelRail } from "@/components/work/Films";
import { Blocks, Frame } from "@/components/case/Media";
import { CaseMotion } from "@/components/case/Motion";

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

/* ── A case page, after clay.global/work ─────────────────────────────────────────────────────────
   The brand's name, big and bold, with the brand in a paragraph under it and the services we
   delivered in bold beside it. Then the hero across the full width, the idea and the numbers, and
   the story as short sections: a heading and a paragraph, then that part's pictures laid out
   together (lib/case.ts picks the layout). Motion: the name rises letter by letter, headings
   come into focus word by word, pictures wipe open and drift, mockups tilt toward the pointer,
   long runs stack or scroll sideways. */

/* "Why it mattered:", "What it did:" and similar lead-ins are set in bold. */
const LEAD =
  /^(Why it mattered|Why it worked|What it did|What they thought they needed|What they actually needed|Content pillars|Always on):\s*/;

const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

function Para({ text, className }: { text: string; className: string }) {
  const m = text.match(LEAD);
  if (!m) return <p className={className}>{text}</p>;
  return (
    <p className={`${className} cs-p--note`}>
      <strong className="lead-in">{m[1]}</strong> {cap(text.slice(m[0].length))}
    </p>
  );
}

/** Words that come into focus one after another (after React Bits' "Blur Text"). */
function Words({ text, mark = false }: { text: string; mark?: boolean }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className={mark && i === words.length - 1 ? "w w--mark" : "w"} style={{ "--i": i } as React.CSSProperties}>
            {w}
          </span>{" "}
        </Fragment>
      ))}
    </>
  );
}

/** The name, letter by letter (after React Bits' "Split Text"). Words never break inside. */
function SplitName({ text }: { text: string }) {
  let n = 0;
  return (
    <span aria-hidden="true">
      {text.split(" ").map((word, wi) => (
        <Fragment key={wi}>
          <span className="cs-title__word">
            {Array.from(word).map((ch, ci) => (
              <span key={ci} className="cs-title__ch" style={{ "--i": n++ } as React.CSSProperties}>
                {ch}
              </span>
            ))}
          </span>{" "}
        </Fragment>
      ))}
    </span>
  );
}

function List({ items }: { items: string[] }) {
  const long = items.some((t) => t.length > 60);
  if (!long) {
    return (
      <ul className="cs-made">
        {items.map((it, k) => (
          <li key={it} style={{ "--k": k } as React.CSSProperties}>
            {it}
          </li>
        ))}
      </ul>
    );
  }
  return (
    <ol className="cs-points">
      {items.map((it, k) => {
        const cut = it.indexOf(". ");
        return (
          <li key={it} style={{ "--k": k } as React.CSSProperties}>
            <span className="cs-points__n">{String(k + 1).padStart(2, "0")}</span>
            <p>
              {cut > 0 ? (
                <>
                  <strong>{it.slice(0, cut + 1)}</strong> {it.slice(cut + 2)}
                </>
              ) : (
                it
              )}
            </p>
          </li>
        );
      })}
    </ol>
  );
}

/** "The work · 02" → a large outlined 02 beside "The work" in script. */
function Kicker({ text }: { text: string }) {
  const m = text.match(/^(.*?)\s*·\s*(\d+)$/);
  return (
    <p className="cs-kicker" data-reveal="soft">
      {m && <span className="cs-kicker__n">{m[2]}</span>}
      <span className="cs-kicker__t">{m ? m[1] : text}</span>
    </p>
  );
}

function SectionView({ s, tilt }: { s: Section; tilt: boolean }) {
  const hasText = !!(s.title || s.body.length || s.list?.length);
  const hasHead = !!(s.kicker || s.title);
  // heading on the left (columns 1–5), paragraphs and lists on the right (from column 7)
  const text = hasText && (
    <div className={`cs-sec__text${hasHead ? "" : " cs-sec__text--bodyonly"}`}>
      {hasHead && (
        <div className="cs-sec__head">
          {s.kicker && <Kicker text={s.kicker} />}
          {s.title && (
            <h2 className="cs-h2" data-reveal="words">
              <Words text={s.title} mark />
            </h2>
          )}
        </div>
      )}
      {(s.body.length > 0 || s.list?.length) && (
        <div className="cs-sec__body">
          {s.body.map((para, j) => (
            <Para key={j} text={para} className="cs-p" />
          ))}
          {s.list?.length ? (
            <div className="cs-sec__list" data-reveal="soft">
              <List items={s.list} />
            </div>
          ) : null}
        </div>
      )}
    </div>
  );

  // a single portrait picture sits beside the text (or alone, centred, when there's no text)
  if (s.aside) {
    return (
      <section className={`cs-sec wrap${hasText ? " cs-sec--split" : " cs-sec--solo"}`}>
        {hasText && <div className="cs-sec__side">{text}</div>}
        <div className="cs-sec__aside">
          <Frame shot={s.aside} ratio={Math.max(s.aside.width / s.aside.height, 0.75)} sizes="(max-width: 1023px) 100vw, 50vw" tilt={tilt} />
        </div>
      </section>
    );
  }
  return (
    <section className="cs-sec wrap">
      {text}
      {s.blocks.length > 0 && (
        <div className="cs-sec__media">
          <Blocks blocks={s.blocks} tilt={tilt} />
        </div>
      )}
      {s.rail && (
        <div className="cs-sec__rail">
          <ReelRail rails={[s.rail]} />
        </div>
      )}
    </section>
  );
}

/** Every film on the page, in reading order: the viewer and the docked player walk through these. */
function filmsOf(p: Project, lead: Shot | undefined, sections: Section[]): Video[] {
  const out: Video[] = [];
  const add = (v: Video) => out.some((f) => f.src === v.src) || out.push(v);
  const shot = (s?: Shot) => s?.kind === "video" && add(s);
  for (const r of p.films ?? []) r.items.forEach(add);
  shot(lead);
  for (const s of sections) {
    shot(s.aside);
    for (const b of s.blocks) b.items.forEach(shot);
    s.rail?.items.forEach(add);
  }
  return out;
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
    <article className="cs" aria-busy="true" aria-label="Loading project">
      <header className="cs-head wrap">
        <span className="skel skel--title" />
        <span className="skel skel--line" />
        <span className="skel skel--line skel--short" />
      </header>
      <div className="wrap">
        <span className="skel skel--hero" />
      </div>
    </article>
  );
}

function Hero({ p }: { p: Project }) {
  const c = p.cover;
  const ground = p.kit?.bg;
  if (c.kind === "type") {
    return (
      <div className={`cs-hero cs-hero--plate tint-${p.tint}`}>
        <div className="cs-hero__frame">
          <div className="cs-hero__img plate" role="img" aria-label={c.alt}>
            <span className="plate__small mono">{c.small}</span>
            <span className="plate__big">{c.big}</span>
            <span className="plate__mark" aria-hidden="true" />
          </div>
        </div>
      </div>
    );
  }
  const r = c.width / c.height;
  // landscape covers run edge to edge; portraits stand on a band of the brand's (or project's) colour
  const poster = r < 1.3;
  return (
    <div
      className={`cs-hero${poster ? " cs-hero--poster" : ""} tint-${p.tint}`}
      style={{ "--r": r, ...(ground ? { "--hero-bg": ground } : {}) } as React.CSSProperties}
    >
      <div className="cs-hero__frame">
        {poster ? (
          <div className="cs-hero__poster">
            <Image className="cs-hero__img" src={c.src} width={c.width} height={c.height} alt={c.alt} sizes="(max-width: 767px) 90vw, 50vw" preload />
          </div>
        ) : (
          <Image className="cs-hero__img" src={c.src} width={c.width} height={c.height} alt={c.alt} sizes="100vw" preload />
        )}
      </div>
    </div>
  );
}

async function CaseBody({ params }: { params: PageProps<"/work/[slug]">["params"] }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const i = PROJECTS.indexOf(p);
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  const nextPic = next.thumb ?? (next.cover.kind === "image" ? next.cover : undefined);
  const { description, lead, sections } = buildCase(p);
  const tilt = p.services.includes("branding");
  const films = filmsOf(p, lead, sections);
  // the summary is skipped when the description or a section already says it
  const showSummary =
    description[0] !== p.summary && !sections.some((sec) => sec.body.some((t) => t.includes(p.summary)));
  const leadWide = lead && lead.width / lead.height >= 1.15;

  return (
    <article className="cs">
      <div className="cs-progress" aria-hidden="true" />

      <header className="cs-head wrap">
        <h1 className="cs-title" aria-label={p.client}>
          <SplitName text={p.client} />
        </h1>
        <div className="cs-head__grid">
          <div className="cs-head__about">
            {description.map((d, k) => (
              <p key={k} className={k === 0 ? "cs-desc" : "cs-desc cs-desc--more"} style={{ "--d": `${420 + k * 120}ms` } as React.CSSProperties}>
                {d}
              </p>
            ))}
          </div>
          <aside className="cs-meta" aria-label="Project details">
            <p className="cs-meta__label">Services</p>
            <ul className="cs-services">
              {p.role.map((r, k) => (
                <li key={r} style={{ "--k": k } as React.CSSProperties}>
                  {r}
                </li>
              ))}
            </ul>
            <dl className="cs-facts">
              <div>
                <dt>Industry</dt>
                <dd>{p.industry}</dd>
              </div>
              {p.year && (
                <div>
                  <dt>Year</dt>
                  <dd>{p.year}</dd>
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
          </aside>
        </div>
      </header>

      <Hero p={p} />

      <section className={`cs-idea wrap${lead && !leadWide ? " cs-sec--split" : ""}`} aria-label="The idea">
        <div className="cs-sec__side">
          <div className="cs-sec__text">
            <div className="cs-sec__head">
              <p className="cs-idea__line" data-reveal="words">
                <Words text={p.oneLiner} mark />
              </p>
            </div>
            {(showSummary || p.audience) && (
              <div className="cs-sec__body">
                {showSummary && (
                  <p className="cs-p cs-idea__summary" data-reveal="soft">
                    {p.summary}
                  </p>
                )}
                {p.audience && (
                  <p className="cs-idea__audience" data-reveal="soft">
                    <strong>Who it speaks to:</strong> {p.audience}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
        {lead && !leadWide && (
          <div className="cs-sec__aside">
            <Frame shot={lead} ratio={Math.max(lead.width / lead.height, 0.75)} sizes="(max-width: 1023px) 100vw, 50vw" tilt={tilt} />
          </div>
        )}
      </section>
      {lead && leadWide && (
        <div className="wrap cs-lead">
          <Frame shot={lead} sizes="(max-width: 767px) 100vw, min(1600px, 100vw - 80px)" />
        </div>
      )}

      {p.stats && (
        <ul className={`wrap cs-stats${p.stats.length === 4 ? " cs-stats--many" : ""}`}>
          {p.stats.map((s, k) => (
            <li key={s.value} data-reveal="soft" style={{ "--d": `${k * 110}ms` } as React.CSSProperties}>
              <span className="cs-stats__v">
                <span className="sr-only">{s.value}</span>
                <span aria-hidden="true" data-count>
                  {s.value}
                </span>
              </span>
              <span className="cs-stats__l">{s.label}</span>
            </li>
          ))}
        </ul>
      )}

      {p.films?.length ? (
        <div className="wrap cs-films">
          <ReelRail rails={p.films} />
        </div>
      ) : null}

      {(p.kit || p.before) && (
        <div className="cs-identity">
          {p.kit && <Kit project={p} />}
          {p.before && <BeforeAfter project={p} />}
        </div>
      )}

      <div className="cs-story">
        {sections.map((s) => (
          <SectionView key={s.key} s={s} tilt={tilt} />
        ))}
      </div>

      {p.closing && (
        <p className="wrap cs-closing" data-reveal="words">
          <span className="cs-closing__q" aria-hidden="true">
            “
          </span>
          <Words text={p.closing} mark />
        </p>
      )}

      <nav className="wrap cs-next" aria-label="Next case study">
        <Link href={`/work/${next.slug}`} prefetch={true} className="cs-next__link" data-cursor="view">
          <span className="cs-next__text">
            <span className="cs-next__label">Next case study</span>
            <span className="cs-next__name">
              {next.client} <span className="cs-next__arrow" aria-hidden="true">→</span>
            </span>
            <span className="cs-next__line">{next.oneLiner}</span>
          </span>
          {nextPic ? (
            <span className="cs-next__pic" data-reveal="media">
              <Image src={nextPic.src} width={nextPic.width} height={nextPic.height} alt="" sizes="(max-width: 767px) 60vw, 26vw" />
            </span>
          ) : next.cover.kind === "type" ? (
            <span className={`cs-next__pic tint-${next.tint}`} data-reveal="media" aria-hidden="true">
              <span className="plate">
                <span className="plate__small mono">{next.cover.small}</span>
                <span className="plate__big">{next.cover.big}</span>
                <span className="plate__mark" />
              </span>
            </span>
          ) : null}
        </Link>
        <Link href="/work" className="btn btn--outline btn--sm cs-next__all">
          All work
        </Link>
      </nav>

      {films.length > 1 && <FilmDock films={films} client={p.client} />}
      {tilt && <CaseMotion />}
    </article>
  );
}
