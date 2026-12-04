import type { Profile, ProfileLink } from "../types.js";

/** The email link, assembled at runtime from its two halves (see Profile.email). Empty when not set. */
const emailLinks = ({ user, domain }: Profile["email"]): ProfileLink[] => {
  if (!user || !domain) return [];
  const address = [user, domain].join("@");
  return [{ kind: "Email", label: address, url: `mailto:${address}` }];
};

/** Email first, then the other links; any without a URL are left out. */
export const profileLinks = (p: Profile): ProfileLink[] => [...emailLinks(p.email), ...p.links].filter((l) => l.url);
