// Entry point for shop.html: the noodle shop with your name on the window and a runner game on the floor.
import { PROFILE } from "../content.js";
import { Ambient } from "./ambient.js";
import { Runner, type GameState } from "./game.js";
import { type Layout, pickLayout } from "./layout.js";
import { type Ctx, offscreen } from "./pixel.js";
import { drawOutside, drawRoom } from "./scenery.js";

function get<T extends Element>(id: string, type: abstract new () => T): T {
  const el = document.getElementById(id);
  if (!(el instanceof type)) throw new Error(`shop.html is missing #${id}`);
  return el;
}

const scene = get("scene", HTMLElement);
const canvas = get("cv", HTMLCanvasElement);
const decal = get("decal", SVGSVGElement);
const arc = get("arc", SVGPathElement);
const hud = get("hud", HTMLElement);
const scoreEl = get("score", HTMLElement);
const promptEl = get("prompt", HTMLElement);

const PROMPTS: Record<GameState, string> = {
  ready: "Press space or tap to play",
  running: "",
  over: "Ouch! Space or tap to try again",
};
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

for (const id of ["dName", "dShadow"]) get(id, SVGTextPathElement).textContent = PROFILE.name.toUpperCase();

interface World { L: Layout; g: Ctx; outside: HTMLCanvasElement; room: HTMLCanvasElement; ambient: Ambient; game: Runner }
let world: World;
let t = 0;

/** Positions an overlay element over a rectangle of the art, in percentages so it scales with the canvas. */
function place(el: HTMLElement | SVGElement, L: Layout, x: number, y: number, w: number, h: number): void {
  Object.assign(el.style, { left: `${(x / L.W) * 100}%`, top: `${(y / L.H) * 100}%`, width: `${(w / L.W) * 100}%`, height: `${(h / L.H) * 100}%` });
}

function build(L: Layout): void {
  scene.style.aspectRatio = `${L.W} / ${L.H}`;
  scene.style.setProperty("--ratio", String(L.W / L.H));
  scene.style.setProperty("--u", `calc(100cqw / ${L.W})`);
  canvas.width = L.W;
  canvas.height = L.H;
  const g = canvas.getContext("2d");
  if (!g) throw new Error("2D canvas not supported");
  g.imageSmoothingEnabled = false;

  const { win, decal: d } = L;
  place(decal, L, win.x, win.y, win.w, win.h);
  decal.setAttribute("viewBox", `0 0 ${win.w} ${win.h}`);
  decal.style.fontSize = `${d.size}px`;
  arc.setAttribute("d", d.arc);
  place(hud, L, 0, L.wainscot + 8, L.W, L.counter - L.wainscot - 8);

  const [outside, og] = offscreen(L.W, L.H);
  drawOutside(og, L);
  const [room, rg] = offscreen(L.W, L.H);
  drawRoom(rg, L);

  const ambient = new Ambient(L);
  for (let i = 0; i < 600; i++) ambient.step(i); // start with petals and steam already drifting
  world = { L, g, outside, room, ambient, game: new Runner(L) };
}

function render(): void {
  const { L, g, outside, room, ambient, game } = world;
  g.clearRect(0, 0, L.W, L.H);
  g.drawImage(outside, 0, 0);
  ambient.drawOutside(g, t);
  g.drawImage(room, 0, 0);
  ambient.drawInside(g, t);
  game.draw(g);
  ambient.drawSteam(g);
}

const pad = (n: number): string => String(n).padStart(5, "0");

/** Writes text only when it changed, so the DOM isn't touched every frame. */
const setText = (el: HTMLElement, text: string): void => {
  if (el.textContent !== text) el.textContent = text;
};

function updateHud(): void {
  const { game } = world;
  setText(scoreEl, game.state === "ready" && game.best === 0 ? "" : `HI ${pad(game.best)}  ${pad(game.points)}`);
  setText(promptEl, PROMPTS[game.state]);
}

function press(): void {
  world.game.press(t);
}

addEventListener("keydown", (e) => {
  if (!["Space", "ArrowUp", "KeyW"].includes(e.code) || e.target instanceof HTMLAnchorElement) return;
  e.preventDefault();
  press();
});
scene.addEventListener("pointerdown", (e) => {
  e.preventDefault();
  press();
});

let resizeTimer: number | undefined;
addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    const next = pickLayout();
    if (next !== world.L) build(next);
  }, 150);
});

build(pickLayout());

const FRAME = 1000 / 60;
let last = performance.now(), pending = 0;
function frame(now: number): void {
  pending += Math.min(100, now - last); // cap catch-up after the tab was in the background
  last = now;
  while (pending >= FRAME) {
    t++;
    if (!reducedMotion) world.ambient.step(t);
    world.game.step(t);
    pending -= FRAME;
  }
  render();
  updateHud();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
