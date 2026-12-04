// Turns a Page's sections into HTML. One renderer per Section kind; layout (date column + body) is shared.
import { PROFILE } from "../content.js";
import type { Entry, NewsItem, Page, Publication, Section, Tone } from "../types.js";
import { esc, link, maybeLink, rich } from "./html.js";

/** The shared two-column row: a small mono label on the left, the content on the right. */
const row = (label: string, body: string): string =>
  `<div class="row"><span class="row-label">${esc(label)}</span><div class="row-body">${body}</div></div>`;

const entry = (e: Entry, sectionTone?: Tone): string =>
  row(e.when, `<div><b>${esc(e.title)}</b> · ${maybeLink(e.org, e.url, "org", e.tone ?? sectionTone)}</div>` +
    (e.summary ? `<p class="summary">${esc(e.summary)}</p>` : ""));

const news = (n: NewsItem): string => row(n.when, rich(n.text));

const authors = (names: readonly string[]): string =>
  names.map((n) => (n === PROFILE.name ? `<b>${esc(n)}</b>` : esc(n))).join(", ");

const publication = (p: Publication, i: number): string =>
  row(`[${i + 1}]`,
    `<div class="pub-title">${esc(p.title)}</div>` +
    `<div class="pub-authors">${authors(p.authors)}</div>` +
    `<div class="pub-meta"><span class="chip">${esc(p.venue)}</span>${(p.links ?? []).map((l) => link(l)).join("")}</div>`);

/** What a section lists; it counts as empty when this is empty. */
const contents = (s: Section): readonly unknown[] => (s.kind === "text" ? s.paragraphs : s.items);

export const isEmpty = (s: Section): boolean => contents(s).length === 0;
export const isShown = (s: Section): boolean => !isEmpty(s) || Boolean(s.whenEmpty);

const body = (s: Section): string => {
  if (isEmpty(s)) return `<p class="prose muted">${esc(s.whenEmpty ?? "")}</p>`;
  switch (s.kind) {
    case "text": return s.paragraphs.map((p) => `<p class="prose">${rich(p)}</p>`).join("");
    case "news": return s.items.map(news).join("");
    case "entries": return s.items.map((e) => entry(e, s.tone)).join("");
    case "publications": return s.items.map(publication).join("");
  }
};

/** Sections numbered "<page>.<index>", e.g. 2.0, 2.1. Hidden sections don't use up a number. */
export const renderPage = (page: Page, pageNumber: number): string =>
  page.sections
    .filter(isShown)
    .map((s, i) =>
      `<section class="sec"><header class="sec-head"><span class="num">${pageNumber}.${i}</span><h2>${esc(s.title)}</h2></header>` +
      (s.subtitle ? `<p class="sec-sub">${esc(s.subtitle)}</p>` : "") +
      `${body(s)}</section>`)
    .join("");
