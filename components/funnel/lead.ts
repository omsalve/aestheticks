"use client";

import { useMemo, useSyncExternalStore } from "react";

/* Client-side funnel memory: who the visitor is (to prefill the next step and greet them by name),
   where they came from (UTM / fbclid, sent with every lead), and how the application ended. */

export type Lead = { name?: string; email?: string; phone?: string; role?: string; status?: "booked" | "review" };

const LEAD_KEY = "aes_lead";
const UTM_KEY = "aes_utm";
const EVENT = "aes-lead";

function read(): string {
  try {
    return localStorage.getItem(LEAD_KEY) ?? "";
  } catch {
    return "";
  }
}

export function saveLead(patch: Lead) {
  try {
    const cur = JSON.parse(read() || "{}") as Lead;
    localStorage.setItem(LEAD_KEY, JSON.stringify({ ...cur, ...patch }));
    window.dispatchEvent(new Event(EVENT));
  } catch {
    /* private mode: the funnel still works, just without prefill */
  }
}

const subscribe = (cb: () => void) => {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
};

/** The stored lead; empty on the server and on first paint, so markup never mismatches. */
export function useLead(): Lead {
  const raw = useSyncExternalStore(subscribe, read, () => "");
  return useMemo(() => {
    try {
      return raw ? (JSON.parse(raw) as Lead) : {};
    } catch {
      return {};
    }
  }, [raw]);
}

export const firstName = (name?: string) => (name ?? "").trim().split(/\s+/)[0] ?? "";

/** Keep the first-touch campaign data (the ad click), so later steps still carry it. */
export function captureUtm() {
  try {
    const q = new URLSearchParams(window.location.search);
    const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid"];
    const found = Object.fromEntries(keys.flatMap((k) => (q.get(k) ? [[k, q.get(k)!.slice(0, 200)]] : [])));
    if (Object.keys(found).length && !localStorage.getItem(UTM_KEY)) {
      localStorage.setItem(UTM_KEY, JSON.stringify({ ...found, landing: window.location.pathname }));
    }
  } catch {
    /* ignore */
  }
}

export function withMeta(fd: FormData) {
  try {
    fd.set("utm", localStorage.getItem(UTM_KEY) ?? "{}");
  } catch {
    fd.set("utm", "{}");
  }
  fd.set("page", window.location.pathname);
  return fd;
}

type Fbq = (cmd: "track" | "trackCustom" | "init", ev: string, params?: Record<string, unknown>) => void;
/** Meta Pixel standard event; a no-op when the pixel isn't configured. */
export function track(event: string, params?: Record<string, unknown>) {
  (window as Window & { fbq?: Fbq }).fbq?.("track", event, params);
}
