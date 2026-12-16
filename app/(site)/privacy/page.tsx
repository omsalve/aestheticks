import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What Aestheticks collects through this website, why, and how to ask us to delete it.",
  alternates: { canonical: "/privacy" },
};

/* Privacy information (Website FINAL §2, utility pages). Describes what the site actually does today.
   TBC: legal review, the company's registered name/address, and a retention period. */
export default function PrivacyPage() {
  return (
    <article className="wrap privacy">
      <h1 className="d2" data-reveal>
        Privacy
      </h1>
      <p className="lede privacy__lede" data-reveal style={{ "--d": "80ms" } as React.CSSProperties}>
        The short version: we only ask for what we need to reply to you, and we don&apos;t sell it to anyone.
      </p>

      <div className="privacy__body body">
        <h2 className="h3">What we collect</h2>
        <p>
          When you send an enquiry on our Connect page, we receive your name, company, email, the services you&apos;re
          interested in and your project brief, plus your phone number, budget range and timeline if you choose to add them.
        </p>
        <p>
          If you sign up through one of our campaign pages, we receive the details you enter there, along with the campaign
          that brought you to us (for example, an Instagram ad).
        </p>

        <h2 className="h3">Why we collect it</h2>
        <p>
          To reply to your enquiry, prepare for a conversation with you and, if we work together, to run the project. We
          don&apos;t add you to a newsletter or share your details with other businesses for their marketing.
        </p>

        <h2 className="h3">Who processes it</h2>
        <p>
          Enquiries are delivered to our inbox by Resend, an email service. Campaign pages may use the Meta Pixel to measure
          how our ads perform. These providers handle data on our behalf and under their own privacy terms.
        </p>

        <h2 className="h3">Your choices</h2>
        <p>
          You can ask us what we hold about you, or ask us to correct or delete it, by writing to{" "}
          <a href={`mailto:${SITE.email}?subject=Privacy%20request`} className="connect__a">
            {SITE.email}
          </a>
          .
        </p>
      </div>
    </article>
  );
}
