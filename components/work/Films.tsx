"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Rail, Video } from "@/lib/projects";
import { lockScroll } from "@/lib/lenis";

/* Films on a case page.
   - <ReelRail>: a sideways row of vertical films; hovering a card previews it, clicking opens it.
   - <FilmDock>: the case page's film viewer (a native <dialog>, stories-style, with sound) plus a
     small player docked bottom-right that previews the page's films once the hero has scrolled away.
   Rails, the dock and any other caller talk through one window event, so the server page doesn't
   need a client provider around it. */

const OPEN = "films:open";
export const openFilm = (src: string) => window.dispatchEvent(new CustomEvent<string>(OPEN, { detail: src }));

const quiet = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
  !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;

const clock = (s?: number) => (s ? `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}` : "");

/* ── Rail ─────────────────────────────────────────────────────────────────────────────────────── */

export function ReelRail({ rails }: { rails: Rail[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState(0);
  const [edge, setEdge] = useState({ start: true, end: false });
  const rail = rails[tab];

  const measure = useCallback(() => {
    const t = track.current;
    if (!t) return;
    setEdge({ start: t.scrollLeft < 8, end: t.scrollLeft + t.clientWidth > t.scrollWidth - 8 });
  }, []);
  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure, tab]);

  const page = (dir: 1 | -1) => {
    const t = track.current;
    if (!t) return;
    t.scrollBy({ left: dir * t.clientWidth * 0.8, behavior: "smooth" });
  };
  const runtime = (r: Rail) => clock(r.items.reduce((n, v) => n + (v.duration ?? 0), 0));

  return (
    <section className="rail grid12" aria-label="Films" data-reveal>
      <div className="rail__cap">
        {rails.length > 1 ? (
          <div className="rail__tabs" role="tablist" aria-label="Films">
            {rails.map((r, k) => (
              <button
                key={r.title}
                type="button"
                role="tab"
                id={`rail-tab-${k}`}
                aria-selected={k === tab}
                aria-controls="rail-panel"
                className={`rail__tab h3${k === tab ? " is-on" : ""}`}
                onClick={() => setTab(k)}
              >
                {r.title}
                <span className="rail__tab-n">{r.items.length}</span>
              </button>
            ))}
          </div>
        ) : (
          <h2 className="h3 rail__title">{rail.title}</h2>
        )}
        {rail.body && <p className="body muted rail__body">{rail.body}</p>}
        <p className="rail__count body">
          {rail.items.length} films · {runtime(rail)}
        </p>
        <div className="rail__nav">
          <button type="button" className="round-btn" onClick={() => page(-1)} disabled={edge.start} aria-label="Previous films">
            <Chevron dir={-1} />
          </button>
          <button type="button" className="round-btn" onClick={() => page(1)} disabled={edge.end} aria-label="More films">
            <Chevron dir={1} />
          </button>
        </div>
      </div>
      <div
        key={tab}
        className="rail__track"
        ref={track}
        onScroll={measure}
        id="rail-panel"
        role={rails.length > 1 ? "tabpanel" : undefined}
        aria-labelledby={rails.length > 1 ? `rail-tab-${tab}` : undefined}
      >
        {rail.items.map((v, k) => (
          <ReelCard key={v.src} video={v} index={k} />
        ))}
      </div>
    </section>
  );
}

function ReelCard({ video, index }: { video: Video; index: number }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [live, setLive] = useState(false);

  const start = () => {
    if (quiet() || !window.matchMedia("(hover: hover)").matches) return;
    setLive(true);
    const v = ref.current;
    if (v) {
      v.currentTime = 0;
      v.play().catch(() => {});
    }
  };
  const stop = () => {
    setLive(false);
    ref.current?.pause();
  };

  return (
    <button
      type="button"
      className={`reel${live ? " is-live" : ""}`}
      style={{ "--d": `${index * 70}ms` } as React.CSSProperties}
      onPointerEnter={start}
      onPointerLeave={stop}
      onFocus={start}
      onBlur={stop}
      onClick={() => openFilm(video.src)}
      aria-label={`Play ${video.title ?? video.label}${video.duration ? `, ${clock(video.duration)}` : ""}`}
    >
      <Image className="reel__poster" src={video.poster} width={video.width} height={video.height} alt="" sizes="240px" />
      <video ref={ref} className="reel__preview" src={video.src} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
      <span className="reel__shade" aria-hidden="true" />
      <span className="reel__play" aria-hidden="true">
        <PlayGlyph />
      </span>
      <span className="reel__meta" aria-hidden="true">
        <span className="reel__title">{video.title ?? video.label}</span>
        {video.duration ? <span className="reel__time">{clock(video.duration)}</span> : null}
      </span>
    </button>
  );
}

/* ── Dock + viewer ────────────────────────────────────────────────────────────────────────────── */

export function FilmDock({ films, client }: { films: Video[]; client: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(-1); // the film in the viewer; -1 = closed
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);

  // the docked preview
  const mini = useRef<HTMLVideoElement>(null);
  const [preview, setPreview] = useState(0);
  const pickNext = useRef<() => number>(() => 0);
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const open = useCallback(
    (k: number) => {
      const d = dialog.current;
      if (!d || !films[k]) return;
      if (!d.open) {
        d.showModal();
        lockScroll(true);
      }
      setAt(k);
    },
    [films],
  );
  const close = useCallback(() => dialog.current?.close(), []);
  const step = useCallback((dir: 1 | -1) => setAt((k) => (k < 0 ? k : (k + dir + films.length) % films.length)), [films.length]);

  // any rail card (or other caller) opens a film by its src
  useEffect(() => {
    const on = (e: Event) => {
      const k = films.findIndex((f) => f.src === (e as CustomEvent<string>).detail);
      if (k >= 0) open(k);
    };
    window.addEventListener(OPEN, on);
    return () => window.removeEventListener(OPEN, on);
  }, [films, open]);

  // load + play whenever the film changes; keep its thumbnail in view
  useEffect(() => {
    const v = player.current;
    if (!v || at < 0) return;
    v.load();
    v.play().catch(() => setPaused(true));
    const thumb = strip.current?.children[at] as HTMLElement | undefined;
    thumb?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [at]);

  // leaving the page with the viewer open releases the scroll lock
  useEffect(() => {
    const d = dialog.current;
    return () => {
      if (d?.open) {
        d.close();
        lockScroll(false);
      }
    };
  }, []);

  // dock visibility: after the hero, before "Next up", and never over a film already on screen
  useEffect(() => {
    if (sessionStorage.getItem("film-dock-closed") === "1") return; // closed earlier this visit: never shows
    const hero = document.querySelector(".cs-hero");
    const end = document.querySelector(".cs-next");
    let past = false;
    let atEnd = false;
    const onScreen = new Set<Element>();
    let showing = false;
    // on each appearance, preview the next film further down the page (a teaser of what's coming),
    // never one that is on screen or just scrolled past
    // every appearance previews a different film: one not previewed yet this visit (remembered per
    // page), picked at random, never one that is on or near the screen; the list resets once all are seen
    const key = `film-dock:${location.pathname}`;
    let seen: string[] = JSON.parse(sessionStorage.getItem(key) ?? "[]");
    const near = (src: string) => {
      const el = document.querySelector(`.cs video.m__media[src="${src}"], .cs .carousel video[src="${src}"], .reel video[src="${src}"]`);
      if (!el) return false;
      const r = el.getBoundingClientRect();
      return r.bottom > -300 && r.top < window.innerHeight + 300;
    };
    const pick = () => {
      const all = films.map((_, k) => k);
      let pool = all.filter((k) => !seen.includes(films[k].src) && !near(films[k].src));
      if (!pool.length) {
        // start over, but never straight back to the film just shown
        seen = seen.slice(-1);
        pool = all.filter((k) => !seen.includes(films[k].src) && !near(films[k].src));
      }
      if (!pool.length) pool = all;
      const k = pool[Math.floor(Math.random() * pool.length)];
      seen.push(films[k].src);
      sessionStorage.setItem(key, JSON.stringify(seen));
      return k;
    };
    pickNext.current = pick;
    const update = () => {
      const next = past && !atEnd && onScreen.size === 0;
      if (next && !showing) setPreview(pick());
      showing = next;
      setShow(next);
    };
    const heroIO = new IntersectionObserver(([e]) => {
      past = !e.isIntersecting && e.boundingClientRect.top < 0;
      update();
    });
    const endIO = new IntersectionObserver(([e]) => {
      atEnd = e.isIntersecting;
      update();
    });
    const filmIO = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && e.intersectionRatio >= 0.2) onScreen.add(e.target);
          else onScreen.delete(e.target);
        }
        update();
      },
      { threshold: [0, 0.2] },
    );
    if (hero) heroIO.observe(hero);
    if (end) endIO.observe(end);
    document.querySelectorAll(".cs video[data-inview-video], .cs .carousel video, .rail").forEach((el) => filmIO.observe(el));
    return () => {
      heroIO.disconnect();
      endIO.disconnect();
      filmIO.disconnect();
    };
  }, [films]);

  // the docked preview plays muted while shown, then moves on to the next film
  useEffect(() => {
    const v = mini.current;
    if (!v) return;
    if (show && at < 0 && !quiet()) v.play().catch(() => {});
    else v.pause();
  }, [show, at, preview]);

  if (!films.length) return null;
  const film = at >= 0 ? films[at] : null;
  const next = films[preview];

  return (
    <>
      {!dismissed && (
        <div className="dock" data-show={show && at < 0 ? "" : undefined} aria-hidden={!show}>
          <button
            type="button"
            className="dock__open"
            onClick={() => open(preview)}
            tabIndex={show ? 0 : -1}
            aria-label={`Watch ${client}'s films with sound, starting with ${next.title ?? next.label}`}
          >
            <video
              key={next.src}
              ref={mini}
              src={next.src}
              muted
              playsInline
              preload="metadata"
              onEnded={() => setPreview(pickNext.current())}
            />
            <span className="dock__shade" aria-hidden="true" />
            <span className="dock__label" aria-hidden="true">
              <span className="dock__sound">
                <SoundGlyph on />
              </span>
              <span>
                <span className="dock__title">{next.title ?? "Watch"}</span>
                <span className="dock__count">
                  {preview + 1} of {films.length} films
                </span>
              </span>
            </span>
          </button>
          <button
            type="button"
            className="dock__close"
            tabIndex={show ? 0 : -1}
            aria-label="Close the mini player"
            onClick={() => {
              sessionStorage.setItem("film-dock-closed", "1");
              setDismissed(true);
            }}
          >
            <span aria-hidden="true">✕</span>
          </button>
        </div>
      )}

      <dialog
        ref={dialog}
        className="viewer"
        aria-label={`${client}: films`}
        onClose={() => {
          player.current?.pause();
          setAt(-1);
          lockScroll(false);
        }}
        onClick={(e) => e.target === dialog.current && close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          else if (e.key === "ArrowLeft") step(-1);
          else if (e.key === "m") setMuted((m) => !m);
        }}
      >
        {film && (
          <div className="viewer__stage">
            <div className="viewer__info">
              <p className="viewer__count">
                {at + 1} / {films.length}
              </p>
              <h2 className="h3 viewer__title">{film.title ?? client}</h2>
              <p className="body viewer__label">{film.label}</p>
            </div>

            <div className="viewer__frame">
              <div className="viewer__bar" aria-hidden="true">
                <span style={{ transform: `scaleX(${progress})` }} />
              </div>
              <video
                ref={player}
                className="viewer__video"
                src={film.src}
                poster={film.poster}
                playsInline
                muted={muted}
                preload="auto"
                onLoadStart={() => setProgress(0)}
                onTimeUpdate={(e) => {
                  const v = e.currentTarget;
                  if (v.duration) setProgress(v.currentTime / v.duration);
                }}
                onPlay={() => setPaused(false)}
                onPause={() => setPaused(true)}
                onEnded={() => step(1)}
                onClick={(e) => {
                  const v = e.currentTarget;
                  if (v.paused) v.play().catch(() => {});
                  else v.pause();
                }}
              />
              <span className={`viewer__paused${paused ? " is-on" : ""}`} aria-hidden="true">
                <PlayGlyph />
              </span>
              <div className="viewer__controls">
                <button
                  type="button"
                  className="round-btn round-btn--glass"
                  onClick={() => {
                    const v = player.current;
                    if (!v) return;
                    if (v.paused) v.play().catch(() => {});
                    else v.pause();
                  }}
                  aria-label={paused ? "Play" : "Pause"}
                >
                  {paused ? <PlayGlyph /> : <PauseGlyph />}
                </button>
                <button
                  type="button"
                  className="round-btn round-btn--glass"
                  onClick={() => setMuted((m) => !m)}
                  aria-label={muted ? "Turn sound on" : "Mute"}
                >
                  <SoundGlyph on={!muted} />
                </button>
              </div>
              <button type="button" className="viewer__zone viewer__zone--prev" onClick={() => step(-1)} aria-label="Previous film" />
              <button type="button" className="viewer__zone viewer__zone--next" onClick={() => step(1)} aria-label="Next film" />
            </div>

            <div className="viewer__side">
              <button type="button" className="round-btn round-btn--light" onClick={() => step(-1)} aria-label="Previous film">
                <Chevron dir={-1} />
              </button>
              <button type="button" className="round-btn round-btn--light" onClick={() => step(1)} aria-label="Next film">
                <Chevron dir={1} />
              </button>
            </div>

            <div className="viewer__strip" ref={strip}>
              {films.map((f, k) => (
                <button
                  key={f.src}
                  type="button"
                  className={`viewer__thumb${k === at ? " is-on" : ""}`}
                  onClick={() => setAt(k)}
                  aria-label={`Play ${f.title ?? f.label}`}
                  aria-current={k === at ? "true" : undefined}
                >
                  <Image src={f.poster} width={f.width} height={f.height} alt="" sizes="64px" />
                </button>
              ))}
            </div>

            <button type="button" className="viewer__close round-btn round-btn--light" onClick={close} aria-label="Close films">
              <span aria-hidden="true">✕</span>
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}

/* ── Glyphs ── */

function PlayGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />
    </svg>
  );
}
function PauseGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />
    </svg>
  );
}
function SoundGlyph({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke="none" />
      {on ? <path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.2 6.5a7.8 7.8 0 0 1 0 11" /> : <path d="M16 9.5l5 5M21 9.5l-5 5" />}
    </svg>
  );
}
function Chevron({ dir }: { dir: 1 | -1 }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={dir === 1 ? "M9.5 5.5L16 12l-6.5 6.5" : "M14.5 5.5L8 12l6.5 6.5"} />
    </svg>
  );
}
