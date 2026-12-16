import Link from "next/link";
import { SITE } from "@/lib/site";
import { Wordmark } from "./Logo";
import { Clock } from "./Clock";

/* The one full-bleed flip: green footer revealed under the page like a curtain (DESIGN_SPEC §6). */
export function Footer() {
  return (
    <footer className="site-footer" data-theme="green">
      <div className="wrap">
        <div className="footer__hello">
          <p className="footer__script script" aria-hidden="true">
            Say hello,
          </p>
          <a className="footer__email" href={`mailto:${SITE.email}`}>
            <span className="sr-only">Say hello: </span>
            {SITE.email}
          </a>
          <p className="footer__tag lede">
            Built in Mumbai. Designed for everywhere.
            <br />
            <span className="footer__tag-muted">Strategy, branding and storytelling for businesses with ambition.</span>
          </p>
        </div>

        <div className="footer__cols grid12">
          <div className="footer__col footer__col--a">
            <p className="mono footer__h">Studio</p>
            <p className="body">
              Mumbai, India
              <br />
              Working with brands everywhere.
            </p>
          </div>
          <nav className="footer__col footer__col--b" aria-label="Footer">
            <p className="mono footer__h">Pages</p>
            <ul className="footer__links">
              <li>
                <Link href="/work">Work</Link>
              </li>
              {SITE.nav.slice(1).map((n) => (
                <li key={n.href}>
                  <Link href={n.href}>{n.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/connect">Connect</Link>
              </li>
            </ul>
          </nav>
          <div className="footer__col footer__col--c">
            <p className="mono footer__h">Elsewhere</p>
            <ul className="footer__links">
              {SITE.social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer">
                    {s.label} <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Wordmark className="footer__wordmark" />

        <div className="footer__bar mono">
          <span>
            © 2026 Aestheticks · <Link href="/privacy">Privacy</Link>
          </span>
          <span>
            Mumbai · <Clock />
          </span>
          <a href="#main" className="footer__top">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
