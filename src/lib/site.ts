const rawUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://hardtomarket.com";

export const site = {
  name: "Hard to Market",
  url: new URL(rawUrl).origin,
  description:
    "Marketing agency for RUO peptide brands and other high-risk categories: paid ads, 30+ email flows, consent-first SMS and tracked affiliate programs.",
  email: "team@hardtomarket.com",
  calendly: "https://calendly.com/team-hardtomarket/30min",
  // Add profile URLs here as they go live (LinkedIn, X, etc.). Used in Organization schema.
  sameAs: [] as string[],
  // Index production only. Preview deployments stay out of search.
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING
    ? process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true"
    : process.env.VERCEL_ENV ? process.env.VERCEL_ENV === "production" : true,
};

export function absoluteUrl(path: string) {
  return new URL(path, `${site.url}/`).toString();
}
