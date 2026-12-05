// The nav and every page's content as HTML. The build writes this into index.html, so the text is in the
// page source for search engines and link previews; main.ts then only switches which page is shown.
import { PAGES } from "../content.js";
import { esc } from "./html.js";
import { isShown, renderPage } from "./sections.js";

/** Pages with something to show, in nav order. A page whose sections are all empty is left out. */
export const pages = PAGES.filter((p) => p.sections.some(isShown));

const pad = (n: number): string => String(n).padStart(2, "0");

export const renderNav = (): string =>
  pages.map((p, i) => `<a href="#${esc(p.id)}"><span class="num">${pad(i + 1)}</span>${esc(p.label)}</a>`).join("");

/** Every page, the first marked active. Without JavaScript all of them show, one after another. */
export const renderPages = (): string =>
  pages
    .map((p, i) => `<div class="page${i === 0 ? " active" : ""}" data-page="${esc(p.id)}">${renderPage(p, i + 1)}</div>`)
    .join("");
