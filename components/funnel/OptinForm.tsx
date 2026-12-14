"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useFormStatus } from "react-dom";
import { submitOptin, type ActionResult } from "@/app/(funnel)/audit/actions";
import { ROLES, ROUTES } from "@/lib/funnel";
import { captureUtm, saveLead, track, useLead, withMeta } from "./lead";

export function Submit({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className={`btn f-submit ${className}`} disabled={pending} aria-disabled={pending}>
      {pending ? (
        <>
          <span className="f-spinner" aria-hidden="true" /> One moment…
        </>
      ) : (
        children
      )}
    </button>
  );
}

export function Field({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="f-field" data-invalid={error ? "" : undefined}>
      <label htmlFor={id} className="f-field__label">
        {label}
      </label>
      {children}
      {error ? (
        <p className="f-field__error" id={`${id}-err`} role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className="f-field__hint" id={`${id}-hint`}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/* Opt-in (template: "Enter your details…"): name, email, WhatsApp, what they do.
   On success: Pixel Lead, remember the lead for the next steps, go to the training. */
export function OptinForm() {
  const router = useRouter();
  const lead = useLead();
  const [result, setResult] = useState<ActionResult | null>(null);
  const errors = result && !result.ok ? result.errors : {};

  useEffect(() => {
    captureUtm();
    router.prefetch(ROUTES.watch);
  }, [router]);

  async function action(fd: FormData) {
    const res = await submitOptin(withMeta(fd));
    if (!res.ok) {
      setResult(res);
      return;
    }
    const name = String(fd.get("name") ?? "");
    saveLead({ name, email: String(fd.get("email") ?? ""), phone: String(fd.get("phone") ?? ""), role: String(fd.get("role") ?? "") });
    track("Lead", { content_name: "Free training opt-in" });
    router.push(ROUTES.watch);
  }

  const aria = (k: string) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `o-${k}-err` : undefined,
  });

  return (
    <form action={action} className="f-form" aria-labelledby="optin-title">
      <Field id="o-name" label="Your name" error={errors.name}>
        <input id="o-name" name="name" className="f-input" autoComplete="name" required minLength={2} defaultValue={lead.name} key={`n${lead.name ?? ""}`} placeholder="Full name" {...aria("name")} />
      </Field>
      <Field id="o-email" label="Email" error={errors.email}>
        <input id="o-email" name="email" type="email" className="f-input" autoComplete="email" inputMode="email" required defaultValue={lead.email} key={`e${lead.email ?? ""}`} placeholder="you@yourbrand.com" {...aria("email")} />
      </Field>
      <Field id="o-phone" label="WhatsApp number" error={errors.phone}>
        <input id="o-phone" name="phone" type="tel" className="f-input" autoComplete="tel" inputMode="tel" required minLength={10} defaultValue={lead.phone} key={`p${lead.phone ?? ""}`} placeholder="+91 98xxx xxxxx" {...aria("phone")} />
      </Field>
      <Field id="o-role" label="What best describes you?" error={errors.role}>
        <select id="o-role" name="role" className="f-input f-select" required defaultValue={lead.role ?? ""} key={`r${lead.role ?? ""}`} {...aria("role")}>
          <option value="" disabled>
            Pick one
          </option>
          {ROLES.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </Field>

      <p className="f-note">
        <strong>Please read:</strong> this is a done-for-you branding and marketing partnership, built for founders and
        businesses ready to invest in their brand. If that isn&apos;t you, please don&apos;t proceed.
      </p>

      {result && !result.ok && result.message ? (
        <p className="f-field__error" role="alert">
          {result.message}
        </p>
      ) : null}

      <Submit className="btn--lime f-submit--big">
        Proceed to the next step <span className="arrow">→</span>
      </Submit>
      <p className="f-micro mono">Free · 20 seconds · No spam, ever</p>
    </form>
  );
}
