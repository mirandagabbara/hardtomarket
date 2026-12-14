import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const disallow = ["/api/"];

export default function robots(): MetadataRoute.Robots {
  if (!site.allowIndexing) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    rules: [
      // Search engines and AI search/answer crawlers: welcome everywhere except the API.
      { userAgent: ["Googlebot", "Bingbot", "Applebot", "DuckDuckBot", "OAI-SearchBot", "ChatGPT-User", "GPTBot", "PerplexityBot", "Perplexity-User", "Claude-SearchBot", "Claude-User", "ClaudeBot", "Google-Extended", "Applebot-Extended"], allow: "/", disallow },
      { userAgent: "*", allow: "/", disallow },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
