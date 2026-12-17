import type { Beat, Media, Project, Rail, Shot } from "./projects";

/* Case pages follow clay.global/work: a short heading and a paragraph or two, then the pictures for
   that part of the story laid out together. This file turns a project's beats, chapters and gallery
   into those sections and picks a layout for each group of pictures. Pure data: no React. */

export type Block =
  | { kind: "wide"; items: [Shot] } // one landscape picture across the page
  | { kind: "pair"; items: [Shot, Shot] } // two side by side, sharing one height (no crop)
  | { kind: "bento"; items: [Shot, Shot, Shot]; flip: boolean } // one large beside two stacked
  | { kind: "stack"; items: Shot[] } // landscape pages that stack up as you scroll
  | { kind: "carousel"; items: Shot[] }; // a long run you drag through

export type Section = {
  key: string;
  /** Small line above the heading ("The brief", "The work · 02"). */
  kicker?: string;
  title?: string;
  body: string[];
  list?: string[];
  /** One portrait picture sits beside the text instead of under it. */
  aside?: Shot;
  blocks: Block[];
  rail?: Rail;
};

export type CaseModel = {
  /** The brand in a paragraph or two, right under the name. */
  description: string[];
  /** A picture from the brand beat, shown right after the hero. */
  lead?: Shot;
  sections: Section[];
};

const asShot = (m: Media): Shot => ({ kind: "image", ...m });
const ratio = (s: Shot) => s.width / s.height;

const BRAND = /^(about the brand|the brand|the group|about)$/i;
const TAIL = /^(what we made|how we work|the impact)$/i;
const listOnly = (b: Beat) => b.body.length === 0 && !!b.list?.length;

/** Lay a run of pictures out in Clay-like blocks. */
export function pack(items: Shot[]): { aside?: Shot; blocks: Block[] } {
  const n = items.length;
  if (n === 0) return { blocks: [] };
  if (n === 1) {
    const [a] = items;
    return ratio(a) >= 1.15 ? { blocks: [{ kind: "wide", items: [a] }] } : { aside: a, blocks: [] };
  }
  const landscape = items.every((s) => ratio(s) >= 1.25 && s.kind === "image");
  if (n >= 7) return { blocks: [{ kind: "carousel", items }] };
  if (n >= 4 && landscape) {
    // a stack is long to scroll, so it holds four at most; the rest follow as a pair or a wide frame
    const after = items.slice(4);
    const tail: Block[] =
      after.length === 0 ? [] : after.length === 1 ? [{ kind: "wide", items: [after[0]] }] : pack(after).blocks;
    return { blocks: [{ kind: "stack", items: items.slice(0, 4) }, ...tail] };
  }

  // otherwise: bentos of three, then pairs; a single leftover goes wide (or joins the last pair)
  const blocks: Block[] = [];
  let rest = [...items];
  let flip = false;
  const takeBento = () => {
    // the tallest of the next three goes in the big slot
    const three = rest.slice(0, 3);
    const big = three.reduce((a, b) => (ratio(b) < ratio(a) ? b : a));
    const others = three.filter((s) => s !== big) as [Shot, Shot];
    blocks.push({ kind: "bento", items: [big, ...others], flip });
    flip = !flip;
    rest = rest.slice(3);
  };
  const takePair = () => {
    blocks.push({ kind: "pair", items: [rest[0], rest[1]] });
    rest = rest.slice(2);
  };
  if (n === 2) takePair();
  else if (n === 3) takeBento();
  else if (n === 4) {
    takePair();
    takePair();
  } else if (n === 5) {
    takeBento();
    takePair();
  } else {
    takeBento();
    takeBento();
  }
  return { blocks };
}

export function buildCase(p: Project): CaseModel {
  const beats: Beat[] = p.beats ? [...p.beats] : [];

  // the brand beat moves up under the name; its picture follows the hero
  let description = [p.summary];
  let lead: Shot | undefined;
  const bi = beats.findIndex((b) => BRAND.test(b.label));
  if (bi >= 0) {
    description = beats[bi].body;
    lead = beats[bi].shot;
    const extra = beats[bi].extra ?? [];
    beats.splice(bi, 1);
    if (extra.length && beats[0]) beats[0] = { ...beats[0], extra: [...extra, ...(beats[0].extra ?? [])] };
  }

  // untitled gallery pictures: spread over the beats that have none, in order
  const pool = p.gallery.map(asShot);
  const open = beats.map((_, k) => k).filter((k) => !beats[k].shot && !beats[k].extra?.length && !listOnly(beats[k]));
  const extraFor: Shot[][] = beats.map(() => []);
  let loose: Shot[] = [];
  if (open.length && pool.length) {
    pool.forEach((s, j) => {
      const t = pool.length === 1 ? Math.floor((open.length - 1) / 2) : Math.round((j * (open.length - 1)) / (pool.length - 1));
      extraFor[open[t]].push(s);
    });
  } else loose = pool;

  const fromBeat = (b: Beat, k: number): Section => {
    const media = [...(b.shot ? [b.shot] : []), ...(b.extra ?? []), ...extraFor[k]];
    const { aside, blocks } = pack(media);
    return {
      key: `b${k}`,
      kicker: b.title ? b.label : undefined,
      title: b.title ?? b.label,
      body: b.body,
      list: b.list,
      aside,
      blocks,
      rail: b.rail,
    };
  };

  const head: Section[] = [];
  const tail: Section[] = [];
  let tailStarted = false;
  beats.forEach((b, k) => {
    if (TAIL.test(b.label) || listOnly(b)) tailStarted = true;
    (tailStarted ? tail : head).push(fromBeat(b, k));
  });

  const chapters: Section[] = (p.chapters ?? []).map((c, k) => {
    const { aside, blocks } = pack(c.items.map(asShot));
    return { key: `c${k}`, title: c.title, body: c.body ? [c.body] : [], aside, blocks };
  });

  const sections = [...head, ...chapters, ...tail];
  if (loose.length) {
    const { aside, blocks } = pack(loose);
    // a showcase without beats: the pictures follow the hero directly, no heading needed
    sections.splice(head.length, 0, { key: "gallery", body: [], aside, blocks });
  }
  return { description, lead, sections };
}
