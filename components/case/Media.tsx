import Image from "next/image";
import type { Block } from "@/lib/case";
import type { Shot } from "@/lib/projects";
import { Carousel } from "./Carousel";

/* Pictures on a case page. Every picture keeps its own ratio; blocks size them so rows share one
   height. Each frame wipes open as it arrives (clip-path), its image settles from a slight zoom and
   then drifts with the scroll (parallax). `tilt` frames lean toward the pointer (components/case/Motion). */

const r = (s: Shot) => s.width / s.height;

export function Frame({
  shot,
  sizes,
  tilt = false,
  delay = 0,
  className = "",
  fill = false,
}: {
  shot: Shot;
  sizes: string;
  tilt?: boolean;
  delay?: number;
  className?: string;
  /** Stretch to the slot's height (bento's large picture) instead of keeping an aspect-ratio box. */
  fill?: boolean;
}) {
  const style = { "--r": r(shot), "--d": `${delay}ms` } as React.CSSProperties;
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
                <Frame shot={b.items[0]} sizes="(max-width: 767px) 100vw, min(1600px, 100vw - 80px)" />
              </div>
            );
          case "pair":
            return (
              <div key={i} className="blk blk--pair">
                {b.items.map((s, k) => (
                  <div key={k} className="blk__cell" style={{ "--g": r(s) } as React.CSSProperties}>
                    <Frame shot={s} sizes="(max-width: 767px) 100vw, 50vw" tilt={tilt} delay={k * 120} />
                  </div>
                ))}
              </div>
            );
          case "bento": {
            const [big, a, c] = b.items;
            const k = 1 / r(a) + 1 / r(c);
            return (
              <div key={i} className={`blk blk--bento${b.flip ? " blk--flip" : ""}`}>
                <div className="blk__big" style={{ "--g": r(big) * k } as React.CSSProperties}>
                  <Frame shot={big} sizes="(max-width: 767px) 100vw, 55vw" tilt={tilt} fill />
                </div>
                <div className="blk__col">
                  <Frame shot={a} sizes="(max-width: 767px) 100vw, 40vw" tilt={tilt} delay={120} />
                  <Frame shot={c} sizes="(max-width: 767px) 100vw, 40vw" tilt={tilt} delay={220} />
                </div>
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
