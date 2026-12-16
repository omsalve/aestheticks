"use server";

import { Resend } from "resend";
import { BUDGET_RANGE, LIMITS, SERVICE_INTEREST, TIMELINE } from "@/lib/connect";
import { SITE } from "@/lib/site";

/* Connect enquiry → email via Resend.
   - RESEND_API_KEY      Resend API key
   - CONTACT_TO_EMAIL    who receives enquiries (comma-separated for several)
   - CONTACT_FROM_EMAIL  sender on a domain verified in Resend, e.g. "Aestheticks <enquiries@aestheticks.in>"
   - CONTACT_AUTOREPLY   "on" to also send the enquirer a short confirmation
   The team email's Reply-To is the enquirer, so replying from the inbox goes straight to them. */

export type EnquiryErrors = Partial<Record<"name" | "company" | "email" | "phone" | "services" | "brief", string>>;
export type EnquiryResult = { ok: true } | { ok: false; errors: EnquiryErrors; message?: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_FILL_MS = 2500; // faster than a person can fill the form: treat as a bot

const str = (fd: FormData, k: string, max: number) => String(fd.get(k) ?? "").trim().slice(0, max);
const pick = <T extends readonly string[]>(v: string, list: T) => (list.includes(v) ? v : "");
const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const sendFailed = () =>
  `We couldn't send that just now. Please try again in a moment, or email us at ${SITE.email}.`;

export async function submitEnquiry(fd: FormData): Promise<EnquiryResult> {
  // spam: a hidden field people never see, and a minimum time on the form. Bots get a quiet "ok".
  const started = Number(fd.get("t") ?? 0);
  if (str(fd, "website", 200) || !started || Date.now() - started < MIN_FILL_MS) return { ok: true };

  const e = {
    name: str(fd, "name", LIMITS.name),
    company: str(fd, "company", LIMITS.company),
    email: str(fd, "email", LIMITS.email).toLowerCase(),
    phone: str(fd, "phone", LIMITS.phone),
    services: fd
      .getAll("services")
      .map(String)
      .filter((s): s is (typeof SERVICE_INTEREST)[number] => (SERVICE_INTEREST as readonly string[]).includes(s)),
    brief: str(fd, "brief", LIMITS.brief),
    budget: pick(str(fd, "budget", 40), BUDGET_RANGE),
    timeline: pick(str(fd, "timeline", 40), TIMELINE),
  };

  const errors: EnquiryErrors = {};
  if (e.name.length < 2) errors.name = "Tell us your name.";
  if (e.company.length < 2) errors.company = "Add your company or brand name. A working name is fine.";
  if (!EMAIL.test(e.email)) errors.email = "That email doesn't look right.";
  const digits = e.phone.replace(/\D/g, "");
  if (e.phone && (digits.length < 8 || digits.length > 15)) errors.phone = "Check the number, or leave it blank.";
  if (!e.services.length) errors.services = "Pick at least one. “Not sure yet” counts.";
  if (e.brief.length < 20) errors.brief = "A few sentences help us come prepared.";
  if (Object.keys(errors).length) return { ok: false, errors };

  const key = process.env.RESEND_API_KEY;
  const to = (process.env.CONTACT_TO_EMAIL ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!key || !to.length || !from) {
    console.warn("[connect] Resend is not configured (RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL).");
    if (process.env.NODE_ENV !== "production") {
      console.info("[connect] enquiry (dev, not emailed):", JSON.stringify(e));
      return { ok: true };
    }
    return { ok: false, errors: {}, message: sendFailed() };
  }

  const resend = new Resend(key);
  const nonce = str(fd, "nonce", 64);
  const rows: [string, string][] = [
    ["Name", e.name],
    ["Company", e.company],
    ["Email", e.email],
    ["Phone", e.phone || "—"],
    ["Interested in", e.services.join(", ")],
    ["Budget", e.budget || "—"],
    ["Timeline", e.timeline || "—"],
  ];

  const { error } = await resend.emails.send(
    {
      from,
      to,
      replyTo: e.email,
      subject: `New enquiry: ${e.name}, ${e.company}`,
      text: `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nProject brief:\n${e.brief}\n\nSent from ${SITE.url}/connect. Reply to this email to answer ${e.name}.`,
      html: teamHtml(rows, e.brief, e.name),
      tags: [{ name: "source", value: "connect" }],
    },
    nonce ? { idempotencyKey: `enquiry/${nonce}` } : undefined,
  );
  if (error) {
    console.error("[connect] Resend error:", error.name, error.message);
    return { ok: false, errors: {}, message: sendFailed() };
  }

  if (process.env.CONTACT_AUTOREPLY === "on") {
    // best effort: the enquiry has already reached the team
    const reply = await resend.emails.send(
      {
        from,
        to: e.email,
        replyTo: to[0],
        subject: "We've got your note",
        text: autoreplyText(e.name),
        html: autoreplyHtml(e.name),
      },
      nonce ? { idempotencyKey: `enquiry-reply/${nonce}` } : undefined,
    );
    if (reply.error) console.error("[connect] autoreply failed:", reply.error.message);
  }

  return { ok: true };
}

/* ── email bodies: plain tables, inline styles, brand colours ── */

function teamHtml(rows: [string, string][], brief: string, name: string) {
  const tr = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 16px 8px 0;color:#3f6158;font-size:13px;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:8px 0;font-size:15px;color:#11574a">${esc(v)}</td></tr>`,
    )
    .join("");
  return `<div style="background:#eadfc4;padding:32px 16px;font-family:Arial,Helvetica,sans-serif">
<div style="max-width:560px;margin:0 auto;background:#f4eedf;border-radius:16px;padding:28px">
<p style="margin:0 0 4px;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#b8236f">New enquiry · Connect page</p>
<h1 style="margin:0 0 20px;font-size:22px;color:#11574a">${esc(name)} wants to talk</h1>
<table style="border-collapse:collapse;width:100%">${tr}</table>
<h2 style="margin:24px 0 8px;font-size:14px;color:#11574a">Project brief</h2>
<p style="margin:0;font-size:15px;line-height:1.6;color:#11574a;white-space:pre-wrap">${esc(brief)}</p>
<p style="margin:24px 0 0;font-size:12px;color:#3f6158">Reply to this email to answer ${esc(name)} directly.</p>
</div></div>`;
}

/* TBC: client sign-off on the confirmation copy */
const first = (name: string) => name.split(/\s+/)[0] ?? name;
function autoreplyText(name: string) {
  return `Hi ${first(name)},\n\nThanks for telling us what you're working on. We'll read it properly and come back to you by email, usually with a few questions.\n\nIf something changes in the meantime, just reply to this email.\n\nAestheticks\n${SITE.url}`;
}
function autoreplyHtml(name: string) {
  return `<div style="background:#eadfc4;padding:32px 16px;font-family:Arial,Helvetica,sans-serif">
<div style="max-width:520px;margin:0 auto;background:#f4eedf;border-radius:16px;padding:28px;color:#11574a;font-size:15px;line-height:1.6">
<p style="margin:0 0 14px">Hi ${esc(first(name))},</p>
<p style="margin:0 0 14px">Thanks for telling us what you're working on. We'll read it properly and come back to you by email, usually with a few questions.</p>
<p style="margin:0 0 20px">If something changes in the meantime, just reply to this email.</p>
<p style="margin:0;font-weight:700">Aestheticks</p>
<p style="margin:0"><a href="${SITE.url}" style="color:#b8236f">${SITE.url.replace(/^https?:\/\//, "")}</a></p>
</div></div>`;
}
