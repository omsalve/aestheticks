import type { Metadata } from "next";
import { ConnectForm } from "@/components/connect/ConnectForm";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Connect",
  description:
    "Tell Aestheticks what you're building: a new brand, a launch, or something you know could be better. We'll bring questions, and probably a few ideas too.",
  alternates: { canonical: "/connect" },
};

const mail = (subject: string) => `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`;

/* Connect (Website FINAL §9): opening → enquiry form → direct contact → other enquiries → social
   links → privacy acknowledgement (in the form). Copy from the Services doc's closing CTA. */
export default function ConnectPage() {
  return (
    <>
      <header className="connect-head wrap">
        <p className="mono work-head__crumb" data-reveal>
          Aestheticks / Connect
        </p>
        <h1 className="d1 connect-head__title" data-reveal style={{ "--d": "80ms" } as React.CSSProperties}>
          What are you <span className="script">working</span> on?
        </h1>
        <p className="lede connect-head__sub" data-reveal style={{ "--d": "160ms" } as React.CSSProperties}>
          A new brand, a launch, or something you know could be better? Tell us about it.{" "}
          <span className="muted">We&apos;ll bring questions. Probably a few ideas too.</span>
        </p>
      </header>

      <section className="connect wrap grid12" aria-label="Enquiry">
        <div className="connect__form" data-reveal style={{ "--d": "240ms" } as React.CSSProperties}>
          <ConnectForm />
        </div>

        <aside className="connect__aside" aria-label="Other ways to reach us">
          <div className="connect__block" data-reveal style={{ "--d": "320ms" } as React.CSSProperties}>
            <h2 className="connect__h">Rather write to us?</h2>
            <a className="connect__email" href={mail("New project")}>
              {SITE.email}
            </a>
            {SITE.phone ? (
              <a className="connect__line" href={`tel:${SITE.phone.replace(/[^\d+]/g, "")}`}>
                {SITE.phone}
              </a>
            ) : null}
            <p className="connect__line">{SITE.office}</p>
            <p className="connect__note">We work with brands across India and internationally.</p>
          </div>

          <div className="connect__block" data-reveal style={{ "--d": "400ms" } as React.CSSProperties}>
            <h2 className="connect__h">Not a project?</h2>
            <ul className="connect__list">
              <li>
                <span className="connect__k">Careers</span>
                <span>
                  Send your work and a note about yourself to{" "}
                  <a href={mail("Careers")} className="connect__a">
                    {SITE.email}
                  </a>
                  .
                </span>
              </li>
              <li>
                <span className="connect__k">Collaborations</span>
                <span>
                  Creators, studios and partners: tell us what you have in mind at{" "}
                  <a href={mail("Collaboration")} className="connect__a">
                    {SITE.email}
                  </a>
                  .
                </span>
              </li>
            </ul>
          </div>

          <div className="connect__block" data-reveal style={{ "--d": "480ms" } as React.CSSProperties}>
            <h2 className="connect__h">Elsewhere</h2>
            <ul className="connect__social">
              {SITE.social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer">
                    {s.label} <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>
    </>
  );
}
