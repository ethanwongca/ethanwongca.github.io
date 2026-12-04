// Pixel sprites for the game: the four animals (two running frames each) and the obstacles.
// Animals are built from outlined ellipses and rectangles, then pre-rendered once.
import { type Ctx, R, ell, offscreen } from "./pixel.js";

type Part =
  | { e: readonly [cx: number, cy: number, rx: number, ry: number]; c: string }
  | { r: readonly [x: number, y: number, w: number, h: number]; c: string };

interface AnimalArt {
  w: number;
  h: number;
  outline: string;
  parts: (frame: 0 | 1) => Part[];
  detail: (g: Ctx, frame: 0 | 1) => void;
}

export interface Animal {
  name: string;
  w: number;
  h: number;
  frames: readonly [HTMLCanvasElement, HTMLCanvasElement];
}

const legs = (rects: ReadonlyArray<readonly [number, number, number, number]>, c: string): Part[] => rects.map((r) => ({ r, c }));

const ART: Record<string, AnimalArt> = {
  capybara: {
    w: 28, h: 20, outline: "#3a2418",
    parts: (f) => [
      ...legs(f ? [[5, 15, 3, 4], [10, 14, 3, 5], [17, 15, 3, 4], [21, 14, 3, 5]] : [[5, 14, 3, 5], [10, 15, 3, 4], [17, 14, 3, 5], [21, 15, 3, 4]], "#7a4f2e"),
      { e: [18, 5, 1, 1], c: "#86582e" }, { e: [12, 11, 10, 5], c: "#a8743e" }, { r: [17, 5, 9, 8], c: "#a8743e" }, { r: [24, 7, 3, 6], c: "#a8743e" },
    ],
    detail: (g) => {
      ell(g, 10, 8, 6, 1, "#c99560"); R(g, 5, 15, 14, 1, "#86582e"); R(g, 18, 6, 6, 1, "#c99560");
      R(g, 21, 8, 2, 2, "#1e1410"); R(g, 21, 8, 1, 1, "#ffffff"); R(g, 26, 9, 1, 1, "#3a2418"); R(g, 24, 12, 2, 1, "#86582e"); R(g, 22, 11, 2, 1, "#e8907e");
      ell(g, 20, 2, 3, 2, "#3a2418"); ell(g, 20, 2, 2, 1, "#f29a1a"); R(g, 19, 1, 1, 1, "#ffd27a"); R(g, 21, 0, 2, 1, "#4f9a46");
    },
  },
  panda: {
    w: 26, h: 22, outline: "#22202a",
    parts: (f) => [
      ...legs(f ? [[3, 16, 4, 5], [8, 15, 3, 6], [15, 16, 4, 5]] : [[3, 15, 4, 6], [8, 16, 3, 5], [15, 15, 4, 6]], "#2b2a33"),
      { e: [14, 3, 2, 2], c: "#2b2a33" }, { e: [22, 3, 2, 2], c: "#2b2a33" }, { e: [10, 12, 8, 6], c: "#f6f3ec" }, { r: [11, 8, 4, 10], c: "#2b2a33" }, { e: [18, 8, 6, 6], c: "#f6f3ec" },
    ],
    detail: (g) => {
      ell(g, 16, 8, 1, 2, "#2b2a33"); ell(g, 21, 8, 1, 2, "#2b2a33"); R(g, 16, 7, 1, 1, "#ffffff"); R(g, 21, 7, 1, 1, "#ffffff");
      R(g, 22, 11, 2, 1, "#2b2a33"); R(g, 14, 11, 2, 1, "#f2a0a8"); R(g, 4, 16, 8, 1, "#d9d4cc"); R(g, 16, 3, 4, 1, "#ffffff");
    },
  },
  wombat: {
    w: 28, h: 19, outline: "#3a2a22",
    parts: (f) => [
      { e: [16, 4, 1, 1], c: "#6a5648" }, { e: [20, 4, 1, 1], c: "#6a5648" },
      ...legs(f ? [[5, 14, 3, 4], [10, 13, 3, 5], [15, 14, 3, 4], [19, 13, 3, 5]] : [[5, 13, 3, 5], [10, 14, 3, 4], [15, 13, 3, 5], [19, 14, 3, 4]], "#5a4638"),
      { e: [11, 10, 9, 5], c: "#8a7464" }, { e: [19, 9, 5, 5], c: "#8a7464" }, { e: [23, 10, 2, 2], c: "#4a3a32" },
    ],
    detail: (g) => {
      ell(g, 10, 7, 6, 1, "#a8927e"); R(g, 17, 6, 3, 1, "#a8927e"); R(g, 19, 8, 2, 2, "#1e1410"); R(g, 19, 8, 1, 1, "#ffffff");
      R(g, 18, 12, 2, 1, "#e8907e"); R(g, 5, 14, 12, 1, "#6a5648"); R(g, 23, 9, 1, 1, "#7a6a62");
    },
  },
  seal: {
    w: 36, h: 18, outline: "#3a3440",
    parts: (f) => [
      { e: [3, 13, 2, 2], c: "#7a6c62" }, { e: f ? [15, 11, 13, 5] : [15, 12, 13, 4], c: "#a09284" }, { r: [22, 8, 6, 7], c: "#a09284" },
      { e: [27, 8, 4, 4], c: "#a09284" }, { e: [31, 10, 2, 2], c: "#8a7a6e" }, { e: [21, 15, 2, 1], c: "#7a6c62" },
    ],
    detail: (g, f) => {
      R(g, 6, 15, 18, 1, "#c4b8aa"); ell(g, 13, f ? 8 : 9, 7, 1, "#b8aa9c"); R(g, 27, 7, 2, 2, "#1e1410"); R(g, 27, 7, 1, 1, "#ffffff");
      R(g, 25, 10, 2, 1, "#e8a0a0"); R(g, 30, 12, 2, 1, "#5a4e46"); R(g, 33, 10, 1, 1, "#5a4e46");
    },
  },
};

function drawPart(g: Ctx, p: Part, outline?: string): void {
  if ("e" in p) {
    const [x, y, rx, ry] = p.e;
    if (outline) ell(g, x, y, rx + 1, ry + 1, outline); else ell(g, x, y, rx, ry, p.c);
  } else {
    const [x, y, w, h] = p.r;
    if (outline) R(g, x - 1, y - 1, w + 2, h + 2, outline); else R(g, x, y, w, h, p.c);
  }
}

function render(art: AnimalArt, frame: 0 | 1): HTMLCanvasElement {
  const [c, g] = offscreen(art.w, art.h), parts = art.parts(frame);
  for (const p of parts) drawPart(g, p, art.outline); // one shared silhouette outline…
  for (const p of parts) drawPart(g, p); // …then the fills on top
  art.detail(g, frame);
  return c;
}

export const ANIMALS: readonly Animal[] = Object.entries(ART).map(([name, art]) => ({
  name, w: art.w, h: art.h, frames: [render(art, 0), render(art, 1)],
}));

/* ---------- Obstacles: things left on the floor of a noodle shop ---------- */
export interface ObstacleArt {
  w: number;
  h: number;
  /** Draws with the bottom-left corner at (x, ground). */
  draw: (g: Ctx, x: number, ground: number) => void;
}

export const OBSTACLES: readonly ObstacleArt[] = [
  { // dumpling
    w: 9, h: 6,
    draw: (g, x, b) => {
      ell(g, x + 4, b - 2, 4, 2, "#6e4526"); R(g, x + 1, b - 5, 7, 3, "#6e4526");
      ell(g, x + 4, b - 2, 3, 1, "#f6ead2"); R(g, x + 2, b - 4, 5, 2, "#f6ead2");
      for (const dx of [2, 4, 6]) R(g, x + dx, b - 5, 1, 1, "#d9c8a6");
    },
  },
  { // teapot
    w: 12, h: 10,
    draw: (g, x, b) => {
      R(g, x + 2, b - 8, 8, 8, "#1f3a5f"); R(g, x + 3, b - 7, 6, 6, "#2f5d8c"); R(g, x + 4, b - 6, 1, 3, "#7fa8d4");
      R(g, x + 5, b - 10, 2, 2, "#1f3a5f"); R(g, x + 3, b - 9, 6, 1, "#1f3a5f");
      R(g, x, b - 6, 2, 1, "#1f3a5f"); R(g, x, b - 5, 1, 2, "#1f3a5f"); // spout
      R(g, x + 10, b - 7, 2, 1, "#1f3a5f"); R(g, x + 11, b - 6, 1, 3, "#1f3a5f"); // handle
    },
  },
  { // takeout box
    w: 9, h: 11,
    draw: (g, x, b) => {
      R(g, x, b - 9, 9, 9, "#6e4526"); R(g, x + 1, b - 8, 7, 8, "#fbf6ec"); R(g, x + 1, b - 5, 7, 2, "#c2255c");
      R(g, x + 3, b - 11, 3, 1, "#6e4526"); R(g, x + 2, b - 10, 1, 1, "#6e4526"); R(g, x + 6, b - 10, 1, 1, "#6e4526");
    },
  },
  { // stack of bowls
    w: 13, h: 9,
    draw: (g, x, b) => {
      for (const [dy, c] of [[0, "#b0283a"], [3, "#0b3d91"], [6, "#b0283a"]] as const) {
        R(g, x + 1, b - 3 - dy, 11, 3, "#4a1018"); R(g, x + 2, b - 3 - dy, 9, 2, c); R(g, x + 3, b - 3 - dy, 2, 1, "#f3e3c3");
      }
    },
  },
];
