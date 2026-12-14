import type { Metadata } from "next";
import { ApplyForm } from "@/components/funnel/ApplyForm";
import { Greeting } from "@/components/funnel/Greeting";
import { Steps } from "@/components/funnel/Sections";
import { FUNNEL, PROOF } from "@/lib/funnel";

/* Apply page (template: "KEEP EXACT"): the headline, then the application and the calendar. */

export const metadata: Metadata = {
  title: "Apply for your free audit",
  description: `Apply for a free 1:1 ${FUNNEL.offer} with Aestheticks.`,
};

type CSS = React.CSSProperties;

const GET = [
  "An honest look at your brand, content and ads",
  "The one reason people aren't choosing you yet",
  "The direction we'd take, and the first steps",
];

export default function ApplyPage() {
  return (
    <section className="wrap f-apply" aria-labelledby="apply-title">
      <div className="hero-in" style={{ "--d": "60ms" } as CSS}>
        <Steps current={2} />
      </div>
      <h1 id="apply-title" className="f-title f-title--apply hero-rise" style={{ "--d": "120ms" } as CSS}>
        <span className="line">
          <span>Apply to get your free</span>
        </span>
        <span className="line">
          <span>
            1:1 {FUNNEL.offer}{" "}
            <span className="f-point" aria-hidden="true">
              ↓
            </span>
          </span>
        </span>
      </h1>

      <div className="f-apply__grid">
        <div className="hero-in" style={{ "--d": "300ms" } as CSS}>
          <ApplyForm />
        </div>
        <aside className="f-apply__aside hero-in" style={{ "--d": "420ms" } as CSS} aria-label="About the call">
          <p className="mono eyebrow">
            <Greeting fallback="On the call" suffix=", on the call" />
          </p>
          <ul className="f-get">
            {GET.map((g) => (
              <li key={g}>
                <span aria-hidden="true">✓</span> {g}
              </li>
            ))}
          </ul>
          <p className="body muted">
            Four short steps, about two minutes. Qualified applicants pick a time straight away; everyone else hears from
            us by email or WhatsApp.
          </p>
          <ul className="f-mini f-mini--stack">
            {PROOF.slice(0, 3).map((p) => (
              <li key={p.value}>
                <span className="f-mini__v">{p.value}</span>
                <span className="f-mini__l">
                  {p.label} · {p.client}
                </span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
