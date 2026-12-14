"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

declare global {
  interface Window {
    __revealReady?: boolean;
  }
}

/* Progressive enhancements, all optional: content is complete without them.
   - reveals ([data-reveal], [data-rise]) once at 15% visibility
   - in-view autoplay for [data-inview-video] (paused out of view; posters only on reduced motion / Save-Data)
   - cursor disc over [data-cursor="view"] on fine pointers */
function countUp(el: HTMLElement) {
  const final = el.dataset.final ?? el.textContent ?? "";
  el.dataset.final = final;
  const parts = final.split(/(\d[\d,]*(?:\.\d+)?)/);
  const nums = parts.map((p, i) =>
    i % 2 ? { v: parseFloat(p.replace(/,/g, "")), dec: (p.split(".")[1] ?? "").length, comma: p.includes(",") } : null,
  );
  const fmt = (n: number, d: { dec: number; comma: boolean }) =>
    d.comma
      ? n.toLocaleString("en-IN", { minimumFractionDigits: d.dec, maximumFractionDigits: d.dec })
      : n.toFixed(d.dec);
  const t0 = performance.now();
  const D = 1400;
  const step = (t: number) => {
    const k = Math.min(1, (t - t0) / D);
    const e = 1 - Math.pow(1 - k, 4);
    el.textContent = parts.map((p, i) => (nums[i] ? fmt(nums[i]!.v * e, nums[i]!) : p)).join("");
    if (k < 1) requestAnimationFrame(step);
    else {
      el.textContent = final;
      el.classList.add("is-counted"); // lands with a little bounce (CSS)
    }
  };
  requestAnimationFrame(step);
}

export function Enhancements() {
  const pathname = usePathname();
  const discRef = useRef<HTMLDivElement>(null);

  // reveals + videos: rerun per route
  useEffect(() => {
    window.__revealReady = true;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -5% 0px" },
    );
    // Only touch an element once React has hydrated it: a streamed page segment can hydrate after
    // this layout effect runs, and adding "is-in" before then is a className hydration mismatch.
    const hydrated = (el: Element) => Object.keys(el).some((k) => k.startsWith("__reactFiber$"));
    let pending = Array.from(document.querySelectorAll("[data-reveal], [data-rise]")).filter(
      (el) => !el.classList.contains("is-in"),
    );
    let tries = 0;
    let retry = 0;
    const observePass = () => {
      pending = pending.filter((el) => {
        if (hydrated(el) || tries >= 40) {
          io.observe(el);
          return false;
        }
        return true;
      });
      tries++;
      if (pending.length) retry = window.setTimeout(observePass, 50);
    };
    observePass();

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const vio = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const v = e.target as HTMLVideoElement;
          if (v.dataset.userPaused === "1") continue;
          if (e.isIntersecting && e.intersectionRatio >= 0.5) v.play().catch(() => {});
          else v.pause();
        }
      },
      { threshold: [0, 0.5] },
    );
    if (!reduce && !saveData) {
      document.querySelectorAll<HTMLVideoElement>("video[data-inview-video]").forEach((v) => vio.observe(v));
    }
    // count-up: every number inside [data-count] climbs to its final value (the SSR text) once in view
    const countIO = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          countIO.unobserve(e.target);
          countUp(e.target as HTMLElement);
        }
      },
      { threshold: 0.6 },
    );
    if (!reduce) document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => countIO.observe(el));

    return () => {
      window.clearTimeout(retry);
      io.disconnect();
      vio.disconnect();
      countIO.disconnect();
    };
  }, [pathname]);

  // cursor disc
  useEffect(() => {
    const disc = discRef.current;
    if (!disc) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = 0,
      y = 0,
      tx = 0,
      ty = 0,
      raf = 0,
      active = false;
    const loop = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      disc.style.transform = `translate3d(${x - 40}px, ${y - 40}px, 0)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.3 ? requestAnimationFrame(loop) : 0;
    };
    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      const hit = (e.target as Element | null)?.closest?.('[data-cursor="view"]');
      if (!!hit !== active) {
        active = !!hit;
        disc.dataset.on = active ? "1" : "0";
        if (active && !raf) {
          x = tx;
          y = ty;
        }
      }
      if (!raf) raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={discRef} className="cursor-disc" aria-hidden="true" data-on="0">
      <span>→</span>
    </div>
  );
}
