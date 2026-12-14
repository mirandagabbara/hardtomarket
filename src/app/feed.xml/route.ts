import { articlePath, articles, topics } from "@/content/articles";
import { absoluteUrl, site } from "@/lib/site";

export const dynamic = "force-static";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function GET() {
  const items = [...articles].sort((a, b) => b.updated.localeCompare(a.updated));
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>Hard to Market guides</title>
<link>${absoluteUrl("/articles")}</link>
<atom:link href="${absoluteUrl("/feed.xml")}" rel="self" type="application/rss+xml" />
<description>${esc("Plain-English guides to advertising, email, SMS, affiliates and compliance for research peptide brands.")}</description>
<language>en-us</language>
<lastBuildDate>${new Date(items[0].updated + "T12:00:00Z").toUTCString()}</lastBuildDate>
${items.map((a) => `<item>
<title>${esc(a.title)}</title>
<link>${absoluteUrl(articlePath(a.slug))}</link>
<guid isPermaLink="true">${absoluteUrl(articlePath(a.slug))}</guid>
<description>${esc(a.description)}</description>
<category>${esc(topics.find((t) => t.slug === a.topic)?.name ?? "Guides")}</category>
<pubDate>${new Date(a.published + "T12:00:00Z").toUTCString()}</pubDate>
<author>${site.email} (Hard to Market)</author>
</item>`).join("\n")}
</channel>
</rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
