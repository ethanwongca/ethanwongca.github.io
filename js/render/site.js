import { PAGES } from "../content.js?v=mx9pb5d5";
import { esc } from "./html.js?v=mx9pb5d5";
import { isShown, renderPage } from "./sections.js?v=mx9pb5d5";
export const pages = PAGES.filter((p) => p.sections.some(isShown));
const pad = (n) => String(n).padStart(2, "0");
export const renderNav = () => pages.map((p, i) => `<a href="#${esc(p.id)}"><span class="num">${pad(i + 1)}</span>${esc(p.label)}</a>`).join("");
export const renderPages = () => pages
    .map((p, i) => `<div class="page${i === 0 ? " active" : ""}" data-page="${esc(p.id)}">${renderPage(p, i + 1)}</div>`)
    .join("");
