export const emailLink = ({ user, domain }) => {
    if (!user || !domain)
        return undefined;
    const address = [user, domain].join("@");
    return { kind: "Email", label: address, url: `mailto:${address}` };
};
