import Image from "next/image";
import type { Block } from "@/lib/case";
import type { Shot } from "@/lib/projects";
import { Carousel } from "./Carousel";

/* Pictures on a case page, on one strict grid (after Pentagram and Clay): a picture is full width,
   half, or a third, every row shares one gutter, and pictures in a row share one frame shape (filled,
   lightly cropped) so their edges line up. Each frame wipes open as it arrives (clip-path), its image settles from a slight zoom and
   then drifts with the scroll (parallax). `tilt` frames lean toward the pointer (components/case/Motion). */

const r = (s: Shot) => s.width / s.height;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
/** One shared frame shape for a row: the average of its pictures, kept within sensible bounds. */
const rowRatio = (items: Shot[], lo: number, hi: number) =>
  clamp(items.reduce((a, s) => a + r(s), 0) / items.length, lo, hi);

export function Frame({
  shot,
  sizes,
  tilt = false,
  delay = 0,
  className = "",
  fill = false,
  ratio,
}: {
  shot: Shot;
  sizes: string;
  tilt?: boolean;
  delay?: number;
  className?: string;
  /** Stretch to the slot's height (bento's large picture) instead of keeping an aspect-ratio box. */
  fill?: boolean;
  /** The frame's shape when it differs from the picture's own (the picture fills it). */
  ratio?: number;
}) {
  const style = { "--r": ratio ?? r(shot), "--d": `${delay}ms` } as React.CSSProperties;
  return (
    <figure className={`m${fill ? " m--fill" : ""} ${className}`} style={style} data-reveal="media" data-tilt={tilt ? "" : undefined}>
      <div className="m__inner">
        {shot.kind === "video" ? (
          <video
            className="m__media"
            src={shot.src}
            poster={shot.poster}
            width={shot.width}
            height={shot.height}
            controls
            muted
            loop
            playsInline
            preload="none"
            data-inview-video
            aria-label={shot.label}
          />
        ) : (
          <Image className="m__media" src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} sizes={sizes} />
        )}
        {tilt && <span className="m__glare" aria-hidden="true" />}
      </div>
    </figure>
  );
}

export function Blocks({ blocks, tilt }: { blocks: Block[]; tilt: boolean }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.kind) {
          case "wide":
            return (
              <div key={i} className="blk blk--wide">
                <Frame
                  shot={b.items[0]}
                  ratio={clamp(r(b.items[0]), 1.3, 2.4)}
                  sizes="(max-width: 767px) 100vw, min(1600px, 100vw - 80px)"
                />
              </div>
            );
          case "pair": {
            const ratio = rowRatio(b.items, 0.75, 1.6);
            return (
              <div key={i} className="blk blk--pair">
                {b.items.map((s, k) => (
                  <Frame key={k} shot={s} ratio={ratio} sizes="(max-width: 767px) 100vw, 50vw" tilt={tilt} delay={k * 120} />
                ))}
              </div>
            );
          }
          case "bento": {
            // three in a row, in reading order
            const ratio = rowRatio(b.items, 0.7, 1.5);
            return (
              <div key={i} className="blk blk--trio">
                {b.items.map((s, k) => (
                  <Frame key={k} shot={s} ratio={ratio} sizes="(max-width: 767px) 100vw, 33vw" tilt={tilt} delay={k * 110} />
                ))}
              </div>
            );
          }
          case "stack":
            return (
              <ol key={i} className="blk blk--stack" style={{ "--n": b.items.length } as React.CSSProperties}>
                {b.items.map((s, k) => (
                  <li key={k} className="stack__card" style={{ "--i": k, "--r": r(s) } as React.CSSProperties}>
                    <Frame shot={s} sizes="(max-width: 767px) 100vw, 80vw" />
                    <span className="stack__count" aria-hidden="true">
                      {String(k + 1).padStart(2, "0")} / {String(b.items.length).padStart(2, "0")}
                    </span>
                  </li>
                ))}
              </ol>
            );
          case "carousel":
            return <Carousel key={i} items={b.items} />;
        }
      })}
    </>
  );
}
