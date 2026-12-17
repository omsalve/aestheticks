"use client";

import Link from "next/link";
import { useRef } from "react";

export type FlowItem = { label: string; note?: string; href: string; external?: boolean };

/* Big link rows separated by hairlines (after React Bits' "Flowing Menu"). On hover a lime band
   slides in from the edge the pointer came through, carrying the label as a slow marquee; it leaves
   through the nearest edge. Keyboard focus gets the same band. */
export function FlowLinks({ items, label }: { items: FlowItem[]; label: string }) {
  return (
    <ul className="flow" aria-label={label}>
      {items.map((it) => (
        <FlowRow key={it.href} item={it} />
      ))}
    </ul>
  );
}

function FlowRow({ item }: { item: FlowItem }) {
  const ref = useRef<HTMLLIElement>(null);
  const edge = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect();
    return e.clientY - r.top < r.height / 2 ? "top" : "bottom";
  };
  const enter = (e: React.PointerEvent) => {
    const el = ref.current!;
    el.dataset.from = edge(e);
    el.dataset.on = "0";
    // next frame: start from that edge, then slide in
    requestAnimationFrame(() => requestAnimationFrame(() => (el.dataset.on = "1")));
  };
  const leave = (e: React.PointerEvent) => {
    const el = ref.current!;
    el.dataset.from = edge(e);
    el.dataset.on = "0";
  };
  const inner = (
    <>
      <span className="flow__label">{item.label}</span>
      {item.note && <span className="flow__note">{item.note}</span>}
      <span className="flow__arrow" aria-hidden="true">
        →
      </span>
    </>
  );
  const words = Array.from({ length: 6 }, (_, i) => (
    <span key={i} className="flow__word">
      {item.label}
      <span className="flow__mark" />
    </span>
  ));
  return (
    <li ref={ref} className="flow__row" data-from="bottom" data-on="0" onPointerEnter={enter} onPointerLeave={leave}>
      {item.external ? (
        <a className="flow__link" href={item.href}>
          {inner}
        </a>
      ) : (
        <Link className="flow__link" href={item.href}>
          {inner}
        </Link>
      )}
      <div className="flow__band" aria-hidden="true">
        <div className="flow__track">
          <span className="flow__set">{words}</span>
          <span className="flow__set">{words}</span>
        </div>
      </div>
    </li>
  );
}
