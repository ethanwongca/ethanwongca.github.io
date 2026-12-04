import { PAGES, PROFILE } from "./content.js?v=mx8i39hx";
import { esc } from "./render/html.js?v=mx8i39hx";
import { isShown, renderPage } from "./render/sections.js?v=mx8i39hx";
import { renderSidebar } from "./render/sidebar.js?v=mx8i39hx";
const $ = (id) => {
    const el = document.getElementById(id);
    if (!el)
        throw new Error(`index.html is missing #${id}`);
    return el;
};
const pages = PAGES.filter((p) => p.sections.some(isShown));
const pad = (n) => String(n).padStart(2, "0");
const nav = $("nav");
const content = $("content");
$("sidebar").innerHTML = renderSidebar(PROFILE);
nav.innerHTML = pages
    .map((p, i) => `<a href="#${esc(p.id)}"><span class="num">${pad(i + 1)}</span>${esc(p.label)}</a>`)
    .join("");
function show() {
    const requested = location.hash.slice(1);
    const index = Math.max(0, pages.findIndex((p) => p.id === requested));
    const page = pages[index];
    if (!page)
        return;
    content.innerHTML = renderPage(page, index + 1);
    for (const a of nav.querySelectorAll("a")) {
        if (a.hash === `#${page.id}`)
            a.setAttribute("aria-current", "page");
        else
            a.removeAttribute("aria-current");
    }
    document.title = index === 0 ? PROFILE.name : `${page.label} · ${PROFILE.name}`;
}
addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 0), { passive: true });
addEventListener("hashchange", () => {
    show();
    scrollTo(0, 0);
});
show();
