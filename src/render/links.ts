import type { Profile, ProfileLink } from "../types.js";

/** The email link, assembled at runtime from its two halves (see Profile.email). Undefined when not set. */
export const emailLink = ({ user, domain }: Profile["email"]): ProfileLink | undefined => {
  if (!user || !domain) return undefined;
  const address = [user, domain].join("@");
  return { kind: "Email", label: address, url: `mailto:${address}` };
};
