import type { Profile } from "../types.js";
import { esc, link } from "./html.js";
import { profileLinks } from "./links.js";

const lines = (items: readonly string[]): string => items.map(esc).join("<br>");

export const renderSidebar = (p: Profile): string => `
  <div class="bar" aria-hidden="true"></div>
  <h1 class="name">${p.name.split(" ").map((word) => `<span>${esc(word)}</span>`).join(" ")}</h1>
  <img class="photo" src="${esc(p.photo)}" alt="${esc(p.name)}" width="480" height="480">
  <p class="affiliation">${lines(p.affiliation)}</p>
  <dl class="links">${profileLinks(p).map((l) => `<dt>${esc(l.kind)}</dt><dd>${link(l)}</dd>`).join("")}</dl>
  <p class="location">${lines(p.location)}</p>`;
