"use client";

import { useEffect } from "react";

/* Case-page pointer motion (after React Bits' "Tilted Card"): frames marked [data-tilt] lean toward
   the pointer in 3D, with a soft glare that follows it, and settle back on leave. One delegated
   listener for the whole page; fine pointers only, never with reduced motion. */
export function CaseMotion() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const MAX = 7; // degrees
    let active: HTMLElement | null = null;
    let raf = 0;
    let px = 0,
      py = 0;

    const paint = () => {
      raf = 0;
      if (!active) return;
      const b = active.getBoundingClientRect();
      const x = (px - b.left) / b.width; // 0..1
      const y = (py - b.top) / b.height;
      active.style.setProperty("--ry", `${(x - 0.5) * 2 * MAX}deg`);
      active.style.setProperty("--rx", `${(0.5 - y) * 2 * MAX}deg`);
      active.style.setProperty("--gx", `${x * 100}%`);
      active.style.setProperty("--gy", `${y * 100}%`);
    };
    const release = (el: HTMLElement) => {
      el.dataset.tilting = "0";
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    };
    const onMove = (e: PointerEvent) => {
      const hit = (e.target as Element | null)?.closest?.<HTMLElement>("[data-tilt]") ?? null;
      if (hit !== active) {
        if (active) release(active);
        active = hit;
        if (active) active.dataset.tilting = "1";
      }
      if (!active) return;
      px = e.clientX;
      py = e.clientY;
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const onLeave = () => {
      if (active) release(active);
      active = null;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}
