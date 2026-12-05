import { esc, link } from "./html.js?v=mx9pb5d5";
import { emailLink } from "./links.js?v=mx9pb5d5";
const lines = (items) => items.map(esc).join("<br>");
const linkRow = (l) => `<dt>${esc(l.kind)}</dt><dd>${link(l)}</dd>`;
export const renderSidebar = (p) => `
  <div class="bar" aria-hidden="true"></div>
  <h1 class="name">${p.name.split(" ").map((word) => `<span>${esc(word)}</span>`).join(" ")}</h1>
  <img class="photo" src="${esc(p.photo)}" alt="${esc(p.name)}" width="480" height="480">
  <p class="affiliation">${lines(p.affiliation)}</p>
  <dl class="links">${p.links.filter((l) => l.url).map(linkRow).join("")}</dl>
  <p class="location">${lines(p.location)}</p>`;
export const renderEmail = (p) => {
    const email = emailLink(p.email);
    return email ? linkRow(email) : "";
};
