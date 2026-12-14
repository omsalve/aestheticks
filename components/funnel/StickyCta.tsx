"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/* Phone-only bar that appears once the main form (or player) has scrolled away, and hides again
   whenever any [data-sticky-hide] target (the form itself, the final CTA) is on screen. */
export function StickyCta({ href, label, watch }: { href: string; label: string; watch: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const first = document.querySelector(watch);
    const hiders = Array.from(document.querySelectorAll("[data-sticky-hide]"));
    if (!first) return;
    const seen = new Map<Element, boolean>();
    let passed = false;
    const update = () => setShow(passed && ![...seen.values()].some(Boolean));
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === first) passed = !e.isIntersecting && e.boundingClientRect.top < 0;
        else seen.set(e.target, e.isIntersecting);
      }
      update();
    });
    io.observe(first);
    hiders.forEach((h) => io.observe(h));
    return () => io.disconnect();
  }, [watch]);

  return (
    <div className="f-sticky" data-show={show ? "" : undefined} aria-hidden={!show}>
      <Link href={href} className="btn btn--lime f-sticky__btn" tabIndex={show ? 0 : -1}>
        {label} <span className="arrow">→</span>
      </Link>
    </div>
  );
}
