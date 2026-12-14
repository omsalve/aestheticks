import type Lenis from "lenis";

/* One Lenis instance for the whole app, created by <SmoothScroll/>. Components that need to pause
   scrolling (menu sheet, lightbox) or scroll programmatically read it from here. */
let instance: Lenis | null = null;

export const setLenis = (l: Lenis | null) => {
  instance = l;
};
export const getLenis = () => instance;

/** Pause page scrolling (modal open). Falls back to overflow when Lenis isn't running. */
export function lockScroll(locked: boolean) {
  if (instance) {
    if (locked) instance.stop();
    else instance.start();
  } else {
    document.documentElement.style.overflow = locked ? "hidden" : "";
  }
}
