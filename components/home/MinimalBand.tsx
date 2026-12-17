"use client";

import { useEffect, useRef, useState } from "react";
import { getLenis } from "@/lib/lenis";

/* Minimal versions of the home page's service band (components/home/Marquee.tsx): straight, on the
   white ground, no fills or tilt. The words drift slowly on their own and speed up with the scroll,
   turning round when you scroll back up (after React Bits' "Scroll Velocity").
   - line: one row of words between two hairlines, a small pink mark between them
   - outline: two rows passing each other, one solid and one in outline
   - strip: a thin lime ticker in small capitals */
const WORDS = ["Branding", "Social", "Campaigns", "Shoots", "Content", "Events", "Influencers", "Strategy"];

export type BandVariant = "line" | "outline" | "strip";

function Row({ dir, speed, outline = false, paused }: { dir: 1 | -1; speed: number; outline?: boolean; paused: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const set = useRef<HTMLSpanElement>(null);
  const pos = useRef(0); // kept across pauses so the row doesn't jump back

  useEffect(() => {
    const t = track.current;
    const s = set.current;
    if (!t || !s) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = pos.current;
    let last = performance.now();
    let raf = 0;
    let sign: 1 | -1 = 1;
    let lastY = window.scrollY;
    const loop = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      const lv = getLenis()?.velocity;
      const v = lv ?? window.scrollY - lastY;
      lastY = window.scrollY;
      if (Math.abs(v) > 0.5) sign = v > 0 ? 1 : -1;
      const boost = Math.min(9, Math.abs(v) * 0.35);
      x += dir * sign * (speed + speed * boost) * (dt / 16);
      const w = s.offsetWidth;
      if (w) x = ((x % w) + w) % w;
      pos.current = x;
      t.style.transform = `translate3d(${-x}px, 0, 0)`;
      if (!paused) raf = requestAnimationFrame(loop);
    };
    if (!paused) raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [dir, speed, paused]);

  const words = (
    <>
      {[...WORDS, ...WORDS].map((w, i) => (
        <span key={i} className="mband__item">
          <span className={outline ? "mband__word mband__word--outline" : "mband__word"}>{w}</span>
          <span className="mband__mark" />
        </span>
      ))}
    </>
  );
  return (
    <div className="mband__row">
      <div ref={track} className="mband__track">
        <span ref={set} className="mband__set">
          {words}
        </span>
        <span className="mband__set">{words}</span>
        <span className="mband__set">{words}</span>
      </div>
    </div>
  );
}

export function MinimalBand({ variant = "line" }: { variant?: BandVariant }) {
  const ref = useRef<HTMLDivElement>(null);
  const [offscreen, setOffscreen] = useState(true);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOffscreen(!e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const stop = paused || offscreen;
  return (
    <div ref={ref} className={`mband mband--${variant}`}>
      <div aria-hidden="true">
        <Row dir={1} speed={variant === "strip" ? 0.5 : 0.6} paused={stop} />
        {variant === "outline" && <Row dir={-1} speed={0.6} outline paused={stop} />}
      </div>
      <p className="sr-only">{WORDS.join(", ")}</p>
      <button type="button" className="mband__toggle" aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
        <span className="sr-only">Pause moving text</span>
        <span className="marquee__toggle-icon" aria-hidden="true" data-paused={paused ? "" : undefined} />
      </button>
    </div>
  );
}
