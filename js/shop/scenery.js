import { sill } from "./layout.js?v=mx8i39hx";
import { R, ell, rng } from "./pixel.js?v=mx8i39hx";
export function drawOutside(g, L) {
    const r = rng(11), { win } = L, B = sill(L), X0 = win.x, X1 = win.x + win.w;
    ["#6f6aa6", "#8a79b0", "#a986b3", "#c98fae", "#e59ea3", "#f2b291", "#f7c78a"].forEach((c, i) => R(g, X0, win.y + i * 7, win.w, 7, c));
    R(g, X0, win.y + 49, win.w, B - (win.y + 49), "#f7c78a");
    ell(g, X1 - 52, B - 46, 9, 9, "#ffe7a8");
    ell(g, X1 - 52, B - 46, 6, 6, "#fff3cf");
    for (const [dx, dy, w] of [[34, 12, 14], [114, 6, 10], [214, 18, 12]]) {
        if (dx < win.w) {
            ell(g, X0 + dx, win.y + dy, w, 2, "#fbe0d0");
            ell(g, X0 + dx + 4, win.y + dy - 2, w - 5, 2, "#fff0e4");
        }
    }
    for (let x = X0; x < X1; x++) {
        const h = Math.round(16 + 9 * Math.sin(x * 0.045 + 1) + 6 * Math.sin(x * 0.11) + 3 * Math.sin(x * 0.31));
        const y = B - 34 - h;
        R(g, x, y, 1, B - y, "#8a86b8");
        if (h > 20)
            R(g, x, y, 1, Math.min(4, h - 19), "#f4f1ff");
        else if (h > 17)
            R(g, x, y, 1, 1, "#d9d6f2");
    }
    for (let x = X0; x < X1; x++) {
        const h = Math.round(8 + 5 * Math.sin(x * 0.07 + 3) + 3 * Math.sin(x * 0.19)), y = B - 30 - h;
        R(g, x, y, 1, B - y, "#62719c");
        R(g, x, y, 1, 1, "#7684ad");
    }
    const fir = (bx, by, h, c1, c2) => {
        for (let i = 0; i < h; i++) {
            const hw = Math.floor(i / 2.2) + (i % 4 === 3 ? 1 : 0);
            R(g, bx - hw, by - h + i, hw * 2 + 1, 1, c1);
            R(g, bx - hw, by - h + i, 1, 1, c2);
        }
        R(g, bx, by, 1, 2, "#5a3a2a");
    };
    for (let x = X0 - 2; x < X1 + 4; x += 4 + Math.floor(r() * 4))
        fir(x, B - 23, 9 + Math.floor(r() * 8), "#355a48", "#44705a");
    for (let x = X0; x < X1 + 4; x += 6 + Math.floor(r() * 6))
        fir(x, B - 19, 10 + Math.floor(r() * 10), "#2f5a3a", "#4a8050");
    for (const fr of [0.23, 0.71]) {
        const cx = Math.round(X0 + win.w * fr);
        R(g, cx - 1, B - 34, 3, 16, "#5a3a2a");
        R(g, cx - 5, B - 32, 4, 1, "#5a3a2a");
        R(g, cx + 2, B - 33, 4, 1, "#5a3a2a");
        ell(g, cx, B - 38, 11, 6, "#e486a6");
        ell(g, cx - 3, B - 40, 8, 5, "#f4a6c0");
        ell(g, cx + 4, B - 39, 6, 4, "#f8c4d4");
        for (let i = 0; i < 14; i++)
            R(g, cx - 10 + r() * 20, B - 43 + r() * 10, 1, 1, "#ffe4ee");
    }
    for (const fr of [0.1, 0.58]) {
        const px = Math.round(X0 + win.w * fr);
        R(g, px, B - 42, 2, 25, "#4a4050");
        R(g, px - 6, B - 36, 14, 1, "#4a4050");
    }
    R(g, X0, B - 33, win.w, 1, "#3a3040");
    R(g, X0, B - 31, win.w, 1, "#3a3040");
    R(g, X0, B - 18, win.w, 4, "#c7b49a");
    for (let x = X0; x < X1; x += 9)
        R(g, x, B - 18, 1, 4, "#b09e86");
    R(g, X0, B - 14, win.w, 1, "#8f8070");
    R(g, X0, B - 13, win.w, 13, "#5d5864");
    R(g, X0, B - 3, win.w, 1, "#e8e0d0");
}
function frame(g, fx, fy) {
    R(g, fx, fy, 27, 30, "#3e2414");
    R(g, fx + 1, fy + 1, 25, 28, "#c27d45");
    R(g, fx + 2, fy + 2, 23, 26, "#3e2414");
    return [fx + 3, fy + 3];
}
function goldenGate(g, fx, fy) {
    const [gx, gy] = frame(g, fx, fy), gw = 21;
    ["#e59ea3", "#f2b291", "#f7c78a", "#fbd9a0"].forEach((c, i) => R(g, gx, gy + i * 4, gw, 4, c));
    R(g, gx, gy + 16, gw, 8, "#4f7fa8");
    R(g, gx, gy + 16, gw, 1, "#7aa6c8");
    R(g, gx + 3, gy + 19, 4, 1, "#7aa6c8");
    R(g, gx + 12, gy + 21, 5, 1, "#7aa6c8");
    R(g, gx, gy + 13, 5, 3, "#5f7a5a");
    R(g, gx + 17, gy + 12, 4, 4, "#5f7a5a");
    const t1 = gx + 5, t2 = gx + 15;
    for (let x = gx; x < gx + gw; x++) {
        let y;
        if (x < t1)
            y = gy + 3 + Math.round((t1 - x) * 1.6);
        else if (x > t2)
            y = gy + 3 + Math.round((x - t2) * 1.6);
        else {
            const d = (x - (t1 + t2) / 2) / 5;
            y = gy + 3 + Math.round(7 * (1 - d * d));
        }
        if (y < gy + 13)
            R(g, x, y, 1, 1, "#c0362c");
    }
    for (const tx of [t1, t2]) {
        R(g, tx, gy + 2, 2, 14, "#c0362c");
        R(g, tx - 1, gy + 4, 4, 1, "#a02a22");
        R(g, tx - 1, gy + 8, 4, 1, "#a02a22");
    }
    R(g, gx, gy + 13, gw, 1, "#a02a22");
}
function runner(g, fx, fy) {
    const [px, py] = frame(g, fx, fy), pw = 21;
    R(g, px, py, pw, 13, "#a9d8e3");
    R(g, px + 3, py + 3, 5, 1, "#ffffff");
    R(g, px + 13, py + 5, 4, 1, "#ffffff");
    R(g, px, py + 11, pw, 3, "#4a8050");
    for (let x = px; x < px + pw; x += 2)
        R(g, x, py + 13, 1, 1, ["#e07a3c", "#2f8f9d", "#f2c14e", "#b0283a"][x % 4] ?? "#e07a3c");
    R(g, px, py + 14, pw, 10, "#8f8a94");
    R(g, px, py + 19, pw, 1, "#c9c2cc");
    R(g, px + 1, py + 4, 1, 11, "#4a2a18");
    R(g, px + 19, py + 4, 1, 11, "#4a2a18");
    R(g, px + 1, py + 4, 19, 3, "#b0283a");
    R(g, px + 4, py + 5, 13, 1, "#fff4d6");
    const rx = px + 9, ry = py + 9;
    R(g, rx + 1, ry, 2, 2, "#f0c7a0");
    R(g, rx + 1, ry - 1, 2, 1, "#3b2416");
    R(g, rx, ry + 2, 3, 5, "#2f8f9d");
    R(g, rx, ry + 3, 3, 2, "#ffffff");
    R(g, rx - 2, ry + 3, 2, 1, "#f0c7a0");
    R(g, rx + 3, ry + 2, 2, 1, "#f0c7a0");
    R(g, rx, ry + 7, 1, 3, "#2b2333");
    R(g, rx - 1, ry + 10, 2, 1, "#e07a3c");
    R(g, rx + 2, ry + 7, 1, 2, "#2b2333");
    R(g, rx + 3, ry + 9, 1, 1, "#2b2333");
    R(g, rx + 3, ry + 10, 2, 1, "#e07a3c");
}
function bowl(g, cx, cy) {
    R(g, cx - 53, cy + 4, 106, 30, "#6e4526");
    R(g, cx - 52, cy + 5, 104, 28, "#d4ad6a");
    for (let x = cx - 52; x < cx + 52; x += 3)
        R(g, x, cy + 5, 1, 28, "#b8914f");
    R(g, cx - 52, cy + 5, 104, 1, "#e8c486");
    ell(g, cx, cy + 30, 42, 3, "rgba(60,25,10,.35)");
    R(g, cx - 15, cy + 25, 31, 5, "#4a1018");
    R(g, cx - 14, cy + 25, 29, 4, "#8a1e2e");
    R(g, cx - 13, cy + 25, 4, 4, "#a8283a");
    for (let y = cy; y <= cy + 26; y++) {
        const t = (y - cy) / 27, hw = Math.round(39 * Math.sqrt(1 - Math.pow(t, 1.7) * 0.6));
        R(g, cx - hw - 1, y, hw * 2 + 3, 1, "#4a1018");
        R(g, cx - hw, y, hw * 2 + 1, 1, "#b0283a");
        R(g, cx - hw + 2, y, 4, 1, "#cf4656");
        R(g, cx + hw - 7, y, 7, 1, "#8a1e2e");
        if (y === cy + 8 || y === cy + 9)
            R(g, cx - hw + 1, y, hw * 2 - 1, 1, "#f3e3c3");
        if (y === cy + 26)
            R(g, cx - hw, y + 1, hw * 2 + 1, 1, "#4a1018");
    }
    for (let x = cx - 34; x < cx + 35; x += 7)
        R(g, x, cy + 8, 2, 2, "#b0283a");
    ell(g, cx, cy, 41, 7, "#4a1018");
    ell(g, cx, cy, 40, 6, "#c23446");
    R(g, cx - 32, cy - 3, 10, 1, "#e06070");
    ell(g, cx, cy, 37, 5, "#f3e8d4");
    ell(g, cx, cy + 1, 35, 4, "#d99a3a");
    ell(g, cx, cy + 1, 33, 3, "#e8b04e");
    for (let k = 0; k < 6; k++)
        for (let x = cx - 28; x < cx + 30; x++) {
            const y = cy - 2 + k + Math.round(Math.sin(x * 0.45 + k * 1.2) * 0.7);
            if (((x - cx) / 32) ** 2 + ((y - cy - 1) / 3.8) ** 2 <= 1) {
                R(g, x, y, 1, 1, "#f8d870");
                if ((x + k * 2) % 6 === 0)
                    R(g, x, y, 1, 1, "#ffe9a8");
                if (k === 5)
                    R(g, x, y + 1, 1, 1, "#d9ad45");
            }
        }
    ell(g, cx - 25, cy - 1, 8, 3, "#1f4f24");
    ell(g, cx - 25, cy - 1, 7, 2, "#3e8a3a");
    R(g, cx - 31, cy - 1, 11, 1, "#2f6e2e");
    R(g, cx - 29, cy - 2, 3, 1, "#5aac4e");
    ell(g, cx - 15, cy + 1, 6, 2, "#6f9a46");
    ell(g, cx - 15, cy + 1, 5, 1, "#d6edb5");
    R(g, cx - 18, cy, 4, 1, "#eef8dc");
    ell(g, cx - 11, cy - 4, 6, 2, "#1f4f24");
    ell(g, cx - 11, cy - 4, 5, 1, "#4a9a42");
    ell(g, cx - 4, cy - 2, 4, 2, "#6f9a46");
    ell(g, cx - 4, cy - 2, 3, 1, "#d6edb5");
    ell(g, cx + 15, cy - 1, 8, 4, "#7a4a24");
    ell(g, cx + 15, cy - 1, 7, 3, "#f6dfb4");
    ell(g, cx + 15, cy - 1, 4, 2, "#c86a10");
    ell(g, cx + 15, cy - 1, 3, 1, "#ffa628");
    R(g, cx + 13, cy - 2, 2, 1, "#ffd27a");
    for (const [sx, sy] of [[0, 3], [6, 0], [-7, 4], [24, 2], [-19, -3], [3, -1]]) {
        R(g, cx + sx, cy + sy, 2, 1, "#7cc25a");
        R(g, cx + sx, cy + sy + 1, 1, 1, "#4f9a46");
    }
    for (const [sx, sy] of [[8, 4], [-10, 2], [26, 0]])
        R(g, cx + sx, cy + sy, 1, 1, "#d8432c");
}
function chopsticks(g, sx, sy) {
    R(g, sx + 33, sy - 6, 12, 4, "#3b2a24");
    R(g, sx + 34, sy - 6, 10, 2, "#f3ede2");
    R(g, sx + 34, sy - 4, 10, 1, "#c9c2b5");
    for (const off of [3, 0])
        for (let i = 0; i < 52; i++) {
            const x = sx + i + off, y = sy + off - Math.floor(i / 5), tip = i < 8, end = i > 43;
            R(g, x, y - 1, 1, 1, "#3e2414");
            R(g, x, y, 1, 1, end ? "#d24a5a" : tip ? "#e8c896" : "#d8a868");
            R(g, x, y + 1, 1, 1, end ? "#8a1e2e" : tip ? "#c8a070" : "#a8743e");
            R(g, x, y + 2, 1, 1, "#3e2414");
        }
}
function matcha(g, cx, top) {
    ell(g, cx, top + 41, 14, 3, "#4a2a18");
    ell(g, cx, top + 40, 13, 2, "#b8834a");
    R(g, cx - 10, top + 39, 8, 1, "#d4a060");
    R(g, cx - 11, top, 23, 1, "#7a5a4a");
    for (let yy = 1; yy <= 38; yy++) {
        const y = top + yy;
        R(g, cx - 11, y, 1, 1, "#7a5a4a");
        R(g, cx + 11, y, 1, 1, "#7a5a4a");
        for (let x = cx - 10; x <= cx + 10; x++) {
            const right = x >= cx + 9;
            const c = yy < 4 ? "#eef7f6" : yy === 4 ? "#b9dc94" : yy < 16 ? (right ? "#7fb35e" : "#97c977")
                : yy === 16 ? (x % 2 ? "#97c977" : "#fbf3ea") : yy < 23 ? (right ? "#efe4d6" : "#fbf3ea")
                    : yy === 23 ? (x % 2 ? "#fbf3ea" : "#f2a4b4") : yy < 36 ? (right ? "#de7d93" : "#f09aad") : "#e3f1f2";
            R(g, x, y, 1, 1, c);
        }
    }
    R(g, cx - 11, top + 39, 23, 1, "#7a5a4a");
    R(g, cx - 10, top + 1, 21, 1, "#ffffff");
    for (const [sx, sy] of [[-7, 28], [-2, 31], [4, 27], [7, 32], [-4, 34], [2, 33]])
        R(g, cx + sx, top + sy, 2, 1, "#c4475f");
    for (const [sx, sy] of [[-6, 29], [5, 28], [0, 30]])
        R(g, cx + sx, top + sy, 1, 1, "#fff4d6");
    for (const [dx, dy, iw, ih] of [[-8, 5, 6, 5], [0, 7, 6, 5], [-5, 17, 5, 4]]) {
        const ix = cx + dx, iy = top + dy;
        R(g, ix, iy, iw, 1, "rgba(255,255,255,.7)");
        R(g, ix, iy + 1, 1, ih - 1, "rgba(255,255,255,.6)");
        R(g, ix + iw - 1, iy + 1, 1, ih - 1, "rgba(255,255,255,.35)");
        R(g, ix + 1, iy + ih - 1, iw - 2, 1, "rgba(255,255,255,.35)");
        R(g, ix + 1, iy + 1, iw - 2, ih - 2, "rgba(255,255,255,.18)");
    }
    R(g, cx - 9, top + 3, 1, 32, "rgba(255,255,255,.75)");
    R(g, cx - 7, top + 3, 1, 6, "rgba(255,255,255,.5)");
}
export function drawRoom(g, L) {
    const r = rng(3), { W, H, win, wainscot: WS, counter: TB } = L, B = sill(L), FL = WS + 8;
    R(g, 0, 0, W, 8, "#5a3520");
    for (let x = 6; x < W; x += 40)
        R(g, x, 0, 6, 8, "#4a2a18");
    R(g, 0, 8, W, 2, "#8a5a34");
    R(g, 0, 10, W, 1, "#4a2a18");
    R(g, 0, 11, W, WS - 11, "#7f9a6b");
    for (let x = 0; x < W; x += 8)
        R(g, x, 11, 3, WS - 11, "#76915f");
    for (let y = 16; y < WS - 4; y += 10)
        for (let x = 4 + (y % 20 ? 0 : 4); x < W; x += 8)
            R(g, x, y, 1, 1, "#9ab386");
    R(g, 0, WS, W, 8, "#8a5530");
    R(g, 0, WS, W, 1, "#b07040");
    for (let x = 0; x < W; x += 20)
        R(g, x, WS + 1, 1, 7, "#6e4526");
    R(g, 0, WS + 7, W, 1, "#4a2a18");
    for (let y = FL, row = 0; y < TB; y += 4, row++) {
        R(g, 0, y, W, 4, row % 2 ? "#9a6a3e" : "#93633a");
        R(g, 0, y, W, 1, "#7a4f2c");
        for (let k = 0; k < 3; k++)
            R(g, Math.floor(r() * W), y + 1, 1, 3, "#6e4526");
    }
    g.clearRect(win.x, win.y, win.w, win.h);
    R(g, win.x - 5, win.y - 5, win.w + 10, 5, "#3e2414");
    R(g, win.x - 4, win.y - 4, win.w + 8, 3, "#8a5530");
    R(g, win.x - 4, win.y - 4, win.w + 8, 1, "#b07040");
    R(g, win.x - 5, win.y, 5, win.h, "#3e2414");
    R(g, win.x - 4, win.y, 3, win.h, "#8a5530");
    R(g, win.x + win.w, win.y, 5, win.h, "#3e2414");
    R(g, win.x + win.w + 1, win.y, 3, win.h, "#8a5530");
    R(g, win.x - 8, B, win.w + 16, 6, "#3e2414");
    R(g, win.x - 7, B, win.w + 14, 4, "#9a5f33");
    R(g, win.x - 7, B, win.w + 14, 1, "#c27d45");
    goldenGate(g, ...L.pictures[0]);
    runner(g, ...L.pictures[1]);
    R(g, 0, TB, W, H - TB, "#b07040");
    for (let y = TB + 6; y < H; y += 8)
        R(g, 0, y, W, 1, "#9a5f33");
    const grains = Math.round(30 * (W / 320) * ((H - TB) / 50));
    for (let i = 0; i < grains; i++)
        R(g, Math.floor(r() * W), TB + 1 + Math.floor(r() * (H - TB - 2)), 6 + Math.floor(r() * 24), 1, "#a46638");
    R(g, 0, TB - 1, W, 1, "#4a2a18");
    R(g, 0, TB, W, 2, "#d08a52");
    bowl(g, ...L.bowl);
    chopsticks(g, ...L.chopsticks);
    matcha(g, ...L.matcha);
}
