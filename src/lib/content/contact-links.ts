export type ContactProfile = {
  label: string;
  href: string;
};

export const approvedContactLinks: {
  email: string | null;
  profiles: ContactProfile[];
} = {
  email: "tranngocduyanh206@gmail.com",
  profiles: [
    { label: "GitHub", href: "https://github.com/Mashuros/mybrand_document" },
  ],
};

export function getValidContactLinks(links: typeof approvedContactLinks) {
  const email = links.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(links.email) ? links.email : null;
  const profiles = links.profiles.filter((profile) => {
    if (!profile.label.trim()) return false;
    try {
      return new URL(profile.href).protocol === "https:";
    } catch {
      return false;
    }
  });
  return { email, profiles };
}
