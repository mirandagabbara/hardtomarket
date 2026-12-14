import { articlePath, articles } from "@/content/articles";
import { pageSummaries } from "@/content/pages";
import { absoluteUrl, site } from "@/lib/site";

export const dynamic = "force-static";
const plain = (s: string) => s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, t, u) => `${t} (${u.startsWith("/") ? absoluteUrl(u) : u})`);

export function GET() {
  const out: string[] = [
    `# ${site.name}: full guide text`,
    "",
    `> ${site.description} Contact: ${site.email}.`,
    "",
    "## What we do",
    ...pageSummaries.map((p) => `- ${p.name} (${absoluteUrl(p.path)}): ${p.text}`),
    "",
  ];
  for (const a of articles) {
    out.push(`---`, "", `# ${a.title}`, "", `URL: ${absoluteUrl(articlePath(a.slug))}`, `Updated: ${a.updated}`, "", `Short answer: ${a.answer}`, "");
    if (a.intro) out.push(plain(a.intro), "");
    for (const s of a.sections) out.push(`## ${s.heading}`, "", plain(s.body), "");
    if (a.faqs.length) {
      out.push("## Questions", "");
      for (const f of a.faqs) out.push(`### ${f.q}`, "", f.a, "");
    }
  }
  return new Response(out.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
