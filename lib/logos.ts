import dims from "./logo-dims.json";

/* Client logos as single-colour alpha masks (public/logos/<key>.png), exported from the client
   files linked in the Portfolio Building Document. CSS tints them (mask-image), so every logo sits
   in our palette; a brand's own colours appear only on that brand's work page (see Kit). */
export type Logo = { src: string; width: number; height: number };

export function logo(key: string): Logo | undefined {
  const d = (dims as Record<string, number[]>)[key];
  return d ? { src: `/logos/${key}.png`, width: d[0], height: d[1] } : undefined;
}

/** Optical size: wide wordmarks and square marks read as the same weight when their areas match.
    Returns a width factor (1 = a 2.4:1 wordmark); multiply by the slot's base width. */
export function opticalWidth(l: Logo) {
  const r = l.width / l.height;
  return Math.min(1.25, Math.sqrt(r / 2.4));
}
