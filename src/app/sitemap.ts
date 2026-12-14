import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { articlePath, articles, topicPath, topics } from "@/content/articles";

// Real content-change dates. Update a page's date only when its content meaningfully changes.
const LAUNCH = "2026-12-14";

export default function sitemap(): MetadataRoute.Sitemap {
  const latest = articles.map((a) => a.updated).sort().at(-1) ?? LAUNCH;
  const paths: { path: string; priority: number; updated: string }[] = [
    { path: "/", priority: 1, updated: LAUNCH },
    { path: "/services", priority: 0.9, updated: LAUNCH },
    { path: "/services/peptide-ads", priority: 0.9, updated: LAUNCH },
    { path: "/services/email-marketing", priority: 0.9, updated: LAUNCH },
    { path: "/services/sms-marketing", priority: 0.9, updated: LAUNCH },
    { path: "/services/affiliate-programs", priority: 0.9, updated: LAUNCH },
    { path: "/who-we-help/ruo-brands", priority: 0.8, updated: LAUNCH },
    { path: "/who-we-help/suppliers", priority: 0.8, updated: LAUNCH },
    { path: "/who-we-help/affiliates", priority: 0.8, updated: LAUNCH },
    { path: "/who-we-help/telehealth", priority: 0.8, updated: LAUNCH },
    { path: "/results", priority: 0.8, updated: LAUNCH },
    { path: "/book-a-call", priority: 0.8, updated: LAUNCH },
    { path: "/articles", priority: 0.8, updated: latest },
    ...topics.map((t) => ({ path: topicPath(t.slug), priority: 0.6, updated: latest })),
    ...articles.map((a) => ({ path: articlePath(a.slug), priority: 0.7, updated: a.updated })),
    { path: "/glossary", priority: 0.6, updated: LAUNCH },
    { path: "/privacy", priority: 0.2, updated: LAUNCH },
    { path: "/terms", priority: 0.2, updated: LAUNCH },
    { path: "/sms-terms", priority: 0.2, updated: LAUNCH },
  ];
  return paths.map(({ path, priority, updated }) => ({ url: absoluteUrl(path), lastModified: new Date(updated + "T12:00:00Z"), priority }));
}
