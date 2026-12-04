import { PROFILE } from "../content.js?v=mx8i39hx";
import { Ambient } from "./ambient.js?v=mx8i39hx";
import { Runner } from "./game.js?v=mx8i39hx";
import { pickLayout } from "./layout.js?v=mx8i39hx";
import { offscreen } from "./pixel.js?v=mx8i39hx";
import { drawOutside, drawRoom } from "./scenery.js?v=mx8i39hx";
function get(id, type) {
    const el = document.getElementById(id);
    if (!(el instanceof type))
        throw new Error(`shop.html is missing #${id}`);
    return el;
}
const scene = get("scene", HTMLElement);
const canvas = get("cv", HTMLCanvasElement);
const decal = get("decal", SVGSVGElement);
const arc = get("arc", SVGPathElement);
const hud = get("hud", HTMLElement);
const scoreEl = get("score", HTMLElement);
const promptEl = get("prompt", HTMLElement);
const PROMPTS = {
    ready: "Press space or tap to play",
    running: "",
    over: "Ouch! Space or tap to try again",
};
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
for (const id of ["dName", "dShadow"])
    get(id, SVGTextPathElement).textContent = PROFILE.name.toUpperCase();
let world;
let t = 0;
function place(el, L, x, y, w, h) {
    Object.assign(el.style, { left: `${(x / L.W) * 100}%`, top: `${(y / L.H) * 100}%`, width: `${(w / L.W) * 100}%`, height: `${(h / L.H) * 100}%` });
}
function build(L) {
    scene.style.aspectRatio = `${L.W} / ${L.H}`;
    scene.style.setProperty("--ratio", String(L.W / L.H));
    scene.style.setProperty("--u", `calc(100cqw / ${L.W})`);
    canvas.width = L.W;
    canvas.height = L.H;
    const g = canvas.getContext("2d");
    if (!g)
        throw new Error("2D canvas not supported");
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
    for (let i = 0; i < 600; i++)
        ambient.step(i);
    world = { L, g, outside, room, ambient, game: new Runner(L) };
}
function render() {
    const { L, g, outside, room, ambient, game } = world;
    g.clearRect(0, 0, L.W, L.H);
    g.drawImage(outside, 0, 0);
    ambient.drawOutside(g, t);
    g.drawImage(room, 0, 0);
    ambient.drawInside(g, t);
    game.draw(g);
    ambient.drawSteam(g);
}
const pad = (n) => String(n).padStart(5, "0");
const setText = (el, text) => {
    if (el.textContent !== text)
        el.textContent = text;
};
function updateHud() {
    const { game } = world;
    setText(scoreEl, game.state === "ready" && game.best === 0 ? "" : `HI ${pad(game.best)}  ${pad(game.points)}`);
    setText(promptEl, PROMPTS[game.state]);
}
function press() {
    world.game.press(t);
}
addEventListener("keydown", (e) => {
    if (!["Space", "ArrowUp", "KeyW"].includes(e.code) || e.target instanceof HTMLAnchorElement)
        return;
    e.preventDefault();
    press();
});
scene.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    press();
});
let resizeTimer;
addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        const next = pickLayout();
        if (next !== world.L)
            build(next);
    }, 150);
});
build(pickLayout());
const FRAME = 1000 / 60;
let last = performance.now(), pending = 0;
function frame(now) {
    pending += Math.min(100, now - last);
    last = now;
    while (pending >= FRAME) {
        t++;
        if (!reducedMotion)
            world.ambient.step(t);
        world.game.step(t);
        pending -= FRAME;
    }
    render();
    updateHud();
    requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
