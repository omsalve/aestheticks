"use client";

import { useEffect, useRef, useState } from "react";

/* Two crossing bands (lime and pink) scrolling in opposite directions between the hero and the intro.
   Decorative: the same services are listed in the hero meta row and the services section. */
const WORDS = ["Branding", "Social", "Campaigns", "Shoots", "Content", "Events", "Influencers", "Strategy"];

function Track() {
  return (
    <span className="marquee__track">
      {[0, 1].map((k) => (
        <span key={k} className="marquee__set">
          {[...WORDS, ...WORDS].map((w, i) => (
            <span key={i} className="marquee__item">
              {w}
              <span className="marquee__mark" />
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}

export function Marquee() {
  const ref = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false); // user choice (WCAG 2.2.2)
  const [offscreen, setOffscreen] = useState(false); // no point animating what nobody sees

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOffscreen(!e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="marquee" data-paused={paused || offscreen ? "" : undefined}>
      <div className="marquee__bands" aria-hidden="true">
        <div className="marquee__band marquee__band--pink">
          <Track />
        </div>
        <div className="marquee__band marquee__band--lime">
          <Track />
        </div>
      </div>
      <button
        type="button"
        className="marquee__toggle"
        aria-pressed={paused}
        onClick={() => setPaused((p) => !p)}
      >
        <span className="sr-only">Pause moving text</span>
        <span className="marquee__toggle-icon" aria-hidden="true" data-paused={paused ? "" : undefined} />
      </button>
    </div>
  );
}
