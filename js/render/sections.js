import { PROFILE } from "../content.js?v=mx8i39hx";
import { esc, link, maybeLink, rich } from "./html.js?v=mx8i39hx";
const row = (label, body) => `<div class="row"><span class="row-label">${esc(label)}</span><div class="row-body">${body}</div></div>`;
const entry = (e, sectionTone) => row(e.when, `<div><b>${esc(e.title)}</b> · ${maybeLink(e.org, e.url, "org", e.tone ?? sectionTone)}</div>` +
    (e.summary ? `<p class="summary">${esc(e.summary)}</p>` : ""));
const news = (n) => row(n.when, rich(n.text));
const authors = (names) => names.map((n) => (n === PROFILE.name ? `<b>${esc(n)}</b>` : esc(n))).join(", ");
const publication = (p, i) => row(`[${i + 1}]`, `<div class="pub-title">${esc(p.title)}</div>` +
    `<div class="pub-authors">${authors(p.authors)}</div>` +
    `<div class="pub-meta"><span class="chip">${esc(p.venue)}</span>${(p.links ?? []).map((l) => link(l)).join("")}</div>`);
const contents = (s) => (s.kind === "text" ? s.paragraphs : s.items);
export const isEmpty = (s) => contents(s).length === 0;
export const isShown = (s) => !isEmpty(s) || Boolean(s.whenEmpty);
const body = (s) => {
    if (isEmpty(s))
        return `<p class="prose muted">${esc(s.whenEmpty ?? "")}</p>`;
    switch (s.kind) {
        case "text": return s.paragraphs.map((p) => `<p class="prose">${rich(p)}</p>`).join("");
        case "news": return s.items.map(news).join("");
        case "entries": return s.items.map((e) => entry(e, s.tone)).join("");
        case "publications": return s.items.map(publication).join("");
    }
};
export const renderPage = (page, pageNumber) => page.sections
    .filter(isShown)
    .map((s, i) => `<section class="sec"><header class="sec-head"><span class="num">${pageNumber}.${i}</span><h2>${esc(s.title)}</h2></header>` +
    (s.subtitle ? `<p class="sec-sub">${esc(s.subtitle)}</p>` : "") +
    `${body(s)}</section>`)
    .join("");
