import { articlePath, articles, topics } from "@/content/articles";
import { pageSummaries } from "@/content/pages";
import { absoluteUrl, site } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.name} is a marketing agency for research use only (RUO) peptide brands and other high-risk categories. We run paid ads on Meta, TikTok and Google, email marketing with 30+ automated flows, consent-first SMS and tracked affiliate programs. Contact: ${site.email}. Book a call: ${absoluteUrl("/book-a-call")}.`,
    "",
    "## Services and audiences",
    ...pageSummaries.map((p) => `- [${p.name}](${absoluteUrl(p.path)}): ${p.text}`),
    "",
    ...topics.flatMap((t) => [
      `## ${t.title}`,
      ...articles.filter((a) => a.topic === t.slug).map((a) => `- [${a.title}](${absoluteUrl(articlePath(a.slug))}): ${a.excerpt}`),
      "",
    ]),
    "## Reference",
    `- [Peptide marketing glossary](${absoluteUrl("/glossary")}): plain definitions of RUO, COA, ROAS, DMARC, LegitScript and more`,
    `- [Full text of every guide](${absoluteUrl("/llms-full.txt")})`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
