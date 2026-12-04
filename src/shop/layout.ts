// Two layouts of the same room: wide (desktop) and tall (phones held upright). Units are art pixels.
import type { Point } from "./pixel.js";

export interface Layout {
  W: number;
  H: number;
  /** The window onto the street. */
  win: { x: number; y: number; w: number; h: number };
  /** Top of the wainscot panelling, and top of the counter. The floor strip between them is where the game runs. */
  wainscot: number;
  counter: number;
  pictures: readonly [Point, Point];
  lanterns: readonly Point[];
  bowl: Point;
  chopsticks: Point;
  matcha: Point;
  /** The curve the name follows on the window, and its font size. */
  decal: { arc: string; size: number };
}

export const LAYOUTS = {
  wide: {
    W: 320, H: 200, win: { x: 36, y: 10, w: 248, h: 90 }, wainscot: 104, counter: 150,
    pictures: [[3, 26], [290, 26]], lanterns: [[66, 16], [254, 16]],
    bowl: [160, 161], chopsticks: [202, 187], matcha: [82, 148],
    decal: { arc: "M 26 46 Q 124 0 222 46", size: 16 },
  },
  tall: {
    W: 180, H: 320, win: { x: 12, y: 50, w: 156, h: 100 }, wainscot: 156, counter: 226,
    pictures: [[45, 10], [108, 10]], lanterns: [[14, 14], [166, 14]],
    bowl: [104, 262], chopsticks: [100, 312], matcha: [26, 228],
    decal: { arc: "M 8 44 Q 78 4 148 44", size: 13 },
  },
} as const satisfies Record<string, Layout>;

export const pickLayout = (): Layout =>
  innerHeight > innerWidth * 1.1 && innerWidth < 820 ? LAYOUTS.tall : LAYOUTS.wide;

/** Bottom edge of the window. */
export const sill = (L: Layout): number => L.win.y + L.win.h;

/** The line the runner and obstacles stand on. */
export const ground = (L: Layout): number => L.counter - 1;
