"use server";

import { BUDGET, CHALLENGES, REVENUE_GOAL, REVENUE_NOW, ROLES, TIMELINE, isQualified } from "@/lib/funnel";

/* Lead capture for the ad funnel. Each submission is POSTed as JSON to LEAD_WEBHOOK_URL
   (a Google Sheets Apps Script, Zapier, Make, Pabbly or CRM endpoint). Without it, leads are only
   logged on the server: set it before ads go live (docs/funnel/FUNNEL.md). */

export type FieldErrors = Partial<Record<string, string>>;
export type ActionResult = { ok: true; qualified?: boolean } | { ok: false; errors: FieldErrors; message?: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const str = (fd: FormData, k: string, max = 500) => String(fd.get(k) ?? "").trim().slice(0, max);
const digits = (s: string) => s.replace(/\D/g, "");
const oneOf = (v: string, list: readonly string[]) => list.includes(v);

function meta(fd: FormData) {
  let utm: Record<string, string> = {};
  try {
    const parsed: unknown = JSON.parse(str(fd, "utm", 2000) || "{}");
    if (parsed && typeof parsed === "object") utm = parsed as Record<string, string>;
  } catch {
    /* ignore malformed attribution */
  }
  return { utm, page: str(fd, "page", 200), submittedAt: new Date().toISOString() };
}

async function deliver(payload: Record<string, unknown>) {
  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) {
    console.warn("[funnel] LEAD_WEBHOOK_URL is not set; lead only logged:", JSON.stringify(payload));
    return true;
  }
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error("[funnel] webhook responded", res.status);
    return res.ok;
  } catch (err) {
    console.error("[funnel] webhook failed", err);
    return false;
  }
}

function contact(fd: FormData, errors: FieldErrors) {
  const name = str(fd, "name", 120);
  const email = str(fd, "email", 200).toLowerCase();
  const phone = str(fd, "phone", 30);
  if (name.length < 2) errors.name = "Tell us your name.";
  if (!EMAIL.test(email)) errors.email = "That email doesn't look right.";
  const d = digits(phone);
  if (d.length < 10 || d.length > 15) errors.phone = "Add a WhatsApp number we can reach you on.";
  return { name, email, phone };
}

const SAVE_FAILED = "We couldn't save that just now. Please try again in a moment.";

export async function submitOptin(fd: FormData): Promise<ActionResult> {
  const errors: FieldErrors = {};
  const c = contact(fd, errors);
  const role = str(fd, "role", 80);
  if (!oneOf(role, ROLES)) errors.role = "Pick the one that fits best.";
  if (Object.keys(errors).length) return { ok: false, errors };

  const sent = await deliver({ type: "optin", ...c, role, ...meta(fd) });
  return sent ? { ok: true } : { ok: false, errors: {}, message: SAVE_FAILED };
}

export async function submitApplication(fd: FormData): Promise<ActionResult> {
  const errors: FieldErrors = {};
  const c = contact(fd, errors);
  const a = {
    profile: str(fd, "profile", 300),
    role: str(fd, "about", 1000),
    challenge: str(fd, "challenge", 200),
    revenueNow: str(fd, "revenueNow", 40),
    revenueGoal: str(fd, "revenueGoal", 40),
    blocker: str(fd, "blocker", 3000),
    budget: str(fd, "budget", 20),
    timeline: str(fd, "timeline", 20),
  };
  if (a.profile.length < 3) errors.profile = "Add your website or a social profile.";
  if (a.role.length < 3) errors.about = "Tell us a little about what you do.";
  if (!oneOf(a.challenge, CHALLENGES)) errors.challenge = "Pick the closest one.";
  if (!oneOf(a.revenueNow, REVENUE_NOW)) errors.revenueNow = "Pick a range.";
  if (!oneOf(a.revenueGoal, REVENUE_GOAL)) errors.revenueGoal = "Pick a range.";
  if (a.blocker.length < 10) errors.blocker = "A sentence or two helps us prepare.";
  if (!oneOf(a.budget, BUDGET.map((b) => b.value))) errors.budget = "Pick one.";
  if (!oneOf(a.timeline, TIMELINE.map((t) => t.value))) errors.timeline = "Pick one.";
  if (Object.keys(errors).length) return { ok: false, errors };

  const qualified = isQualified(a.budget, a.timeline);
  const sent = await deliver({ type: "application", ...c, ...a, qualified, ...meta(fd) });
  return sent ? { ok: true, qualified } : { ok: false, errors: {}, message: SAVE_FAILED };
}
