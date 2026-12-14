import Image from "next/image";
import Link from "next/link";
import { getProject, img } from "@/lib/projects";
import { Cover } from "@/components/Cover";
import { AUDIT_STEPS, CASES, FAQS, PROOF, ROUTES } from "@/lib/funnel";

/* Shared, server-rendered funnel sections. Every section ends on the next action. */

const pad = (n: number) => String(n).padStart(2, "0");

// The thumbnail and VSL poster already use the Coco Marina cover, so the case card shows another frame.
const caseProject = (slug: string) => {
  const p = getProject(slug)!;
  return slug === "coco-marina"
    ? { ...p, cover: img("/work/coco-marina/sunset-portrait.jpg", "The leather armchair set up in the surf on Kihim beach at sunset") }
    : p;
};
type CSS = React.CSSProperties;

export function Steps({ current }: { current: 1 | 2 | 3 }) {
  const items = ["Watch the training", "Apply", "Book your call"];
  return (
    <ol className="f-steps mono" aria-label="Your progress">
      {items.map((s, i) => (
        <li key={s} data-state={i + 1 < current ? "done" : i + 1 === current ? "now" : "next"} aria-current={i + 1 === current ? "step" : undefined}>
          <span className="f-steps__dot" aria-hidden="true">
            {i + 1 < current ? "✓" : i + 1}
          </span>
          <span className="f-steps__label">{s}</span>
        </li>
      ))}
    </ol>
  );
}

export function SectionHead({ eyebrow, title, body, id }: { eyebrow: string; title: React.ReactNode; body?: React.ReactNode; id: string }) {
  return (
    <div className="sec-head grid12">
      <div className="sec-head__a">
        <p className="mono eyebrow" data-reveal>
          {eyebrow}
        </p>
        <h2 id={id} className="d2" data-reveal>
          {title}
        </h2>
      </div>
      {body ? (
        <div className="sec-head__b" data-reveal>
          <p className="body muted">{body}</p>
        </div>
      ) : null}
    </div>
  );
}

export function ProofNumbers({ eyebrow = "The receipts" }: { eyebrow?: string }) {
  return (
    <section className="section wrap" aria-labelledby="proof-title">
      <SectionHead
        id="proof-title"
        eyebrow={eyebrow}
        title={
          <>
            Ideas are nice. <span className="script">Numbers</span> pay the bills.
          </>
        }
        body="Every figure here comes from a client brief we worked on, with the client's name next to it."
      />
      <ul className="numbers">
        {PROOF.map((n, i) => (
          <li key={n.value} className="number" data-reveal style={{ "--d": `${(i % 2) * 120}ms` } as CSS}>
            <div className="number__link">
              <span className="stat number__value">
                <span className="sr-only">{n.value}</span>
                <span aria-hidden="true" data-count>
                  {n.value}
                </span>
              </span>
              <span className="lede number__label">{n.label}</span>
              <span className="mono eyebrow number__client">{n.client}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Cases({ eyebrow = "Proof, not promises" }: { eyebrow?: string }) {
  return (
    <section className="section wrap" aria-labelledby="cases-title">
      <SectionHead
        id="cases-title"
        eyebrow={eyebrow}
        title={
          <>
            Three briefs. Three ideas nobody <span className="script">expected.</span>
          </>
        }
        body="What the client asked for, what we noticed, and what happened next."
      />
      <ol className="f-cases">
        {CASES.map((c, i) => {
          const p = caseProject(c.slug);
          const ratio = p.cover.kind === "image" ? p.cover.width / p.cover.height : 4 / 3;
          return (
            <li key={c.slug} className="f-case grid12" data-flip={i % 2 ? "" : undefined}>
              <div className="f-case__media" data-reveal>
                <Cover project={p} ratio={ratio} className={ratio < 1 ? "f-portrait" : ""} sizes="(max-width: 1023px) 100vw, 40vw" />
              </div>
              <div className="f-case__text">
                <p className="mono eyebrow" data-reveal>
                  {pad(i + 1)} — {c.client} · {c.place}
                </p>
                <h3 className="d3" data-reveal>
                  {c.title}
                </h3>
                <dl className="f-case__beats">
                  {[
                    ["The brief", c.brief],
                    ["What we saw", c.saw],
                    ["What happened", c.result],
                  ].map(([k, v], j) => (
                    <div key={k} className="f-beat" data-reveal style={{ "--d": `${j * 80}ms` } as CSS}>
                      <dt className="mono">{k}</dt>
                      <dd className="body">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export function AuditSteps() {
  return (
    <section className="section wrap" aria-labelledby="audit-title">
      <SectionHead
        id="audit-title"
        eyebrow="Your free 1:1 audit"
        title={
          <>
            One honest call. A clear <span className="script">direction.</span>
          </>
        }
        body="No pitch deck, no packages read out loud. Just your brand, looked at closely by people who do this every day."
      />
      <ol className="f-audit">
        {AUDIT_STEPS.map((s, i) => (
          <li key={s.title} className={`f-audit__card deck__card--${s.tone}`} data-theme={s.tone === "green" ? "green" : undefined} data-reveal style={{ "--d": `${i * 100}ms` } as CSS}>
            <span className="mono f-audit__n">{pad(i + 1)}</span>
            <h3 className="h3">{s.title}</h3>
            <p className="body">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Faq() {
  return (
    <section className="section wrap" aria-labelledby="faq-title">
      <div className="f-faq grid12">
        <div className="f-faq__head">
          <p className="mono eyebrow" data-reveal>
            Questions
          </p>
          <h2 id="faq-title" className="d2" data-reveal>
            Fair <span className="script">questions.</span>
          </h2>
        </div>
        <div className="f-faq__list">
          {FAQS.map((f) => (
            <details key={f.q} className="f-qa" data-reveal>
              <summary className="h3">
                {f.q}
                <span className="f-qa__icon" aria-hidden="true" />
              </summary>
              <p className="body muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta({ title, sub, cta }: { title: React.ReactNode; sub: string; cta: React.ReactNode }) {
  return (
    <section className="section wrap f-final-wrap" aria-labelledby="final-title">
      <div className="f-final" data-theme="green" data-reveal>
        <h2 id="final-title" className="d2 f-final__title">
          {title}
        </h2>
        <p className="lede f-final__sub">{sub}</p>
        {cta}
      </div>
    </section>
  );
}

/** "Before the call" reading for the thank-you page: the three case studies on the main site. */
export function ReadBeforeCall() {
  return (
    <ul className="f-reads">
      {CASES.map((c, i) => {
        const p = caseProject(c.slug);
        const ratio = p.cover.kind === "image" ? p.cover.width / p.cover.height : 4 / 3;
        return (
          <li key={c.slug} data-reveal style={{ "--d": `${i * 90}ms` } as CSS}>
            <Link href={`/work/${c.slug}`} className="f-read" data-cursor="view">
              <Cover project={p} ratio={ratio} sizes="(max-width: 767px) 100vw, 33vw" />
              <span className="mono eyebrow">{c.client}</span>
              <span className="h3">{c.title}</span>
              <span className="text-link">Read the case study →</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function PosterImage({ priority = false, sizes }: { priority?: boolean; sizes: string }) {
  return (
    <Image
      className="f-thumb__img"
      src="/work/coco-marina/cover.jpg"
      width={2400}
      height={1600}
      alt="Still from our Coco Marina campaign: a man reads in a leather armchair on the beach at sunset, the sea washing around the chair legs"
      sizes={sizes}
      preload={priority}
      fetchPriority={priority ? "high" : undefined}
    />
  );
}

export const applyHref = ROUTES.apply;
