// Entry point. The build pre-renders the sidebar, nav and every page into index.html; this adds the email
// and shows the page named by the URL hash (#experience …). When index.html hasn't been pre-rendered
// (the dev server serves public/index.html as-is), it renders everything here first.
import { PROFILE } from "./content.js";
import { renderEmail, renderSidebar } from "./render/sidebar.js";
import { pages, renderNav, renderPages } from "./render/site.js";

const $ = (id: string): HTMLElement => {
  const el = document.getElementById(id);
  if (!el) throw new Error(`index.html is missing #${id}`);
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

const pageEls = [...content.querySelectorAll<HTMLElement>("[data-page]")];

function show(): void {
  const requested = location.hash.slice(1);
  const index = Math.max(0, pages.findIndex((p) => p.id === requested));
  const page = pages[index];
  if (!page) return;

  for (const el of pageEls) el.classList.toggle("active", el.dataset.page === page.id);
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
