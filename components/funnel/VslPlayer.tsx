"use client";

import { useState } from "react";
import { track } from "./lead";

function embedFor(url: string): { kind: "iframe" | "video"; src: string } | null {
  if (!url) return null;
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/);
  if (yt) return { kind: "iframe", src: `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0&modestbranding=1&playsinline=1` };
  const vm = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vm) return { kind: "iframe", src: `https://player.vimeo.com/video/${vm[1]}?autoplay=1&title=0&byline=0&portrait=0` };
  return { kind: "video", src: url };
}

/* VSL player with a poster facade: nothing heavy loads until the visitor presses play.
   Accepts an .mp4, YouTube or Vimeo URL (NEXT_PUBLIC_VSL_URL). Pixel: ViewContent on play. */
export function VslPlayer({ url, poster, children }: { url: string; poster: React.ReactNode; children?: React.ReactNode }) {
  const [playing, setPlaying] = useState(false);
  const embed = embedFor(url);

  const play = () => {
    setPlaying(true);
    track("ViewContent", { content_name: "Training video" });
  };

  return (
    <div className="f-player" data-playing={playing ? "" : undefined}>
      {playing && embed ? (
        embed.kind === "iframe" ? (
          <iframe
            className="f-player__media"
            src={embed.src}
            title="Aestheticks free training"
            allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
            allowFullScreen
          />
        ) : (
          <video className="f-player__media" src={embed.src} controls autoPlay playsInline />
        )
      ) : (
        <>
          <div className="f-player__poster">{poster}</div>
          <div className="f-player__shade" aria-hidden="true" />
          {children}
          {embed ? (
            <button type="button" className="f-play" onClick={play}>
              <span className="f-play__disc" aria-hidden="true">
                <span className="f-play__tri" />
              </span>
              <span className="f-play__label">Play the training</span>
            </button>
          ) : (
            <p className="f-play f-play--soon">
              <span className="f-play__disc" aria-hidden="true">
                <span className="f-play__tri" />
              </span>
              <span className="f-play__label">Training video coming soon</span>
            </p>
          )}
        </>
      )}
    </div>
  );
}
