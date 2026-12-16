"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { submitEnquiry, type EnquiryResult } from "@/app/(site)/connect/actions";
import { Field } from "@/components/funnel/OptinForm";
import { getLenis } from "@/lib/lenis";
import { BUDGET_RANGE, CONNECT_ROUTES, LIMITS, SERVICE_INTEREST, TIMELINE } from "@/lib/connect";

/* Enquiry form (Website FINAL §9). Required: name, company, email, service interest, brief.
   Optional: phone, budget, timeline. Validated on the server; the first invalid field gets focus.
   Submitted via onSubmit, not the form `action` prop: React resets an action form after every
   submit, which would wipe what people typed whenever validation fails. */
export function ConnectForm() {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [result, setResult] = useState<EnquiryResult | null>(null);
  const [stamp, setStamp] = useState({ t: "", nonce: "" });
  const [pending, startTransition] = useTransition();
  const errors = result && !result.ok ? result.errors : {};

  useEffect(() => {
    // set after hydration so the server markup stays identical
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStamp({ t: String(Date.now()), nonce: crypto.randomUUID() });
    router.prefetch(CONNECT_ROUTES.thanks);
  }, [router]);

  useEffect(() => {
    if (!result || result.ok) return;
    const first = Object.keys(result.errors)[0];
    if (!first) return;
    const el = formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`);
    if (!el) return;
    el.focus({ preventScroll: true });
    // Lenis owns page scrolling; it already honours scroll-padding-top, the offset is breathing room
    const box = el.closest<HTMLElement>(".f-field, fieldset") ?? el;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(box, { offset: -24 });
    else box.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [result]);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
    const fd = new FormData(e.currentTarget);
    startTransition(async () => {
      try {
        const res = await submitEnquiry(fd);
        if (res.ok) {
          // drop any Lenis glide (e.g. from an earlier error scroll) so Next's scroll-to-top sticks
          getLenis()?.reset();
          router.push(CONNECT_ROUTES.thanks);
        }
        else setResult(res);
      } catch {
        setResult({ ok: false, errors: {}, message: "We couldn't reach the server. Check your connection and try again." });
      }
    });
  }

  const aria = (k: keyof typeof errors, hint = false) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `c-${k}-err` : hint ? `c-${k}-hint` : undefined,
  });

  return (
    <form ref={formRef} onSubmit={onSubmit} className="f-form c-form" aria-labelledby="connect-form-title" noValidate>
      <h2 id="connect-form-title" className="sr-only">
        Project enquiry
      </h2>
      <input type="hidden" name="t" value={stamp.t} />
      <input type="hidden" name="nonce" value={stamp.nonce} />
      {/* honeypot: hidden from people and assistive tech */}
      <div className="c-hp" aria-hidden="true">
        <label htmlFor="c-website">Website</label>
        <input id="c-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <fieldset className="c-group">
        <legend className="c-group__legend">About you</legend>
        <div className="c-pair">
          <Field id="c-name" label="Your name" error={errors.name}>
            <input id="c-name" name="name" className="f-input" autoComplete="name" required minLength={2} maxLength={LIMITS.name} placeholder="Full name" {...aria("name")} />
          </Field>
          <Field id="c-company" label="Company or brand" error={errors.company}>
            <input id="c-company" name="company" className="f-input" autoComplete="organization" required maxLength={LIMITS.company} placeholder="Working names count" {...aria("company")} />
          </Field>
        </div>
        <div className="c-pair">
          <Field id="c-email" label="Email" error={errors.email}>
            <input id="c-email" name="email" type="email" className="f-input" autoComplete="email" inputMode="email" required maxLength={LIMITS.email} placeholder="you@yourbrand.com" {...aria("email")} />
          </Field>
          <Field id="c-phone" label="Phone or WhatsApp (optional)" error={errors.phone}>
            <input id="c-phone" name="phone" type="tel" className="f-input" autoComplete="tel" inputMode="tel" maxLength={LIMITS.phone} placeholder="+91 98xxx xxxxx" {...aria("phone")} />
          </Field>
        </div>
      </fieldset>

      <fieldset
        className="c-group"
        aria-invalid={errors.services ? true : undefined}
        aria-describedby={errors.services ? "c-services-err" : undefined}
      >
        <legend className="c-group__legend">What can we help with?</legend>
        <p className="f-field__hint c-group__hint">Pick as many as you like.</p>
        <div className="c-tags">
          {SERVICE_INTEREST.map((s) => (
            <label key={s} className="c-tag">
              <input type="checkbox" name="services" value={s} />
              <span className="c-tag__tick" aria-hidden="true" />
              {s}
            </label>
          ))}
        </div>
        {errors.services ? (
          <p className="f-field__error" id="c-services-err" role="alert">
            {errors.services}
          </p>
        ) : null}
      </fieldset>

      <fieldset className="c-group">
        <legend className="c-group__legend">The project</legend>
        <Field id="c-brief" label="What are you building, and where do you need help?" error={errors.brief} hint="Where things are now, what you'd like to change, any dates that matter.">
          <textarea id="c-brief" name="brief" className="f-input f-textarea c-brief" required minLength={20} maxLength={LIMITS.brief} rows={6} placeholder="We're launching a skincare brand in March and need…" {...aria("brief", true)} />
        </Field>
        <div className="c-pair">
          <Field id="c-budget" label="Budget range (optional)">
            <select id="c-budget" name="budget" className="f-input f-select" defaultValue="">
              <option value="">Prefer not to say</option>
              {BUDGET_RANGE.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </Field>
          <Field id="c-timeline" label="Timeline (optional)">
            <select id="c-timeline" name="timeline" className="f-input f-select" defaultValue="">
              <option value="">Prefer not to say</option>
              {TIMELINE.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </Field>
        </div>
      </fieldset>

      {result && !result.ok && result.message ? (
        <p className="f-field__error c-form__error" role="alert">
          {result.message}
        </p>
      ) : null}

      <div className="c-form__foot">
        <button type="submit" className="btn f-submit c-submit" disabled={pending} aria-disabled={pending}>
          {pending ? (
            <>
              <span className="f-spinner" aria-hidden="true" /> Sending…
            </>
          ) : (
            <>
              Tell us about your project <span className="arrow">→</span>
            </>
          )}
        </button>
        <p className="c-privacy">
          We only use these details to reply to you. See our{" "}
          <Link href={CONNECT_ROUTES.privacy} className="c-privacy__link">
            privacy notice
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
