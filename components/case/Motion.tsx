"use client";

import { useEffect } from "react";

/* Case-page pointer motion (after React Bits' "Tilted Card"): frames marked [data-tilt] lean toward
   the pointer in 3D, lift slightly, with a soft glare that follows it, and settle back on leave.
   The angles are eased every frame (not with CSS transitions), so entering, following and leaving
   all glide instead of snapping. One delegated listener for the whole page; fine pointers only,
   never with reduced motion. */
const MAX = 7; // degrees
const LIFT = 1.025;
const TAU = 220; // ms: how quickly a frame catches up with the pointer (higher = softer)

type State = {
  rx: number;
  ry: number;
  s: number;
  gx: number;
  gy: number;
  trx: number;
  try: number;
  ts: number;
  tgx: number;
  tgy: number;
};

export function CaseMotion() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const states = new Map<HTMLElement, State>();
    let active: HTMLElement | null = null;
    let raf = 0;
    let last = 0;

    const stateOf = (el: HTMLElement) => {
      let st = states.get(el);
      if (!st) {
        st = { rx: 0, ry: 0, s: 1, gx: 50, gy: 50, trx: 0, try: 0, ts: 1, tgx: 50, tgy: 50 };
        states.set(el, st);
      }
      return st;
    };

    const tick = (now: number) => {
      const dt = last ? Math.min(64, now - last) : 16;
      last = now;
      const k = 1 - Math.exp(-dt / TAU);
      for (const [el, st] of states) {
        st.rx += (st.trx - st.rx) * k;
        st.ry += (st.try - st.ry) * k;
        st.s += (st.ts - st.s) * k;
        st.gx += (st.tgx - st.gx) * k;
        st.gy += (st.tgy - st.gy) * k;
        const settled =
          el !== active && Math.abs(st.rx) < 0.01 && Math.abs(st.ry) < 0.01 && Math.abs(st.s - 1) < 0.0005;
        if (settled) {
          el.style.removeProperty("--rx");
          el.style.removeProperty("--ry");
          el.style.removeProperty("--s");
          states.delete(el);
          continue;
        }
        el.style.setProperty("--rx", `${st.rx.toFixed(3)}deg`);
        el.style.setProperty("--ry", `${st.ry.toFixed(3)}deg`);
        el.style.setProperty("--s", st.s.toFixed(4));
        el.style.setProperty("--gx", `${st.gx.toFixed(2)}%`);
        el.style.setProperty("--gy", `${st.gy.toFixed(2)}%`);
      }
      if (states.size) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
        last = 0;
      }
    };
    const run = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const aim = (el: HTMLElement, x: number, y: number) => {
      const b = el.getBoundingClientRect();
      const fx = Math.min(1, Math.max(0, (x - b.left) / b.width)); // 0..1
      const fy = Math.min(1, Math.max(0, (y - b.top) / b.height));
      const st = stateOf(el);
      st.try = (fx - 0.5) * 2 * MAX;
      st.trx = (0.5 - fy) * 2 * MAX;
      st.ts = LIFT;
      st.tgx = fx * 100;
      st.tgy = fy * 100;
      run();
    };
    const release = (el: HTMLElement) => {
      el.dataset.tilting = "0";
      const st = stateOf(el);
      st.trx = 0;
      st.try = 0;
      st.ts = 1;
      run();
    };
    const onMove = (e: PointerEvent) => {
      const hit = (e.target as Element | null)?.closest?.<HTMLElement>("[data-tilt]") ?? null;
      if (hit !== active) {
        if (active) release(active);
        active = hit;
        if (active) active.dataset.tilting = "1";
      }
      if (active) aim(active, e.clientX, e.clientY);
    };
    const onLeave = () => {
      if (active) release(active);
      active = null;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}
