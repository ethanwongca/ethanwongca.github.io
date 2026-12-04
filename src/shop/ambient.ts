// The little things that move on their own: blossom petals outside, steam off the bowl, swaying lanterns, a flytrap.
import { type Layout, sill } from "./layout.js";
import { type Ctx, OUTLINE, R, line, pick } from "./pixel.js";

interface Petal { x: number; y: number; v: number; ph: number; c: string }
interface Puff { x: number; y: number; vy: number; ph: number; age: number; max: number }

const PETAL_COLOURS = ["#f4a6c0", "#f8c4d4", "#ffe4ee"];

export class Ambient {
  private petals: Petal[];
  private steam: Puff[] = [];

  constructor(private readonly L: Layout) {
    const { win } = L;
    this.petals = Array.from({ length: Math.round((24 * win.w) / 248) }, () => ({
      x: win.x + Math.random() * win.w, y: win.y + 40 + Math.random() * (win.h - 40),
      v: 0.08 + Math.random() * 0.1, ph: Math.random() * 6, c: pick(PETAL_COLOURS),
    }));
  }

  step(t: number): void {
    const { win, bowl: [cx, cy] } = this.L;
    for (const p of this.petals) {
      p.x += 0.16 + Math.sin(t * 0.03 + p.ph) * 0.12;
      p.y += p.v;
      if (p.y > win.y + win.h || p.x > win.x + win.w) { p.y = win.y + 45 + Math.random() * 25; p.x = win.x + Math.random() * win.w * 0.6; }
    }
    for (let n = 1.1; n > 0; n--) {
      if (Math.random() < n) {
        this.steam.push({ x: cx - 26 + Math.random() * 52, y: cy - 4, vy: -(0.18 + Math.random() * 0.22), ph: Math.random() * 6.28, age: 0, max: 170 * (0.7 + Math.random() * 0.5) });
      }
    }
    for (const p of this.steam) { p.age++; p.y += p.vy; p.x += Math.sin(p.age * 0.045 + p.ph) * 0.18 + 0.02; }
    this.steam = this.steam.filter((p) => p.age < p.max);
  }

  /** Behind the room layer (seen through the window). */
  drawOutside(g: Ctx, t: number): void {
    for (const p of this.petals) R(g, p.x, p.y, (Math.floor(t / 12 + p.ph) % 2) + 1, 1, p.c);
  }

  /** In front of the room layer. */
  drawInside(g: Ctx, t: number): void {
    this.L.lanterns.forEach(([x, y], i) => lantern(g, x, y, i, t));
    flytrap(g, this.L, t);
  }

  /** Last, so it drifts over everything. */
  drawSteam(g: Ctx): void {
    for (const p of this.steam) {
      const k = p.age / p.max, alpha = 0.34 * Math.min(1, p.age / 18) * (1 - k), size = k < 0.3 ? 1 : k < 0.65 ? 2 : 3;
      g.fillStyle = `rgba(255,248,236,${alpha.toFixed(3)})`;
      g.fillRect(Math.round(p.x), Math.round(p.y), size, size);
    }
  }
}

function lantern(g: Ctx, x: number, y: number, i: number, t: number): void {
  const s = Math.round(Math.sin(t * 0.015 + i * 2));
  const a = 0.12 + 0.025 * Math.sin(t * 0.13 + i) * Math.sin(t * 0.031);
  g.save();
  g.globalCompositeOperation = "lighter";
  const glow = g.createRadialGradient(x, y + 8, 0, x, y + 8, 44);
  glow.addColorStop(0, `rgba(255,150,70,${a})`);
  glow.addColorStop(1, "rgba(255,150,70,0)");
  g.fillStyle = glow;
  g.fillRect(x - 44, y - 36, 88, 88);
  g.restore();
  R(g, x, 11, 1, y - 11, "#4a2a18");
  R(g, x - 3 + s, y, 7, 2, "#3e2414"); R(g, x - 6 + s, y + 1, 13, 14, "#7a1828"); R(g, x - 5 + s, y + 2, 11, 12, "#d9462f");
  for (const ry of [y + 5, y + 8, y + 11]) R(g, x - 5 + s, ry, 11, 1, "#b5321f");
  R(g, x - 4 + s, y + 3, 2, 9, "#ff8a5c"); R(g, x - 3 + s, y + 15, 7, 2, "#3e2414"); R(g, x + s, y + 17, 1, 4, "#f2c14e");
}

function trap(g: Ctx, x: number, y: number, closed: boolean): void {
  if (closed) {
    R(g, x - 4, y - 2, 9, 4, "#2f6e2e"); R(g, x - 3, y - 2, 7, 4, "#7fbf4a"); R(g, x - 3, y, 7, 1, "#5f9a3a");
    for (let i = -4; i <= 4; i += 2) R(g, x + i, y, 1, 1, "#cfe88a");
    return;
  }
  R(g, x - 4, y - 4, 9, 3, "#2f6e2e"); R(g, x - 3, y - 4, 7, 2, "#7fbf4a"); R(g, x - 2, y - 2, 5, 1, "#d8432c");
  R(g, x - 4, y + 1, 9, 3, "#2f6e2e"); R(g, x - 3, y + 2, 7, 2, "#7fbf4a"); R(g, x - 2, y + 1, 5, 1, "#d8432c");
  for (let i = -4; i <= 4; i += 2) { R(g, x + i, y - 5, 1, 1, "#cfe88a"); R(g, x + i, y + 4, 1, 1, "#cfe88a"); }
}

function flytrap(g: Ctx, L: Layout, t: number): void {
  const B = sill(L), px = L.win.x + L.win.w - 27;
  R(g, px, B - 7, 14, 8, "#4a2a18"); R(g, px + 1, B - 6, 12, 6, "#c06a3a"); R(g, px, B - 7, 14, 2, "#d8804a"); R(g, px + 2, B - 7, 10, 1, "#6a8a3a");
  line(g, px + 4, B - 7, px - 1, B - 16, "#3f7a46"); line(g, px + 9, B - 7, px + 15, B - 18, "#3f7a46"); line(g, px + 6, B - 7, px + 7, B - 12, "#3f7a46");
  const c1 = t % 420 < 45, c2 = (t + 210) % 420 < 45;
  trap(g, px - 1, B - 19, c1); trap(g, px + 15, B - 21, c2); trap(g, px + 7, B - 14, (t + 90) % 500 < 30);
  const rad = c1 ? 14 : 6, fx = px - 1 + Math.cos(t * 0.09) * rad, fy = B - 26 + Math.sin(t * 0.13) * 3;
  R(g, fx, fy, 1, 1, OUTLINE);
  if (t % 4 < 2) R(g, fx, fy - 1, 1, 1, "#e6f6fa");
}
