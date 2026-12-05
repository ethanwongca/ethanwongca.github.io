import { ground } from "./layout.js?v=mx9pb5d5";
import { ell, pick } from "./pixel.js?v=mx9pb5d5";
import { ANIMALS, OBSTACLES } from "./sprites.js?v=mx9pb5d5";
const GRAVITY = 0.22;
const JUMP_VELOCITY = -3.7;
const START_SPEED = 1.2;
const MAX_SPEED = 3;
const ACCELERATION = 0.0006;
const AIR_FRAMES = (2 * -JUMP_VELOCITY) / GRAVITY;
const RESTART_DELAY = 30;
const BEST_KEY = "noodle-shop-best";
const loadBest = () => {
    try {
        return Number(localStorage.getItem(BEST_KEY)) || 0;
    }
    catch {
        return 0;
    }
};
const saveBest = (score) => {
    try {
        localStorage.setItem(BEST_KEY, String(score));
    }
    catch { }
};
export class Runner {
    L;
    state = "ready";
    best = loadBest();
    score = 0;
    speed = START_SPEED;
    height = 0;
    velocity = 0;
    distance = 0;
    obstacles = [];
    untilNext = 0;
    crashedAt = 0;
    animal = pick(ANIMALS);
    x;
    ground;
    constructor(L) {
        this.L = L;
        this.x = Math.round(L.W * 0.08);
        this.ground = ground(L);
    }
    get points() {
        return Math.floor(this.score);
    }
    press(t) {
        if (this.state === "running") {
            if (this.height === 0)
                this.velocity = JUMP_VELOCITY;
            return;
        }
        if (this.state === "over" && t - this.crashedAt < RESTART_DELAY)
            return;
        this.reset();
        this.state = "running";
    }
    step(t) {
        if (this.state !== "running")
            return;
        this.speed = Math.min(MAX_SPEED, this.speed + ACCELERATION);
        this.distance += this.speed;
        this.score += this.speed * 0.08;
        this.velocity += GRAVITY;
        this.height = Math.min(0, this.height + this.velocity);
        if (this.height === 0)
            this.velocity = 0;
        for (const o of this.obstacles)
            o.x -= this.speed;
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
            if (this.points > this.best) {
                this.best = this.points;
                saveBest(this.best);
            }
        }
    }
    draw(g) {
        for (const o of this.obstacles)
            o.art.draw(g, Math.round(o.x), this.ground);
        const { w, h, frames } = this.animal;
        const frame = this.state === "running" && this.height === 0 ? Math.floor(this.distance / 7) % 2 : 0;
        ell(g, this.x + Math.round(w / 2), this.ground + 1, Math.round(w / 2) - 3 + Math.round(this.height / 6), 1, "rgba(40,20,10,.25)");
        g.drawImage(frames[frame === 0 ? 0 : 1], this.x, Math.round(this.ground - h + 1 + this.height));
    }
    reset() {
        this.score = 0;
        this.speed = START_SPEED;
        this.height = 0;
        this.velocity = 0;
        this.distance = 0;
        this.obstacles = [];
        this.untilNext = 60;
        this.animal = pick(ANIMALS);
    }
    hits(o) {
        const { w, h } = this.animal;
        const bottom = this.ground + this.height, top = bottom - h + 4;
        const left = this.x + 4, right = this.x + w - 4;
        return right > o.x + 1 && left < o.x + o.art.w - 1 && bottom > this.ground - o.art.h + 1 && top < this.ground;
    }
}
