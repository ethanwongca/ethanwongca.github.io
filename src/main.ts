// Entry point: renders the sidebar and nav once, then shows the page named by the URL hash (#experience …).
import { PAGES, PROFILE } from "./content.js";
import { esc } from "./render/html.js";
import { isShown, renderPage } from "./render/sections.js";
import { renderSidebar } from "./render/sidebar.js";

const $ = (id: string): HTMLElement => {
  const el = document.getElementById(id);
  if (!el) throw new Error(`index.html is missing #${id}`);
  return el;
};

const pages = PAGES.filter((p) => p.sections.some(isShown));
const pad = (n: number): string => String(n).padStart(2, "0");

const nav = $("nav");
const content = $("content");

$("sidebar").innerHTML = renderSidebar(PROFILE);
nav.innerHTML = pages
  .map((p, i) => `<a href="#${esc(p.id)}"><span class="num">${pad(i + 1)}</span>${esc(p.label)}</a>`)
  .join("");

function show(): void {
  const requested = location.hash.slice(1);
  const index = Math.max(0, pages.findIndex((p) => p.id === requested));
  const page = pages[index];
  if (!page) return;

  content.innerHTML = renderPage(page, index + 1);
  for (const a of nav.querySelectorAll("a")) {
    if (a.hash === `#${page.id}`) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  }
  document.title = index === 0 ? PROFILE.name : `${page.label} · ${PROFILE.name}`;
}

addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 0), { passive: true });
addEventListener("hashchange", () => {
  show();
  scrollTo(0, 0);
});
show();
