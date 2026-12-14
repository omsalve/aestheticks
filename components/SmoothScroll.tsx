"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { getLenis, setLenis } from "@/lib/lenis";

/* Lenis smooth scrolling. Lenis honours prefers-reduced-motion itself (1:1 scroll, instant jumps).
   Same-page hash links are taken over here so Lenis and Next's own hash scroll don't race. */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.1,
      wheelMultiplier: 1,
      stopInertiaOnNavigate: true,
      allowNestedScroll: true,
    });
    setLenis(lenis);

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank") return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return;
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;
      // preventDefault alone stops next/link's own jump (it bails on defaultPrevented after running the
      // link's onClick), so handlers like the menu's close() still run. No stopPropagation.
      e.preventDefault();
      // a link inside the open menu sheet: the sheet is closing, so resume Lenis before scrolling
      if (lenis.isStopped) lenis.start();
      history.pushState(null, "", url.hash);
      // the target offset comes from html { scroll-padding-top }, which Lenis already applies
      lenis.scrollTo(target, {
        duration: 1.3,
        onComplete: () => {
          // move focus for keyboard and screen-reader users without a second jump
          if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
          target.focus({ preventScroll: true });
        },
      });
    };
    document.addEventListener("click", onClick, true);
    // back/forward: drop any glide so the browser's scroll restoration wins
    const onPop = () => lenis.reset();
    window.addEventListener("popstate", onPop);

    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPop);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  // new route: recalc limits once the new page has laid out (Next owns scroll position and restoration;
  // stopInertiaOnNavigate drops any glide left over from the previous page)
  useEffect(() => {
    const l = getLenis();
    if (!l) return;
    l.resize();
    // safety net: a route change never leaves the page frozen by a modal that unmounted while open
    l.start();
  }, [pathname]);

  return null;
}
