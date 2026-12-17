import type { Metadata } from "next";
import Link from "next/link";
import { getImageProps } from "next/image";
import { getProject, type Project } from "@/lib/projects";
import { SERVICE_CATEGORIES, SERVICES_INTRO, SERVICE_FAQS, SERVICES_CLOSING, WAYS_TO_WORK } from "@/lib/services";
import { ClosingCTA } from "@/components/ClosingCTA";
import { HoverPreview } from "@/components/HoverPreview";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Brand strategy, visual identity, social media, shoots, paid campaigns, websites, influencer marketing, PR, events and founder branding, from Aestheticks in Mumbai.",
};

/* One consolidated Services page ("Website FINAL.pdf" §7): introduction → the ten categories, each with
   its capabilities and the work that shows it → ways to work together → FAQs → closing CTA. */

const pad = (n: number) => String(n).padStart(2, "0");

/** The project image a related-work link previews on hover (a small, optimised size). */
function previewOf(p: Project) {
  const m = p.thumb ?? (p.cover.kind === "image" ? p.cover : undefined);
  if (!m) return {};
  const { props } = getImageProps({ src: m.src, width: m.width, height: m.height, alt: "", sizes: "260px" });
  return {
    "data-preview-srcset": props.srcSet,
    "data-preview-for": p.slug,
    "data-preview-ratio": String(m.width / m.height),
  };
}

export default function ServicesPage() {
  return (
    <>
      <header className="svc-head wrap">
        <h1 className="d1 svc-head__title" data-rise>
          <span className="line">
            <span>What does your brand</span>
          </span>
          <span className="line" style={{ "--i": 1 } as React.CSSProperties}>
            <span>
              need <span className="script">next?</span>
            </span>
          </span>
        </h1>
        <div className="svc-head__copy grid12">
          <p className="lede svc-head__lede" data-reveal style={{ "--d": "200ms" } as React.CSSProperties}>
            {SERVICES_INTRO.lede}
          </p>
          <p className="body muted svc-head__body" data-reveal style={{ "--d": "300ms" } as React.CSSProperties}>
            {SERVICES_INTRO.body}
          </p>
        </div>
        <nav className="svc-index" aria-label="Services on this page">
          <ol>
            {SERVICE_CATEGORIES.map((c, i) => (
              <li key={c.id} data-reveal style={{ "--d": `${120 + i * 40}ms` } as React.CSSProperties}>
                <a href={`#${c.id}`} className="svc-index__link">
                  <span className="svc-index__n">{pad(i + 1)}</span>
                  <span className="svc-index__name">{c.name}</span>
                  <span className="svc-index__arrow" aria-hidden="true">
                    ↓
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </header>

      <HoverPreview className="wrap svc-cats">
        {SERVICE_CATEGORIES.map((c, i) => {
          const work = c.work.map((s) => getProject(s)).filter((p): p is Project => !!p);
          return (
            <section key={c.id} id={c.id} className="svc-cat grid12" aria-labelledby={`${c.id}-title`}>
              <div className="svc-cat__head" data-reveal>
                <span className="svc-cat__n" aria-hidden="true">
                  {pad(i + 1)}
                </span>
                <h2 id={`${c.id}-title`} className="svc-cat__name">
                  {c.name}
                </h2>
              </div>
              <div className="svc-cat__body">
                <p className="svc-cat__tagline" data-reveal>
                  {c.tagline}
                </p>
                <p className="body muted" data-reveal style={{ "--d": "80ms" } as React.CSSProperties}>
                  {c.body}
                </p>
                <ul className="svc-cat__items" data-reveal style={{ "--d": "140ms" } as React.CSSProperties}>
                  {c.items.map((it, k) => (
                    <li key={it} style={{ "--k": k } as React.CSSProperties}>
                      {it}
                    </li>
                  ))}
                </ul>
                {c.note && <p className="svc-cat__note">{c.note}</p>}
                {work.length > 0 && (
                  <div className="svc-cat__work" data-reveal style={{ "--d": "200ms" } as React.CSSProperties}>
                    <p className="svc-cat__seen">See it in</p>
                    <ul>
                      {work.map((p) => (
                        <li key={p.slug}>
                          <Link href={`/work/${p.slug}`} prefetch={true} className="svc-cat__case" {...previewOf(p)}>
                            <span className="underline-draw">{p.client}</span> <span aria-hidden="true">→</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </HoverPreview>

      <section className="section wrap ways" aria-labelledby="ways-title">
        <h2 id="ways-title" className="d2 ways__title" data-reveal>
          {WAYS_TO_WORK.title}
        </h2>
        <ol className="ways__list">
          {WAYS_TO_WORK.ways.map((w, i) => (
            <li key={w.name} className="ways__item" data-reveal style={{ "--d": `${i * 100}ms` } as React.CSSProperties}>
              <span className="ways__n" aria-hidden="true">
                {pad(i + 1)}
              </span>
              <h3 className="ways__name">{w.name}</h3>
              <p className="body muted">{w.body}</p>
            </li>
          ))}
        </ol>
        <div className="ways__team" data-reveal>
          <h3 className="ways__team-name">{WAYS_TO_WORK.team.name}</h3>
          <p className="lede muted">{WAYS_TO_WORK.team.body}</p>
        </div>
      </section>

      <section className="section wrap faq grid12" aria-labelledby="faq-title">
        <h2 id="faq-title" className="d2 faq__title" data-reveal>
          FAQs
        </h2>
        <div className="faq__list">
          {SERVICE_FAQS.map((f, i) => (
            <details key={f.q} className="faq__item" data-reveal style={{ "--d": `${i * 50}ms` } as React.CSSProperties}>
              <summary className="faq__q">
                <span>{f.q}</span>
                <span className="faq__icon" aria-hidden="true" />
              </summary>
              <p className="body muted faq__a">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <ClosingCTA
        title={SERVICES_CLOSING.title}
        sub={SERVICES_CLOSING.sub}
        items={[
          { label: SERVICES_CLOSING.button, href: "/connect" },
          { label: "See the work", note: "Launches, feeds and brands we've built.", href: "/work" },
          { label: SITE.email, note: "Or write to us directly.", href: `mailto:${SITE.email}`, external: true },
        ]}
      />
    </>
  );
}
