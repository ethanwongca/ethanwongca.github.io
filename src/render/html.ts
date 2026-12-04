// Small helpers shared by every renderer. All text from content.ts passes through esc().
import type { Link, RichText, Tone } from "../types.js";

const ENTITIES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

export const esc = (s: string): string => s.replace(/[&<>"']/g, (c) => ENTITIES[c] ?? c);

const isExternal = (url: string): boolean => /^https?:/.test(url);

const classes = (...names: ReadonlyArray<string | undefined>): string => {
  const list = names.filter(Boolean).join(" ");
  return list ? ` class="${list}"` : "";
};

const toneClass = (tone: Tone | undefined): string | undefined => (tone ? `tone-${tone}` : undefined);

export const link = ({ label, url, tone }: Link, className?: string): string =>
  `<a href="${esc(url)}"${classes(className, toneClass(tone))}${isExternal(url) ? ' target="_blank" rel="noopener"' : ""}>${esc(label)}</a>`;

/** A link when there's a URL, plain text otherwise. */
export const maybeLink = (label: string, url: string | undefined, className?: string, tone?: Tone): string =>
  url ? link(tone ? { label, url, tone } : { label, url }, className) : `<span${classes(className, toneClass(tone))}>${esc(label)}</span>`;

const richPart = (part: RichText[number]): string => {
  if (typeof part === "string") return esc(part);
  if ("highlight" in part) return `<span${classes(toneClass(part.tone))}>${esc(part.highlight)}</span>`;
  return link(part);
};

export const rich = (text: RichText): string => text.map(richPart).join("");
