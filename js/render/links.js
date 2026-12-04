const emailLinks = ({ user, domain }) => {
    if (!user || !domain)
        return [];
    const address = [user, domain].join("@");
    return [{ kind: "Email", label: address, url: `mailto:${address}` }];
};
export const profileLinks = (p) => [...emailLinks(p.email), ...p.links].filter((l) => l.url);
