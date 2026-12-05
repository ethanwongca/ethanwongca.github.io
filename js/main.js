import { PROFILE } from "./content.js?v=mx9pb5d5";
import { renderEmail, renderSidebar } from "./render/sidebar.js?v=mx9pb5d5";
import { pages, renderNav, renderPages } from "./render/site.js?v=mx9pb5d5";
const $ = (id) => {
    const el = document.getElementById(id);
    if (!el)
        throw new Error(`index.html is missing #${id}`);
    return el;
};
const sidebar = $("sidebar");
const nav = $("nav");
const content = $("content");
if (!content.querySelector("[data-page]")) {
    sidebar.innerHTML = renderSidebar(PROFILE);
    nav.innerHTML = renderNav();
    content.innerHTML = renderPages();
}
sidebar.querySelector(".links")?.insertAdjacentHTML("afterbegin", renderEmail(PROFILE));
const pageEls = [...content.querySelectorAll("[data-page]")];
function show() {
    const requested = location.hash.slice(1);
    const index = Math.max(0, pages.findIndex((p) => p.id === requested));
    const page = pages[index];
    if (!page)
        return;
    for (const el of pageEls)
        el.classList.toggle("active", el.dataset.page === page.id);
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
