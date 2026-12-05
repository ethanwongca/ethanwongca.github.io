// Everything the site says lives in this file. Edit it, run `npm run build`, and every page updates.
// Search for "TODO" to find the placeholders. Empty lists hide their section; an empty page hides its tab.
import type { Entry, Highlight, Link, NewsItem, Page, Profile, Publication } from "./types.js";

export const PROFILE: Profile = {
  name: "Ethan Parker Wong",
  affiliation: ["MSc Computer Science", "University of Toronto"],
  email: { user: "ewong", domain: "cs.toronto.edu" }, // split in two so scrapers can't read the address from the source
  links: [
    { kind: "Scholar", label: "Google Scholar", url: "https://scholar.google.com/citations?user=6uV1dXIAAAAJ&hl=en" },
    { kind: "Code", label: "GitHub", url: "https://github.com/ethanwongca" },
    { kind: "Social", label: "LinkedIn", url: "https://www.linkedin.com/in/ethanwongca/" },
  ],
  location: ["43.7° N, 79.4° W", "Toronto, Canada"],
  photo: "headshot.jpg",
};

// Shared links, so a URL is written once.
const L = {
  yangXu: { label: "Dr. Yang Xu", url: "https://www.cs.toronto.edu/~yangxu/index.html", tone: "pink" },
  jianZhu: { label: "Dr. Jian Zhu", url: "https://lingjzhu.github.io/", tone: "pink" },
  cristinaConati: { label: "Dr. Cristina Conati", url: "https://www.cs.ubc.ca/people/cristina-conati", tone: "pink" },
  vector: { label: "Vector Institute", url: "https://vectorinstitute.ai/", tone: "pink" },
  ea: { label: "Electronic Arts", url: "https://www.ea.com/en-ca/careers/teams/technology", tone: "ea" },
  amazon: { label: "Amazon", url: "https://www.amazon.science/tag/supply-chain-optimization-technologies", tone: "amazon" },
  un: { label: "United Nations", url: "https://unite.un.org/en", tone: "un" },
} satisfies Record<string, Link>;

// Coloured text without a link: pink for people and institutions.
const pink = (text: string): Highlight => ({ highlight: text, tone: "pink" });
// Coloured text in a link's own tone (its brand colour), without the link.
const brand = ({ label, tone }: Link): Highlight => ({ highlight: label, tone: tone ?? "blue" });

const ABOUT = [
  [
    "I'm an MSc student in Computer Science at the ", pink("University of Toronto"), ", advised by ", L.yangXu,
    ", and a Faculty Affiliate Researcher at the ", L.vector,
    ". I do research in cultural NLP and cognitive science.",
  ],
  [
    "Before Toronto, I did my BSc at ", pink("UBC"), ", where I worked with ", L.jianZhu,
    " on NLP, mechanistic interpretability, and multimodal LLMs, and with ", L.cristinaConati,
    " on eye-tracking and human-AI interaction.",
  ],
  [
    "I've also spent summers in industry: building AI agents at ", brand(L.ea),
    ", visualizing ML forecasts at ", brand(L.amazon),
    ", and exploring generative AI at the ", brand(L.un), ".",
  ],
];

// Newest first.
const NEWS: NewsItem[] = [
  // TODO: add when the paper is accepted, e.g. { when: "May 2027", text: ["Paper accepted at ACL 2027."] },
  { when: "Sep 2026", text: ["Started my MSc at UofT with Dr. Yang Xu."] },
  { when: "May 2026", text: ["Joined Electronic Arts as an AI Engineer Intern."] },
  { when: "May 2026", text: ["Graduated from UBC with a BSc in Computer Science."] },
  { when: "May 2025", text: ["Joined Amazon as a Business Intelligence Engineer Intern."] },
];

const PUBLICATIONS: Publication[] = [
  // TODO: add the ACL paper here. While this list is empty the Papers section says "Coming soon."
  // {
  //   title: "Paper title",
  //   authors: [PROFILE.name, "Co-author"],
  //   venue: "ACL 2027",
  //   links: [{ label: "PDF", url: "…" }, { label: "Code", url: "…" }],
  // },
];

const TALKS: Entry[] = [
  // TODO: e.g. { when: "2027", title: "Talk or poster title", org: "Venue / workshop", url: "…" },
];

const INDUSTRY: Entry[] = [
  { when: "2026", title: "AI Engineer Intern", org: L.ea.label, url: L.ea.url, tone: L.ea.tone,
    summary: "GameKit Next · Worked on AI agents and AI governance." },
  { when: "2025", title: "Business Intelligence Engineer Intern", org: L.amazon.label, url: L.amazon.url, tone: L.amazon.tone,
    summary: "SCOT Forecasting · Visualized ML outputs, built databases and did full-stack development." },
  { when: "2024", title: "AI Fellow", org: L.un.label, url: L.un.url, tone: L.un.tone,
    summary: "UN-OICT Innovation Unit · Analyzed open-source generative AI and built AI applications." },
];

const RESEARCH: Entry[] = [
  { when: "Now", title: "Faculty Affiliate Researcher", org: L.vector.label, url: L.vector.url },
  { when: "2026 – Now", title: "Research Assistant", org: "Cognitive Lexicon Lab, UofT", url: L.yangXu.url,
    summary: "Culture and language in LLMs, with Dr. Yang Xu." },
  { when: "2024 – 2026", title: "Research Assistant", org: "SLIME-Lab, UBC", url: L.jianZhu.url,
    summary: "NLP, interpretability and speech research, under Dr. Jian Zhu." },
  { when: "2025", title: "Research Assistant", org: "Human-AI Interaction Lab, UBC", url: "https://www.cs.ubc.ca/cs-research/lci/research-groups/human-ai-interaction/",
    summary: "Eye-tracking and human-AI interaction, under Dr. Cristina Conati." },
  { when: "2023", title: "CS Research Mentorship Scholar", org: "Google CSRMP", url: "https://research.google/programs-and-events/past-programs/csrmp/", tone: "blue" },
];

// Newest first, all at the University of Toronto (shown once, under the Teaching heading).
const TEACHING: Entry[] = [
  { when: "Winter 2027", title: "CSC2611: Computational Models of Semantic Change", org: "Teaching Assistant" },
  { when: "Winter 2027", title: "CSC384: Introduction to Artificial Intelligence", org: "Teaching Assistant" },
  { when: "Fall 2026", title: "CSC110: Foundations of Computer Science I", org: "Teaching Assistant" },
];

const EDUCATION: Entry[] = [
  { when: "2026 – Now", title: "MSc Computer Science", org: "University of Toronto", url: "https://web.cs.toronto.edu/",
    summary: "Culture and multimodal LLMs, advised by Dr. Yang Xu." },
  { when: "2024 – 2026", title: "BSc Computer Science", org: "University of British Columbia", url: "https://www.cs.ubc.ca/",
    summary: "Graduated with Honours · GPA 4.33 / 4.33." },
  { when: "2022 – 2024", title: "BSc Computer Science (transferred to UBC)", org: "McGill University", url: "https://www.cs.mcgill.ca/",
    summary: "GPA 3.94 / 4.00." },
];

// Tabs, in nav order. Numbers (01, 1.0, 1.1 …) are generated from this order.
export const PAGES: Page[] = [
  { id: "profile", label: "Profile", sections: [
    { title: "About", kind: "text", paragraphs: ABOUT },
    { title: "News", kind: "news", items: NEWS },
  ] },
  { id: "experience", label: "Experience", sections: [
    { title: "Industry", kind: "entries", items: INDUSTRY, tone: "blue" },
    { title: "Research", kind: "entries", items: RESEARCH, tone: "pink" },
    { title: "Teaching", subtitle: "University of Toronto", kind: "entries", items: TEACHING },
    { title: "Education", kind: "entries", items: EDUCATION, tone: "pink" },
  ] },
  { id: "publications", label: "Publications", sections: [
    { title: "Papers", kind: "publications", items: PUBLICATIONS, whenEmpty: "Coming soon." },
    { title: "Talks & posters", kind: "entries", items: TALKS },
  ] },
];
