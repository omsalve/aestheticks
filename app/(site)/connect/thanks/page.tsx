import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Thanks for getting in touch",
  robots: { index: false, follow: false },
};

/* Submission confirmation (Website FINAL §9). TBC: reply-time promise, once the team agrees one. */
export default function ConnectThanks() {
  return (
    <section className="wrap connect-thanks">
      <h1 className="d1" data-reveal>
        Got it. <span className="script">Thank you.</span>
      </h1>
      <p className="lede connect-thanks__sub" data-reveal style={{ "--d": "100ms" } as React.CSSProperties}>
        Your note is with us. We&apos;ll read it properly and come back to you by email, usually with a few questions.
      </p>
      <p className="body connect-thanks__body" data-reveal style={{ "--d": "180ms" } as React.CSSProperties}>
        Forgot something? Write to{" "}
        <a href={`mailto:${SITE.email}`} className="connect__a">
          {SITE.email}
        </a>{" "}
        and we&apos;ll add it to the conversation.
      </p>
      <div className="connect-thanks__ctas" data-reveal style={{ "--d": "260ms" } as React.CSSProperties}>
        <Link href="/work" className="btn">
          See the work while you wait <span className="arrow">→</span>
        </Link>
        <Link href="/" className="text-link">
          Back home
        </Link>
      </div>
    </section>
  );
}
