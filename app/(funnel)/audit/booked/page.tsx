import type { Metadata } from "next";
import { Badge } from "@/components/Logo";
import { Greeting, IfBooked } from "@/components/funnel/Greeting";
import { ReadBeforeCall } from "@/components/funnel/Sections";

/* Thank-you page (template: "KEEP EXACT"): headline, then "what's next" beside an image and the
   meeting instructions beside the founders' plate. Added: reading for before the call. */

export const metadata: Metadata = {
  title: "Application received",
  description: "Your application is being reviewed.",
};

type CSS = React.CSSProperties;

export default function BookedPage() {
  return (
    <>
      <section className="wrap f-thanks" aria-labelledby="thanks-title">
        <p className="mono eyebrow hero-in" style={{ "--d": "60ms" } as CSS}>
          <Greeting fallback="Done." suffix=", you're done." />
        </p>
        <h1 id="thanks-title" className="f-title f-title--center hero-rise" style={{ "--d": "120ms" } as CSS}>
          <span className="line">
            <span>Congratulations, your application</span>
          </span>
          <span className="line">
            <span>
              is being <span className="script">reviewed.</span>
            </span>
          </span>
        </h1>

        <div className="f-rows">
          <div className="f-row hero-in" style={{ "--d": "320ms" } as CSS}>
            <div className="f-row__plate f-row__plate--lime" aria-hidden="true">
              <span className="f-tick" />
            </div>
            <div className="f-row__text">
              <p className="mono eyebrow">Here&apos;s what&apos;s next</p>
              <h2 className="h3">Confirmation email</h2>
              <IfBooked
                booked={
                  <p className="body">
                    You&apos;ll receive a confirmation email with your session details. Please check your inbox (and
                    promotions folder) and save the event to your calendar.
                  </p>
                }
                review={
                  <p className="body">
                    We&apos;ll read your answers properly and get back to you by email or WhatsApp. Keep an eye on your
                    inbox, including the promotions folder.
                  </p>
                }
              />
            </div>
          </div>

          <div className="f-row hero-in" style={{ "--d": "440ms" } as CSS}>
            <div className="f-row__plate f-row__plate--green" data-theme="green">
              {/* TBC: swap for the founders' portrait once supplied */}
              <Badge size={96} />
              <span className="script f-row__sign" aria-hidden="true">
                Mallika &amp; Chaitali
              </span>
            </div>
            <div className="f-row__text">
              <h2 className="h3">Meeting link</h2>
              <p className="body">The session happens online. The link is in your confirmation email, so make sure your setup is ready.</p>
              <h2 className="h3 f-row__h">Important instructions</h2>
              <ul className="f-rules body">
                <li>Join from a quiet, distraction-free place.</li>
                <li>Be on time. This is a high-value strategy session.</li>
                <li>Come ready to talk openly about your current challenges.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section wrap" aria-labelledby="reads-title">
        <div className="sec-head grid12">
          <div className="sec-head__a">
            <p className="mono eyebrow" data-reveal>
              Before we talk
            </p>
            <h2 id="reads-title" className="d2" data-reveal>
              Five minutes of <span className="script">homework.</span>
            </h2>
          </div>
          <div className="sec-head__b" data-reveal>
            <p className="body muted">See how we think before you meet us. It makes the call more useful.</p>
          </div>
        </div>
        <ReadBeforeCall />
      </section>
    </>
  );
}
