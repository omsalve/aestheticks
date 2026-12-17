"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Shot } from "@/lib/projects";

/* A long run of pictures you drag through (or scroll sideways, or step with the arrows). Pictures
   share one height and keep their ratio. Snap points keep each stop tidy; a thin bar shows how far
   along you are. Mouse drag has a little momentum; touch and trackpads scroll natively. */
export function Carousel({ items }: { items: Shot[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ start: true, end: false, p: 0 });

  const measure = useCallback(() => {
    const t = track.current;
    if (!t) return;
    const max = t.scrollWidth - t.clientWidth;
    setPos({ start: t.scrollLeft < 8, end: t.scrollLeft > max - 8, p: max > 0 ? t.scrollLeft / max : 0 });
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  // mouse drag with a short glide
  useEffect(() => {
    const t = track.current;
    if (!t) return;
    let down = false,
      moved = 0,
      x0 = 0,
      s0 = 0,
      v = 0,
      last = 0,
      lastT = 0,
      raf = 0;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      down = true;
      moved = 0;
      x0 = last = e.clientX;
      s0 = t.scrollLeft;
      lastT = performance.now();
      cancelAnimationFrame(raf);
      t.classList.add("is-dragging");
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const now = performance.now();
      v = (e.clientX - last) / Math.max(1, now - lastT);
      last = e.clientX;
      lastT = now;
      moved = Math.max(moved, Math.abs(e.clientX - x0));
      t.scrollLeft = s0 - (e.clientX - x0);
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      let vel = -v * 16;
      const glide = () => {
        vel *= 0.92;
        t.scrollLeft += vel;
        if (Math.abs(vel) > 0.5) raf = requestAnimationFrame(glide);
        else t.classList.remove("is-dragging");
      };
      raf = requestAnimationFrame(glide);
    };
    const onClick = (e: MouseEvent) => {
      if (moved > 6) e.preventDefault();
    };
    t.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    t.addEventListener("click", onClick, true);
    return () => {
      t.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      t.removeEventListener("click", onClick, true);
      cancelAnimationFrame(raf);
    };
  }, []);

  const step = (dir: 1 | -1) => {
    const t = track.current;
    if (!t) return;
    const kids = Array.from(t.children) as HTMLElement[];
    const left = t.getBoundingClientRect().left;
    // the first card whose start is past the current edge (or before it, going back)
    const offsets = kids.map((k) => k.getBoundingClientRect().left - left);
    const target = dir === 1 ? offsets.find((o) => o > 8) : [...offsets].reverse().find((o) => o < -8);
    t.scrollBy({ left: target ?? dir * t.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div className="carousel" data-reveal="soft">
      <div className="carousel__track" ref={track} onScroll={measure} tabIndex={0} aria-label="Pictures, scroll sideways">
        {items.map((s, k) => (
          <figure key={s.src} className="carousel__item" style={{ "--r": s.width / s.height } as React.CSSProperties}>
            {s.kind === "image" ? (
              <Image src={s.src} width={s.width} height={s.height} alt={s.alt} sizes="(max-width: 767px) 80vw, 50vw" draggable={false} />
            ) : (
              <video src={s.src} poster={s.poster} muted loop playsInline controls preload="none" aria-label={s.label} />
            )}
            <figcaption className="sr-only">
              {k + 1} of {items.length}
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="carousel__bar">
        <span className="carousel__progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${Math.max(0.06, pos.p)})` }} />
        </span>
        <span className="carousel__count">{items.length} pictures</span>
        <div className="carousel__nav">
          <button type="button" className="round-btn" onClick={() => step(-1)} disabled={pos.start} aria-label="Previous pictures">
            <span aria-hidden="true">←</span>
          </button>
          <button type="button" className="round-btn" onClick={() => step(1)} disabled={pos.end} aria-label="Next pictures">
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
