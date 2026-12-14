"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { submitApplication, type ActionResult } from "@/app/(funnel)/audit/actions";
import { BUDGET, CHALLENGES, FUNNEL, REVENUE_GOAL, REVENUE_NOW, ROUTES, TIMELINE } from "@/lib/funnel";
import { Field, Submit } from "./OptinForm";
import { getLenis } from "@/lib/lenis";
import { captureUtm, firstName, saveLead, track, useLead, withMeta } from "./lead";

/* The template's application form ("contact first"), split into four short steps so it never looks
   like a wall of questions. Qualified applicants pick a time on the embedded calendar; everyone
   else goes straight to "application under review". */

const STEPS = ["You", "Your brand", "The numbers", "Be honest"];
// which step each server-side field error belongs to
const STEP_OF: Record<string, number> = { name: 0, email: 0, phone: 0, profile: 1, about: 1, challenge: 1, revenueNow: 2, revenueGoal: 2, blocker: 3, budget: 3, timeline: 3 };

function Choice({ name, options, error }: { name: string; options: readonly (string | { value: string; label: string })[]; error?: string }) {
  return (
    <>
      <div className="f-choices">
        {options.map((o, i) => {
          const value = typeof o === "string" ? o : o.value;
          const label = typeof o === "string" ? o : o.label;
          const id = `${name}-${i}`;
          return (
            <label key={value} htmlFor={id} className="f-choice">
              <input id={id} type="radio" name={name} value={value} required />
              <span className="f-choice__box" aria-hidden="true" />
              <span className="f-choice__text">{label}</span>
            </label>
          );
        })}
      </div>
      {error ? (
        <p className="f-field__error" role="alert">
          {error}
        </p>
      ) : null}
    </>
  );
}

function Legend({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <legend className="f-legend">
      <span className="mono f-legend__n">
        Step {n} of {STEPS.length}
      </span>
      <span className="h3">{children}</span>
    </legend>
  );
}

function Booking({ name, email }: { name: string; email: string }) {
  const router = useRouter();

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (!/^https:\/\/([\w-]+\.)?calendly\.com$/.test(e.origin)) return;
      if ((e.data as { event?: string } | null)?.event === "calendly.event_scheduled") {
        track("Schedule", { content_name: FUNNEL.offer });
        saveLead({ status: "booked" });
        router.push(ROUTES.booked);
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [router]);

  if (!FUNNEL.bookingUrl) {
    return (
      <div className="f-cal f-cal--empty">
        <p className="mono eyebrow">Calendar not connected yet</p>
        <p className="body">
          Set <code>NEXT_PUBLIC_BOOKING_URL</code> to the Calendly link and the booking calendar appears here.
        </p>
        <button
          type="button"
          className="btn"
          onClick={() => {
            saveLead({ status: "booked" });
            router.push(ROUTES.booked);
          }}
        >
          Continue <span className="arrow">→</span>
        </button>
      </div>
    );
  }

  const src = new URL(FUNNEL.bookingUrl);
  src.searchParams.set("embed_domain", window.location.host);
  src.searchParams.set("embed_type", "Inline");
  src.searchParams.set("hide_gdpr_banner", "1");
  src.searchParams.set("background_color", "f4eedf");
  src.searchParams.set("text_color", "11574a");
  src.searchParams.set("primary_color", "e03890");
  if (name) src.searchParams.set("name", name);
  if (email) src.searchParams.set("email", email);
  return <iframe className="f-cal" src={src.toString()} title="Pick a time for your call" />;
}

export function ApplyForm() {
  const lead = useLead();
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [step, setStep] = useState(0);
  const [result, setResult] = useState<ActionResult | null>(null);
  const [booking, setBooking] = useState<{ name: string; email: string } | null>(null);
  const errors = result && !result.ok ? result.errors : {};

  useEffect(() => {
    captureUtm();
    router.prefetch(ROUTES.booked);
  }, [router]);

  // scroll the card's top into view on every step change (but not on first render)
  const moved = useRef(false);
  useEffect(() => {
    if (!moved.current) {
      moved.current = true;
      return;
    }
    const el = document.getElementById("apply");
    if (el && el.getBoundingClientRect().top < 0) {
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(el, { duration: 0.8 });
      else el.scrollIntoView({ block: "start" });
    }
    formRef.current?.querySelector<HTMLElement>(`fieldset[data-step="${step}"] input, fieldset[data-step="${step}"] textarea`)?.focus({ preventScroll: true });
  }, [step, booking]);

  const validStep = (i: number) => {
    const fs = formRef.current?.querySelector(`fieldset[data-step="${i}"]`);
    const bad = Array.from(fs?.querySelectorAll<HTMLInputElement>("input, select, textarea") ?? []).find((el) => !el.checkValidity());
    if (bad) {
      bad.reportValidity();
      return false;
    }
    return true;
  };

  const next = () => {
    if (validStep(step)) setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  async function action(fd: FormData) {
    const res = await submitApplication(withMeta(fd));
    if (!res.ok) {
      setResult(res);
      const first = Object.keys(res.errors).map((k) => STEP_OF[k] ?? 0).sort()[0];
      if (first !== undefined) setStep(first);
      return;
    }
    const name = String(fd.get("name") ?? "");
    const email = String(fd.get("email") ?? "");
    saveLead({ name, email, phone: String(fd.get("phone") ?? ""), status: res.qualified ? "booked" : "review" });
    track("SubmitApplication", { content_name: FUNNEL.offer, qualified: res.qualified });
    if (res.qualified) setBooking({ name, email });
    else router.push(ROUTES.booked);
  }

  const aria = (k: string) => ({ "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `a-${k}-err` : undefined });
  const pct = booking ? 100 : Math.round(((step + 1) / (STEPS.length + 1)) * 100);

  return (
    <div className="f-apply__card" id="apply">
      <div className="f-progress" aria-hidden="true">
        <span style={{ width: `${pct}%` }} />
      </div>

      {booking ? (
        <div className="f-booking">
          <p className="mono eyebrow">Last step · Pick a time</p>
          <h2 className="d3">
            You&apos;re a fit, {firstName(booking.name) || "friend"}. <span className="script">Pick</span> a slot.
          </h2>
          <p className="body muted">Choose a time that suits you. You&apos;ll get a confirmation email with the meeting link.</p>
          <Booking name={booking.name} email={booking.email} />
        </div>
      ) : (
        <form
          ref={formRef}
          action={action}
          className="f-form f-form--apply"
          aria-label="Application"
          onKeyDown={(e) => {
            // Enter moves to the next step instead of submitting half a form
            const t = e.target as HTMLElement;
            if (e.key === "Enter" && t.tagName === "INPUT" && step < STEPS.length - 1) {
              e.preventDefault();
              next();
            }
          }}
        >
          <fieldset data-step="0" hidden={step !== 0}>
            <Legend n={1}>First, where do we reach you?</Legend>
            <Field id="a-name" label="Full name" error={errors.name}>
              <input id="a-name" name="name" className="f-input" autoComplete="name" required minLength={2} defaultValue={lead.name} key={`n${lead.name ?? ""}`} {...aria("name")} />
            </Field>
            <Field id="a-email" label="Email" error={errors.email}>
              <input id="a-email" name="email" type="email" className="f-input" autoComplete="email" inputMode="email" required defaultValue={lead.email} key={`e${lead.email ?? ""}`} {...aria("email")} />
            </Field>
            <Field id="a-phone" label="WhatsApp number" error={errors.phone}>
              <input id="a-phone" name="phone" type="tel" className="f-input" autoComplete="tel" inputMode="tel" required minLength={10} defaultValue={lead.phone} key={`p${lead.phone ?? ""}`} {...aria("phone")} />
            </Field>
          </fieldset>

          <fieldset data-step="1" hidden={step !== 1}>
            <Legend n={2}>Tell us about the brand.</Legend>
            <Field id="a-profile" label="Website, Instagram or LinkedIn" error={errors.profile} hint="The link that shows your brand best.">
              <input id="a-profile" name="profile" className="f-input" autoComplete="url" required minLength={3} placeholder="yourbrand.com or @yourbrand" {...aria("profile")} />
            </Field>
            <Field id="a-about" label="What do you do, and what's your role in the business?" error={errors.about}>
              <input id="a-about" name="about" className="f-input" required minLength={3} placeholder="e.g. Co-founder of a D2C skincare brand" {...aria("about")} />
            </Field>
            <div className="f-field">
              <p className="f-field__label" id="a-challenge-l">
                What&apos;s the biggest challenge in your marketing right now?
              </p>
              <div role="radiogroup" aria-labelledby="a-challenge-l">
                <Choice name="challenge" options={CHALLENGES} error={errors.challenge} />
              </div>
            </div>
          </fieldset>

          <fieldset data-step="2" hidden={step !== 2}>
            <Legend n={3}>Where the business is, and where it&apos;s going.</Legend>
            <div className="f-field">
              <p className="f-field__label" id="a-rn-l">
                Current monthly revenue
              </p>
              <div role="radiogroup" aria-labelledby="a-rn-l">
                <Choice name="revenueNow" options={REVENUE_NOW} error={errors.revenueNow} />
              </div>
            </div>
            <div className="f-field">
              <p className="f-field__label" id="a-rg-l">
                Where you want monthly revenue to be in a year
              </p>
              <div role="radiogroup" aria-labelledby="a-rg-l">
                <Choice name="revenueGoal" options={REVENUE_GOAL} error={errors.revenueGoal} />
              </div>
            </div>
          </fieldset>

          <fieldset data-step="3" hidden={step !== 3}>
            <Legend n={4}>Last bit. Be 100% honest.</Legend>
            <Field
              id="a-blocker"
              label="What do you think is stopping you from fixing this?"
              error={errors.blocker}
              hint="The more specific you are, the more useful our call will be."
            >
              <textarea id="a-blocker" name="blocker" className="f-input f-textarea" required minLength={10} rows={4} {...aria("blocker")} />
            </Field>
            <div className="f-field">
              <p className="f-field__label" id="a-b-l">
                Which best describes your marketing budget?
              </p>
              <div role="radiogroup" aria-labelledby="a-b-l">
                <Choice name="budget" options={BUDGET} error={errors.budget} />
              </div>
            </div>
            <div className="f-field">
              <p className="f-field__label" id="a-t-l">
                How soon are you ready to start working on your brand?
              </p>
              <div role="radiogroup" aria-labelledby="a-t-l">
                <Choice name="timeline" options={TIMELINE} error={errors.timeline} />
              </div>
            </div>
          </fieldset>

          {result && !result.ok && result.message ? (
            <p className="f-field__error" role="alert">
              {result.message}
            </p>
          ) : null}

          <div className="f-nav">
            {step > 0 ? (
              <button type="button" className="btn btn--outline" onClick={() => setStep((s) => s - 1)}>
                <span aria-hidden="true">←</span> Back
              </button>
            ) : (
              <span />
            )}
            {step < STEPS.length - 1 ? (
              <button type="button" className="btn btn--lime" onClick={next}>
                Next <span className="arrow">→</span>
              </button>
            ) : (
              <Submit className="btn--lime">
                Submit application <span className="arrow">→</span>
              </Submit>
            )}
          </div>
        </form>
      )}
    </div>
  );
}
