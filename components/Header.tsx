"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Lockup } from "./Logo";
import { Clock } from "./Clock";
import { SITE } from "@/lib/site";
import { lockScroll } from "@/lib/lenis";

const SECTION_FOR: Record<string, string> = { "/services": "services", "/#approach": "approach", "/#intro": "intro" };

/* Header: badge lockup at A1, a floating nav pill at A2 and the CTA at the right edge.
   - a lime "blob" springs to whichever link is hovered/focused, and rests on the active one
   - link labels roll up on hover
   - active state follows the page (/work) or the section in view on the landing page
   - once scrolled, the wordmark tucks away and the bar floats; it inverts over green surfaces */
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [onGreen, setOnGreen] = useState(false);
  const [section, setSection] = useState<string | null>(null);
  const [hot, setHot] = useState<string | null>(null);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLUListElement>(null);
  const blobRef = useRef<HTMLSpanElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  // scrolled + theme probe
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled(window.scrollY > 24);
      const probeY = (headerRef.current?.querySelector(".site-header__bar")?.getBoundingClientRect().height ?? 72) / 2 + 12;
      let green = false;
      document.querySelectorAll<HTMLElement>('[data-theme="green"]').forEach((el) => {
        if (el.closest("header")) return;
        const r = el.getBoundingClientRect();
        if (r.top <= probeY && r.bottom >= probeY) green = true;
      });
      setOnGreen(green);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [pathname]);

  // scrollspy on the landing page: the section crossing the upper third of the viewport
  useEffect(() => {
    if (pathname !== "/") return;
    const ids = Object.values(SECTION_FOR);
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const visible = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target.id, e.isIntersecting);
        setSection(ids.find((id) => visible.get(id)) ?? null);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      setSection(null);
    };
  }, [pathname]);

  const activeHref = pathname.startsWith("/work")
    ? "/work"
    : pathname.startsWith("/services")
      ? "/services"
      : (Object.keys(SECTION_FOR).find((h) => SECTION_FOR[h] === section) ?? null);
  const target = hot ?? activeHref;

  // move the blob under the target link (the spring transition lives in CSS)
  const placeBlob = useCallback(() => {
    const nav = navRef.current;
    const blob = blobRef.current;
    if (!nav || !blob) return;
    const link = target ? nav.querySelector<HTMLElement>(`[data-href="${target}"]`) : null;
    if (!link) {
      blob.dataset.show = "0";
      return;
    }
    const n = blob.parentElement!.getBoundingClientRect(); // the slot the blob is positioned in
    const r = link.getBoundingClientRect();
    blob.dataset.show = "1";
    blob.style.setProperty("--x", `${r.left - n.left}px`);
    blob.style.setProperty("--w", `${r.width}px`);
  }, [target]);
  useLayoutEffect(() => {
    placeBlob();
  }, [placeBlob, scrolled]);
  useEffect(() => {
    window.addEventListener("resize", placeBlob);
    document.fonts?.ready.then(placeBlob);
    return () => window.removeEventListener("resize", placeBlob);
  }, [placeBlob]);

  // menu (a disclosure, not a dialog, so its toggle stays reachable): pause page scroll, make the
  // page behind inert, trap focus, Esc to close, close if the viewport grows past the mobile layout
  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    const behind = [document.getElementById("main"), document.querySelector<HTMLElement>(".site-footer")];
    behind.forEach((el) => el?.setAttribute("inert", ""));
    const mq = window.matchMedia("(min-width: 900px)");
    const onMq = () => mq.matches && setOpenPath(null);
    mq.addEventListener("change", onMq);
    const sheet = sheetRef.current;
    const focusables = () => Array.from(sheet?.querySelectorAll<HTMLElement>("a,button") ?? []);
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPath(null);
      if (e.key === "Tab") {
        const f = [toggleRef.current!, ...focusables()];
        const i = f.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) {
          e.preventDefault();
          f[f.length - 1].focus();
        } else if (!e.shiftKey && i === f.length - 1) {
          e.preventDefault();
          f[0].focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    const toggle = toggleRef.current;
    return () => {
      lockScroll(false);
      behind.forEach((el) => el?.removeAttribute("inert"));
      mq.removeEventListener("change", onMq);
      document.removeEventListener("keydown", onKey);
      if (!mq.matches) toggle?.focus();
    };
  }, [open]);

  const close = () => setOpenPath(null);

  return (
    <header
      ref={headerRef}
      className="site-header"
      data-scrolled={scrolled ? "" : undefined}
      data-on-green={onGreen || open ? "" : undefined}
      data-open={open ? "" : undefined}
    >
      <div className="site-header__bar wrap">
        <Link href="/" className="site-header__logo" aria-label="Aestheticks, home">
          <Lockup size={44} />
        </Link>

        <nav className="site-header__nav" aria-label="Main" onMouseLeave={() => setHot(null)}>
          <ul ref={navRef} className="navpill">
            {SITE.nav.map((n) => {
              const isActive = n.href === activeHref;
              return (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    data-href={n.href}
                    className="navpill__link"
                    data-hot={target === n.href ? "" : undefined}
                    aria-current={
                      n.href === "/work" || n.href === "/services"
                        ? pathname === n.href
                          ? "page"
                          : isActive
                            ? "true"
                            : undefined
                        : isActive
                          ? "location"
                          : undefined
                    }
                    onMouseEnter={() => setHot(n.href)}
                    onFocus={() => setHot(n.href)}
                    onBlur={() => setHot(null)}
                  >
                    <span className="roll" aria-hidden="true">
                      <span>{n.label}</span>
                      <span>{n.label}</span>
                    </span>
                    <span className="sr-only">{n.label}</span>
                    <span className="navpill__dot" data-on={isActive ? "1" : "0"} aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
            <li className="navpill__blob-slot" aria-hidden="true">
              <span ref={blobRef} className="navpill__blob" data-show="0" />
            </li>
          </ul>
        </nav>

        <Link href="/connect" className="btn btn--sm site-header__cta">
          <span className="roll" aria-hidden="true">
            <span>Let&apos;s talk</span>
            <span>Let&apos;s talk</span>
          </span>
          <span className="sr-only">Let&apos;s talk</span>
          <span className="cta-dot" aria-hidden="true" />
        </Link>

        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="menu-sheet"
          onClick={() => setOpenPath((cur) => (cur === pathname ? null : pathname))}
        >
          <span className="menu-toggle__label">{open ? "Close" : "Menu"}</span>
          <span className="menu-toggle__icon" aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
      </div>

      <nav
        id="menu-sheet"
        ref={sheetRef}
        className="menu-sheet"
        data-theme="green"
        data-open={open ? "" : undefined}
        data-lenis-prevent
        aria-label="Menu"
        hidden={!open}
      >
        <span className="menu-sheet__deco" aria-hidden="true" />
        <ul className="menu-sheet__links">
          {[{ label: "Home", href: "/" }, ...SITE.nav].map((n, i) => (
            <li key={n.href} style={{ "--i": i } as React.CSSProperties}>
              <Link href={n.href} onClick={close}>
                <span className="mono menu-sheet__n">{String(i + 1).padStart(2, "0")}</span>
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/connect" className="btn btn--lime menu-sheet__cta" onClick={close}>
          Start a project <span className="arrow">→</span>
        </Link>
        <div className="menu-sheet__meta mono">
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <span>
            Mumbai · <Clock />
          </span>
        </div>
      </nav>
    </header>
  );
}
