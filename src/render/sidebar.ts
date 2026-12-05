import type { Profile, ProfileLink } from "../types.js";
import { esc, link } from "./html.js";
import { emailLink } from "./links.js";

const lines = (items: readonly string[]): string => items.map(esc).join("<br>");

const linkRow = (l: ProfileLink): string => `<dt>${esc(l.kind)}</dt><dd>${link(l)}</dd>`;

/** The sidebar without the email, so the address never appears in the pre-rendered HTML. Links without a URL are left out. */
export const renderSidebar = (p: Profile): string => `
  <div class="bar" aria-hidden="true"></div>
  <h1 class="name">${p.name.split(" ").map((word) => `<span>${esc(word)}</span>`).join(" ")}</h1>
  <img class="photo" src="${esc(p.photo)}" alt="${esc(p.name)}" width="480" height="480">
  <p class="affiliation">${lines(p.affiliation)}</p>
  <dl class="links">${p.links.filter((l) => l.url).map(linkRow).join("")}</dl>
  <p class="location">${lines(p.location)}</p>`;

/** The email row, added at the top of the sidebar links in the browser. Empty when no email is set. */
export const renderEmail = (p: Profile): string => {
  const email = emailLink(p.email);
  return email ? linkRow(email) : "";
};
