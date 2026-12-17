"use client";

import { useEffect, useRef } from "react";

/* One floating picture for a block of links: hovering any [data-preview-srcset] link shows that
   project's image beside the pointer. It follows with a little lag and leans into the direction
   of travel. Fine pointers only; on touch the links are plain links. */
export function HoverPreview({ children, className }: { children: React.ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const pic = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const el = root.current;
    const c = card.current;
    const im = pic.current;
    if (!el || !c || !im) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let x = 0,
      y = 0,
      tx = 0,
      ty = 0,
      raf = 0,
      shown = false;
    const loop = () => {
      const k = reduce ? 1 : 0.16;
      const dx = tx - x;
      x += dx * k;
      y += (ty - y) * k;
      const lean = Math.max(-12, Math.min(12, dx * 0.08));
      c.style.transform = `translate3d(${x + 28}px, ${y - c.offsetHeight / 2}px, 0) rotate(${lean}deg)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.4 ? requestAnimationFrame(loop) : 0;
    };
    const over = (e: PointerEvent) => {
      const a = (e.target as Element | null)?.closest<HTMLElement>("[data-preview-srcset]");
      if (!a || !el.contains(a)) return;
      if (im.dataset.for !== a.dataset.previewFor) {
        im.srcset = a.dataset.previewSrcset!;
        im.sizes = "260px";
        im.dataset.for = a.dataset.previewFor;
        c.style.setProperty("--r", a.dataset.previewRatio ?? "0.8");
      }
      if (!shown) {
        x = tx = e.clientX;
        y = ty = e.clientY;
      }
      shown = true;
      c.dataset.on = "1";
    };
    const out = (e: PointerEvent) => {
      const a = (e.target as Element | null)?.closest("[data-preview-srcset]");
      const to = (e.relatedTarget as Element | null)?.closest?.("[data-preview-srcset]");
      if (a && !to) {
        shown = false;
        c.dataset.on = "0";
      }
    };
    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!raf) raf = requestAnimationFrame(loop);
    };
    el.addEventListener("pointerover", over);
    el.addEventListener("pointerout", out);
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      el.removeEventListener("pointerover", over);
      el.removeEventListener("pointerout", out);
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={root} className={className}>
      {children}
      <div ref={card} className="hover-preview" data-on="0" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element -- srcset comes from next/image's getImageProps */}
        <img ref={pic} alt="" decoding="async" />
      </div>
    </div>
  );
}
