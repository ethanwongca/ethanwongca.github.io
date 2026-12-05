// The shape of everything the site can show. content.ts fills these in; render/ turns them into HTML.

/** Accent colours for highlighted text: blue for industry, pink for people and institutions,
 *  and brand colours for specific companies. */
export type Tone = "blue" | "pink" | "amazon" | "un" | "ea";

export interface Link {
  label: string;
  url: string;
  tone?: Tone;
}

/** Coloured text without a link. */
export interface Highlight {
  highlight: string;
  tone: Tone;
}

/** Text with optional inline links and highlights, e.g. ["Advised by ", { label: "Dr. Yang Xu", url: "…" }, "."] */
export type RichText = ReadonlyArray<string | Link | Highlight>;

/** One line of experience, education or teaching. */
export interface Entry {
  when: string;
  title: string;
  org: string;
  url?: string;
  summary?: string;
  /** Overrides the section's colour for this organisation, e.g. a company listed under Research. */
  tone?: Tone;
}

export interface NewsItem {
  when: string;
  text: RichText;
}

export interface Publication {
  title: string;
  /** Write your own name exactly as `PROFILE.name` and it is shown in bold. */
  authors: readonly string[];
  /** e.g. "ACL 2027", or "In preparation · ACL" while it's under way. */
  venue: string;
  links?: readonly Link[];
}

interface SectionBase {
  title: string;
  /** A line under the heading, above the items, e.g. the university for a list of courses. */
  subtitle?: string;
  /** Colours the organisation names in this section, matching the About text. */
  tone?: Tone;
  /** Shown when the section has nothing in it (e.g. "Coming soon."). Without it, an empty section is hidden. */
  whenEmpty?: string;
}

/** A section is one numbered block (1.0 About, 2.1 Research, …). */
export type Section = SectionBase & (
  | { kind: "text"; paragraphs: readonly RichText[] }
  | { kind: "news"; items: readonly NewsItem[] }
  | { kind: "entries"; items: readonly Entry[] }
  | { kind: "publications"; items: readonly Publication[] }
);

/** A tab in the top nav. A page whose sections are all empty is left out of the nav. */
export interface Page {
  id: string;
  label: string;
  sections: readonly Section[];
}

/** A link with a small label in front of it, e.g. SCHOLAR → Google Scholar. */
export type ProfileLink = Link & { kind: string };

export interface Profile {
  name: string;
  /** Lines under the photo in the sidebar. */
  affiliation: readonly string[];
  /**
   * Split in two so the full address never appears as one string in the page source, which keeps
   * simple scrapers from harvesting it. Leave either part empty to hide it.
   */
  email: { user: string; domain: string };
  /** Sidebar links; one with an empty url is hidden. */
  links: readonly ProfileLink[];
  /** Small print at the bottom of the sidebar. */
  location: readonly string[];
  photo: string;
}
