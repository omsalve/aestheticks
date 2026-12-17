"use client";

import { useEffect, useEffectEvent, useId, useRef, useState, type Ref } from "react";
import { getLenis } from "@/lib/lenis";

/* Minimal versions of the home page's service band (components/home/Marquee.tsx): straight, on the
   white ground, no tilt. The words drift slowly on their own and speed up with the scroll, turning
   round when you scroll back up (after React Bits' "Scroll Velocity").
   - line: one row of words between two hairlines, a small pink mark between them
   - outline: two rows passing each other, one solid and one in outline
   - strip: a thin lime ticker in small capitals
   - script: bold words taking turns with the pink script face
   - spot: large pale words that come into full colour as they pass a soft light in the middle
     (the light follows the pointer on devices that have one)
   - wave: one line riding a gentle curve (React Bits' "Curved Loop", drawn here as an SVG textPath) */
const WORDS = ["Branding", "Social", "Campaigns", "Shoots", "Content", "Events", "Influencers", "Strategy"];
const SET = [...WORDS, ...WORDS]; // even length, so alternating styles line up across repeats

export type BandVariant = "line" | "outline" | "strip" | "script" | "spot" | "wave";

/* Moves x forward every frame and hands it to `apply`, wrapped to one repeat (`period`). The drift
   speeds up with the scroll and follows its direction. Keeps its place across pauses. */
function useDrift(
  speed: number,
  dir: 1 | -1,
  paused: boolean,
  period: () => number,
  apply: (x: number) => void,
) {
  const pos = useRef(0);
  const getPeriod = useEffectEvent(period);
  const onFrame = useEffectEvent(apply);

  useEffect(() => {
    if (paused) return;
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
      const w = getPeriod();
      if (w) x = ((x % w) + w) % w;
      pos.current = x;
      onFrame(x);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [dir, speed, paused]);
}

function Words({ outline = false, script = false }: { outline?: boolean; script?: boolean }) {
  return (
    <>
      {SET.map((w, i) => {
        const cls = outline
          ? "mband__word mband__word--outline"
          : script && i % 2
            ? "mband__word mband__word--script"
            : "mband__word";
        return (
          <span key={i} className="mband__item">
            <span className={cls}>{w}</span>
            {!script && <span className="mband__mark" />}
          </span>
        );
      })}
    </>
  );
}

function Row({
  dir,
  speed,
  paused,
  outline = false,
  script = false,
  lit = false,
}: {
  dir: 1 | -1;
  speed: number;
  paused: boolean;
  outline?: boolean;
  script?: boolean;
  lit?: boolean;
}) {
  const track = useRef<HTMLDivElement>(null);
  const litTrack = useRef<HTMLDivElement>(null);
  const set = useRef<HTMLSpanElement>(null);

  useDrift(
    speed,
    dir,
    paused,
    () => set.current?.offsetWidth ?? 0,
    (x) => {
      const t = `translate3d(${-x}px, 0, 0)`;
      if (track.current) track.current.style.transform = t;
      if (litTrack.current) litTrack.current.style.transform = t;
    },
  );

  const words = <Words outline={outline} script={script} />;
  const sets = (first?: Ref<HTMLSpanElement>) => (
    <>
      <span ref={first} className="mband__set">
        {words}
      </span>
      <span className="mband__set">{words}</span>
      <span className="mband__set">{words}</span>
    </>
  );
  return (
    <div className="mband__row">
      <div ref={track} className="mband__track">
        {sets(set)}
      </div>
      {lit && (
        <div className="mband__lit">
          <div ref={litTrack} className="mband__track">
            {sets()}
          </div>
        </div>
      )}
    </div>
  );
}

/* The wave: the SVG is drawn at the band's real pixel size, so the type keeps its CSS size and the
   curve is rebuilt from the width. Height and amplitude follow the font size (see .mband--wave). */
function Wave({ speed, paused }: { speed: number; paused: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const id = useId();
  const measure = useRef<SVGTextElement>(null);
  const tp = useRef<SVGTextPathElement>(null);
  const unit = useRef(0); // length of one set of words along the curve (the loop length)
  const [geo, setGeo] = useState<{ w: number; h: number; d: string; copies: number } | null>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let cancelled = false;
    const build = () => {
      if (cancelled) return;
      const w = el.clientWidth;
      const fs = parseFloat(getComputedStyle(el).fontSize) || 40;
      const amp = fs * 0.7;
      const base = amp + fs * 0.95; // room for capitals at a crest
      const h = fs * 2.8; // = base + amp + 0.45em for descenders in a trough; matches the CSS height
      const len = Math.max(w * 0.8, 520); // one full wave
      let x = -len / 2;
      let d = `M ${x} ${base} Q ${x + len / 4} ${base - 2 * amp} ${x + len / 2} ${base}`;
      x += len / 2;
      while (x < w + len / 2) {
        x += len / 2;
        d += ` T ${x} ${base}`;
      }
      const u = measure.current?.getComputedTextLength() ?? 0;
      unit.current = u;
      // a rough path length is enough to know how many repeats cover it
      const approx = (x + len / 2) * 1.08;
      setGeo({ w, h, d, copies: u ? Math.ceil(approx / u) + 1 : 1 });
    };
    const ro = new ResizeObserver(build);
    ro.observe(el);
    document.fonts.ready.then(build);
    return () => {
      cancelled = true;
      ro.disconnect();
    };
  }, []);

  // glyphs on the curve sit a hair wider than straight text (about 1px over a set), so the exact
  // loop length is read from the first repeat on the path, or the seam would jump once a loop
  useEffect(() => {
    const first = tp.current?.firstElementChild;
    if (first instanceof SVGTextContentElement) unit.current = first.getComputedTextLength();
  }, [geo]);

  useDrift(
    speed,
    1,
    paused || !geo,
    () => unit.current,
    (x) => tp.current?.setAttribute("startOffset", String(-x)),
  );

  const words = SET.map((w, i) => (
    <tspan key={i}>
      {w}
      <tspan className="mband__dot">{"\u00a0•\u00a0"}</tspan>
    </tspan>
  ));

  return (
    <div ref={box} className="mband__wave">
      <svg viewBox={geo ? `0 0 ${geo.w} ${geo.h}` : undefined}>
        {/* hidden copy of one set, measured for a first estimate of the loop length */}
        <text ref={measure} visibility="hidden">
          {words}
        </text>
        {geo && (
          <>
            <path id={id} d={geo.d} fill="none" />
            <text>
              <textPath ref={tp} href={`#${id}`}>
                {Array.from({ length: geo.copies }, (_, k) => (
                  <tspan key={k}>{words}</tspan>
                ))}
              </textPath>
            </text>
          </>
        )}
      </svg>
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

  // spot: the light follows a mouse or pen, and glides back to the middle when it leaves
  useEffect(() => {
    const el = ref.current;
    if (!el || variant !== "spot") return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--spot", `${((e.clientX - r.left) / r.width) * 100}%`);
    };
    const leave = () => el.style.removeProperty("--spot");
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [variant]);

  const stop = paused || offscreen;
  return (
    <div ref={ref} className={`mband mband--${variant}`}>
      <div aria-hidden="true">
        {variant === "wave" ? (
          <Wave speed={0.6} paused={stop} />
        ) : (
          <>
            <Row
              dir={1}
              speed={variant === "strip" ? 0.5 : variant === "spot" ? 0.45 : 0.6}
              paused={stop}
              script={variant === "script"}
              lit={variant === "spot"}
            />
            {variant === "outline" && <Row dir={-1} speed={0.6} outline paused={stop} />}
          </>
        )}
      </div>
      <p className="sr-only">{WORDS.join(", ")}</p>
      <button type="button" className="mband__toggle" aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
        <span className="sr-only">Pause moving text</span>
        <span className="marquee__toggle-icon" aria-hidden="true" data-paused={paused ? "" : undefined} />
      </button>
    </div>
  );
}
