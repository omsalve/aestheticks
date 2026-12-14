"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Lockup } from "@/components/Logo";
import { SITE } from "@/lib/site";
import { ROUTES } from "@/lib/funnel";

const CTA: Record<string, { label: string; href: string }> = {
  [ROUTES.optin]: { label: "Get the free training", href: "#optin" },
  [ROUTES.watch]: { label: "Apply now", href: ROUTES.apply },
};

/* Logo only, deliberately not a link: one exit fewer for paid traffic. The CTA follows the step. */
export function FunnelHeader() {
  const pathname = usePathname();
  const cta = CTA[pathname];
  return (
    <header className="f-header">
      <div className="wrap f-header__bar">
        <span className="f-header__logo">
          <Lockup size={40} />
        </span>
        {cta ? (
          <Link href={cta.href} className="btn btn--sm f-header__cta">
            {cta.label} <span className="arrow">→</span>
          </Link>
        ) : null}
      </div>
    </header>
  );
}

export function FunnelFooter() {
  return (
    <footer className="f-footer">
      <div className="wrap f-footer__inner">
        <p className="mono">© 2026 Aestheticks · Branding & marketing, Mumbai</p>
        <p className="mono">
          <a className="underline-draw" href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>
        </p>
        <p className="f-footer__legal">
          This site is not part of Facebook or Instagram and is not endorsed by Meta Platforms, Inc. We use the
          details you share only to send the training and arrange your call. Results shown are from specific client
          projects; every business is different.
        </p>
      </div>
    </footer>
  );
}
