import Link from "next/link";
import { LogoMark } from "@/components/LogoMark";
import { Badge } from "@/components/Logo";
import {
  FAQS_OPTIN,
  FOR_YOU,
  LEARN,
  NEXT_STEPS,
  NOT_FOR_YOU,
  OPTIN_CTA,
  OPTIN_MICRO,
  PAINS,
  REFRAME,
  RESULTS,
  TRUST_LOGOS,
} from "@/lib/funnel";

/* Opt-in page sections (v4). One centred column, one heading size, no eyebrow labels,
   one point per section, and the same CTA wherever a CTA appears. */

type CSS = React.CSSProperties;
const stagger = (i: number, step = 120) => ({ "--d": `${i * step}ms` }) as CSS;

export function OptinCta({ label = OPTIN_CTA }: { label?: string }) {
  return (
    <div className="o-cta" data-reveal>
      <Link href="#optin" className="btn btn--lime f-submit--big o-cta__btn">
        {label} <span className="arrow">→</span>
      </Link>
      <p className="f-micro mono">{OPTIN_MICRO}</p>
    </div>
  );
}

function Section({
  id,
  title,
  lede,
  width = "narrow",
  children,
}: {
  id: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  width?: "narrow" | "wide";
  children: React.ReactNode;
}) {
  return (
    <section className={`o-sec o-sec--${width} wrap`} aria-labelledby={id}>
      <header className="o-head">
        <h2 id={id} className="o-h2" data-reveal>
          {title}
        </h2>
        {lede ? (
          <p className="o-lede" data-reveal style={stagger(1, 80)}>
            {lede}
          </p>
        ) : null}
      </header>
      {children}
    </section>
  );
}

/** A quiet line of client names right under the hero. */
export function TrustLine() {
  return (
    <div className="wrap o-trust" data-reveal>
      <p className="o-trust__lead">Trusted by founders at</p>
      <ul className="o-trust__list">
        {TRUST_LOGOS.map((c) => (
          <li key={c.logo}>
            <LogoMark logoKey={c.logo} name={c.name} base={104} />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Problem → reframe. */
export function Problem() {
  return (
    <Section id="pain-title" title="Things founders tell us on the first call.">
      <ul className="o-pains">
        {PAINS.map((p, i) => (
          <li key={p} data-reveal style={stagger(i)}>
            <span aria-hidden="true">&ldquo;</span>
            {p}&rdquo;
          </li>
        ))}
      </ul>
      <div className="o-reframe" data-reveal>
        <p className="o-reframe__t">{REFRAME.title}</p>
        <p className="o-reframe__b">{REFRAME.body}</p>
      </div>
    </Section>
  );
}

/** Template "BODY": what the video teaches, then the CTA. */
export function Learn() {
  return (
    <Section id="learn-title" title="In this short, to-the-point video, you'll learn:">
      <ol className="o-learn">
        {LEARN.map((l, i) => (
          <li key={l.title} data-reveal style={stagger(i, 160)}>
            <span className="o-learn__n" aria-hidden="true">
              {i + 1}
            </span>
            <div>
              <h3 className="o-h3">{l.title}</h3>
              <p className="o-p">{l.body}</p>
            </div>
          </li>
        ))}
      </ol>
      <OptinCta />
    </Section>
  );
}

/** The one proof block. */
export function Results() {
  return (
    <Section
      id="results-title"
      width="wide"
      title="The same thinking, on real briefs."
      lede="Every result here has the client's name next to it."
    >
      <ul className="o-results">
        {RESULTS.map((r, i) => (
          <li key={r.client} className="o-card o-result" data-reveal style={stagger(i, 160)}>
            <p className="o-result__stat">{r.stat}</p>
            <p className="o-result__what">{r.what}</p>
            <p className="o-p o-result__story">{r.story}</p>
            <p className="o-result__client">{r.client}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** Qualification: who it's for, who it isn't. */
export function Fit() {
  return (
    <Section id="fit-title" width="wide" title="This isn't for everyone." lede="We do our best work with a certain kind of founder.">
      <div className="o-fit">
        <div className="o-card o-fit__col o-fit__col--yes" data-theme="green" data-reveal>
          <h3 className="o-h3">It&apos;s for you if</h3>
          <ul>
            {FOR_YOU.map((t) => (
              <li key={t}>
                <span className="o-fit__i" aria-hidden="true">
                  ✓
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="o-card o-fit__col" data-reveal style={stagger(1)}>
          <h3 className="o-h3">It&apos;s not for you if</h3>
          <ul>
            {NOT_FOR_YOU.map((t) => (
              <li key={t}>
                <span className="o-fit__i o-fit__i--no" aria-hidden="true">
                  ✕
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <OptinCta />
    </Section>
  );
}

/** Authority: who is behind the training. */
export function Founders() {
  return (
    <Section id="founders-title" width="wide" title="Who you'll be learning from.">
      <div className="o-founders">
        <div className="o-founders__plate" data-theme="green" data-reveal>
          <Badge size={88} />
          <p className="script o-founders__sign" aria-hidden="true">
            Mallika &amp; Chaitali
          </p>
        </div>
        <div className="o-founders__text" data-reveal style={stagger(1)}>
          <p className="o-founders__lead">
            Mallika and Chaitali run Aestheticks, a boutique branding and marketing studio in Mumbai.
          </p>
          <p className="o-p">
            They visit the site, use the product, talk to the founders and study the competition before suggesting
            anything. Then they stay involved, from the first decision to the last post. Real estate, hospitality,
            beauty, fragrance, food and education brands have trusted them with their marketing.
          </p>
          <p className="o-founders__quote">&ldquo;We work on our clients&apos; brands like they&apos;re our own.&rdquo;</p>
        </div>
      </div>
    </Section>
  );
}

/** What happens after the form, so the next click feels safe. */
export function NextSteps() {
  return (
    <Section id="next-title" width="wide" title="What happens after you click.">
      <ol className="o-steps">
        {NEXT_STEPS.map((s, i) => (
          <li key={s.title} className="o-card o-step" data-reveal style={stagger(i, 140)}>
            <span className="o-step__n" aria-hidden="true">
              {i + 1}
            </span>
            <h3 className="o-h3">{s.title}</h3>
            <p className="o-p">{s.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Questions() {
  return (
    <Section id="faq-title" title="Fair questions.">
      <div className="o-faq">
        {FAQS_OPTIN.map((f) => (
          <details key={f.q} className="f-qa o-qa" data-reveal>
            <summary className="o-h3">
              {f.q}
              <span className="f-qa__icon" aria-hidden="true" />
            </summary>
            <p className="o-p">{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

export function Close() {
  return (
    <section className="wrap o-close-wrap" aria-labelledby="close-title" data-sticky-hide>
      <div className="o-close" data-theme="green" data-reveal>
        <h2 id="close-title" className="o-h2">
          Your product is good. Let&apos;s make sure people <span className="script">get it.</span>
        </h2>
        <p className="o-lede">Watch the free training. If it makes sense for your brand, we&apos;ll talk.</p>
        <OptinCta />
      </div>
    </section>
  );
}
