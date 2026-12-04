// The mini-game: one of the shop animals runs along the floor and you jump it over things left lying around.
// All units are art pixels and 60 Hz frames.
import { type Layout, ground } from "./layout.js";
import { type Ctx, ell, pick } from "./pixel.js";
import { ANIMALS, OBSTACLES, type Animal, type ObstacleArt } from "./sprites.js";

export type GameState = "ready" | "running" | "over";

interface Obstacle { x: number; art: ObstacleArt }

const GRAVITY = 0.22;
const JUMP_VELOCITY = -3.7;
const START_SPEED = 1.2;
const MAX_SPEED = 3;
const ACCELERATION = 0.0006;
/** Frames spent in the air per jump; obstacle gaps are spaced so every one can be cleared. */
const AIR_FRAMES = (2 * -JUMP_VELOCITY) / GRAVITY;
/** After a crash, ignore presses this long so a jump tap doesn't instantly restart. */
const RESTART_DELAY = 30;
const BEST_KEY = "noodle-shop-best";

const loadBest = (): number => {
  try { return Number(localStorage.getItem(BEST_KEY)) || 0; } catch { return 0; }
};
const saveBest = (score: number): void => {
  try { localStorage.setItem(BEST_KEY, String(score)); } catch { /* storage blocked: the best score just won't persist */ }
};

export class Runner {
  state: GameState = "ready";
  best = loadBest();
  private score = 0;
  private speed = START_SPEED;
  private height = 0; // above the ground; negative is up
  private velocity = 0;
  private distance = 0;
  private obstacles: Obstacle[] = [];
  private untilNext = 0;
  private crashedAt = 0;
  private animal: Animal = pick(ANIMALS);
  private readonly x: number;
  private readonly ground: number;

  constructor(private readonly L: Layout) {
    this.x = Math.round(L.W * 0.08);
    this.ground = ground(L);
  }

  get points(): number {
    return Math.floor(this.score);
  }

  /** Space, up arrow or a tap: start, jump, or try again. */
  press(t: number): void {
    if (this.state === "running") {
      if (this.height === 0) this.velocity = JUMP_VELOCITY;
      return;
    }
    if (this.state === "over" && t - this.crashedAt < RESTART_DELAY) return;
    this.reset();
    this.state = "running";
  }

  step(t: number): void {
    if (this.state !== "running") return;
    this.speed = Math.min(MAX_SPEED, this.speed + ACCELERATION);
    this.distance += this.speed;
    this.score += this.speed * 0.08;

    this.velocity += GRAVITY;
    this.height = Math.min(0, this.height + this.velocity);
    if (this.height === 0) this.velocity = 0;

    for (const o of this.obstacles) o.x -= this.speed;
    this.obstacles = this.obstacles.filter((o) => o.x + o.art.w > -2);
    this.untilNext -= this.speed;
    if (this.untilNext <= 0) {
      const art = pick(OBSTACLES);
      this.obstacles.push({ x: this.L.W + 2, art });
      this.untilNext = this.speed * AIR_FRAMES * 1.15 + art.w + 20 + Math.random() * 90;
    }

    if (this.obstacles.some((o) => this.hits(o))) {
      this.state = "over";
      this.crashedAt = t;
      if (this.points > this.best) { this.best = this.points; saveBest(this.best); }
    }
  }

  draw(g: Ctx): void {
    for (const o of this.obstacles) o.art.draw(g, Math.round(o.x), this.ground);
    const { w, h, frames } = this.animal;
    const frame = this.state === "running" && this.height === 0 ? Math.floor(this.distance / 7) % 2 : 0;
    ell(g, this.x + Math.round(w / 2), this.ground + 1, Math.round(w / 2) - 3 + Math.round(this.height / 6), 1, "rgba(40,20,10,.25)");
    g.drawImage(frames[frame === 0 ? 0 : 1], this.x, Math.round(this.ground - h + 1 + this.height));
  }

  private reset(): void {
    this.score = 0;
    this.speed = START_SPEED;
    this.height = 0;
    this.velocity = 0;
    this.distance = 0;
    this.obstacles = [];
    this.untilNext = 60;
    this.animal = pick(ANIMALS);
  }

  /** Forgiving hitboxes: a few pixels in from the sprite edges. */
  private hits(o: Obstacle): boolean {
    const { w, h } = this.animal;
    const bottom = this.ground + this.height, top = bottom - h + 4;
    const left = this.x + 4, right = this.x + w - 4;
    return right > o.x + 1 && left < o.x + o.art.w - 1 && bottom > this.ground - o.art.h + 1 && top < this.ground;
  }
}
