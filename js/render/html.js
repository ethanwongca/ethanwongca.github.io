const ENTITIES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export const esc = (s) => s.replace(/[&<>"']/g, (c) => ENTITIES[c] ?? c);
const isExternal = (url) => /^https?:/.test(url);
const classes = (...names) => {
    const list = names.filter(Boolean).join(" ");
    return list ? ` class="${list}"` : "";
};
const toneClass = (tone) => (tone ? `tone-${tone}` : undefined);
export const link = ({ label, url, tone }, className) => `<a href="${esc(url)}"${classes(className, toneClass(tone))}${isExternal(url) ? ' target="_blank" rel="noopener"' : ""}>${esc(label)}</a>`;
export const maybeLink = (label, url, className, tone) => url ? link(tone ? { label, url, tone } : { label, url }, className) : `<span${classes(className, toneClass(tone))}>${esc(label)}</span>`;
const richPart = (part) => {
    if (typeof part === "string")
        return esc(part);
    if ("highlight" in part)
        return `<span${classes(toneClass(part.tone))}>${esc(part.highlight)}</span>`;
    return link(part);
};
export const rich = (text) => text.map(richPart).join("");
