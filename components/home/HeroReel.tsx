"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/projects";
import { lockScroll } from "@/lib/lenis";

/* The WOW plate: the Coco Marina still at its true 3:2, with the 9:16 teaser playing in an inset
   reel card (never cropped). "Play with sound" opens the teaser in a native <dialog>.
   Once the plate leaves the viewport, a small PiP keeps the reel going over sections tagged
   data-pip="ok" only (DESIGN_SPEC §L1). */
export function HeroReel({ project }: { project: Project }) {
  const cover = project.cover;
  const video = project.video!;
  const plateRef = useRef<HTMLDivElement>(null);
  const reelRef = useRef<HTMLVideoElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const fullRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(true);
  const [pip, setPip] = useState(false);
  const [pipClosed, setPipClosed] = useState(false);
  const pipVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = pipVideoRef.current;
    if (!v) return;
    if (pip) v.play().catch(() => {});
    else v.pause();
  }, [pip]);

  // unmounting with the lightbox open (Back button, route change) must close it and release the scroll lock
  useEffect(() => {
    const d = dialogRef.current;
    const f = fullRef.current;
    return () => {
      f?.pause();
      if (d?.open) {
        d.close();
        lockScroll(false);
      }
    };
  }, []);

  // autoplay muted unless reduced motion / Save-Data
  useEffect(() => {
    const v = reelRef.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saveData) return; // poster + play button only
    v.play().catch(() => {});
  }, []);

  // PiP visibility: plate out of view AND an allowed section under the viewport's lower third
  useEffect(() => {
    if (sessionStorage.getItem("pip-closed") === "1") return;
    if (!window.matchMedia("(min-width: 900px) and (prefers-reduced-motion: no-preference)").matches) return;
    let plateGone = false;
    const okVisible = new Set<Element>();
    const update = () => setPip(plateGone && okVisible.size > 0);
    const plateIO = new IntersectionObserver(([e]) => {
      plateGone = !e.isIntersecting && e.boundingClientRect.top < 0;
      update();
    });
    if (plateRef.current) plateIO.observe(plateRef.current);
    const okIO = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) okVisible.add(e.target);
          else okVisible.delete(e.target);
        }
        update();
      },
      { rootMargin: "-60% 0px 0px 0px" },
    );
    document.querySelectorAll('[data-pip="ok"]').forEach((el) => okIO.observe(el));
    return () => {
      plateIO.disconnect();
      okIO.disconnect();
    };
  }, []);

  const togglePause = () => {
    const v = reelRef.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  const openFull = () => {
    const d = dialogRef.current;
    if (!d) return;
    d.showModal();
    lockScroll(true);
    const f = fullRef.current;
    if (f) {
      f.currentTime = 0;
      f.muted = false;
      f.play().catch(() => {});
    }
  };
  const closeFull = () => {
    fullRef.current?.pause();
    dialogRef.current?.close();
  };

  if (cover.kind !== "image") return null;

  return (
    <>
      <div ref={plateRef} className="reel-plate tint-green" style={{ aspectRatio: `${cover.width} / ${cover.height}` }}>
        <Image
          className="reel-plate__still"
          src={cover.src}
          width={cover.width}
          height={cover.height}
          alt={cover.alt}
          sizes="(max-width: 767px) 100vw, min(1600px, 100vw - 80px)"
          preload
          fetchPriority="high"
        />
        <div className="reel-plate__caps mono" aria-hidden="true">
          <span>Showreel · Coco Marina</span>
          <span>Kihim beach, Alibag</span>
        </div>
        <figure className="reel-card" style={{ aspectRatio: `${video.width} / ${video.height}` }}>
          <video
            ref={reelRef}
            className="reel-card__video"
            src={video.src}
            poster={video.poster}
            width={video.width}
            height={video.height}
            muted
            loop
            playsInline
            preload="metadata"
            onPlay={() => setPaused(false)}
            onPause={() => setPaused(true)}
            aria-label="Coco Marina teaser film, muted"
          />
          <figcaption className="sr-only">Coco Marina teaser, “We took the walls down.”</figcaption>
        </figure>
        <div className="reel-plate__controls">
          <button type="button" className="glass-pill" onClick={openFull}>
            <span aria-hidden="true">▶</span> Play with sound
          </button>
          <button
            type="button"
            className="glass-round"
            onClick={togglePause}
            aria-label={paused ? "Play teaser" : "Pause teaser"}
          >
            <span aria-hidden="true">{paused ? "▶" : "❚❚"}</span>
          </button>
        </div>
      </div>

      {!pipClosed && (
        <div className="pip" data-show={pip ? "" : undefined} aria-hidden={!pip}>
          <button type="button" className="pip__open" onClick={openFull} tabIndex={pip ? 0 : -1} aria-label="Play the Coco Marina teaser with sound">
            <video
              src={video.src}
              poster={video.poster}
              muted
              loop
              playsInline
              preload="none"
              ref={pipVideoRef}
            />
          </button>
          <button
            type="button"
            className="pip__close"
            tabIndex={pip ? 0 : -1}
            aria-label="Close the mini player"
            onClick={() => {
              sessionStorage.setItem("pip-closed", "1");
              setPipClosed(true);
            }}
          >
            ✕
          </button>
        </div>
      )}

      <dialog ref={dialogRef} className="lightbox" aria-label="Coco Marina teaser" onClose={() => {
          fullRef.current?.pause();
          lockScroll(false);
        }} onClick={(e) => e.target === dialogRef.current && closeFull()}>
        <div className="lightbox__inner">
          <video ref={fullRef} className="lightbox__video" src={video.src} poster={video.poster} controls playsInline preload="none" />
          <button type="button" className="lightbox__close btn btn--lime btn--sm" onClick={closeFull}>
            Close
          </button>
        </div>
      </dialog>
    </>
  );
}
