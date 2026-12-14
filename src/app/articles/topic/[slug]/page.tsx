import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleBrowser } from "@/components/ArticleBrowser";
import { JsonLd } from "@/components/JsonLd";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { articlePath, articles, topicPath, topics, type TopicSlug } from "@/content/articles";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return topics.map((t) => ({ slug: t.slug }));
}
const find = (slug: string) => topics.find((t) => t.slug === slug);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const t = find((await params).slug);
  if (!t) return {};
  return buildMetadata({ title: `${t.title}: Guides for Peptide Brands | Hard to Market`.replace(/^(.{0,58}).*\| Hard to Market$/, (m) => (m.length > 70 ? `${t.title} | Hard to Market` : m)), description: t.blurb, path: topicPath(t.slug), ogTitle: t.title });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const t = find((await params).slug);
  if (!t) notFound();
  const list = articles.filter((a) => a.topic === t.slug);
  const path = topicPath(t.slug);
  return (
    <>
      <JsonLd
        data={[
          webPageSchema(t.title, t.blurb, path, "CollectionPage"),
          breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Articles", path: "/articles" }, { name: t.name, path }]),
          { "@context": "https://schema.org", "@type": "ItemList", itemListElement: list.map((a, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(articlePath(a.slug)), name: a.title })) },
        ]}
      />
      <SiteNav path="/articles" />
      <main id="main">
        <section style={{ background: "#08090A", padding: "88px 0 72px" }}>
          <div className="wrap">
            <nav aria-label="Breadcrumb" className="crumbs" style={{ color: "#8B8F98" }}>
              <Link href="/" className="navlink">Home</Link><span aria-hidden="true">/</span><Link href="/articles" className="navlink">Articles</Link><span aria-hidden="true">/</span><span style={{ color: "#FFFFFF" }}>{t.name}</span>
            </nav>
            <h1 className="h1" style={{ margin: "24px 0 0", fontSize: 64, fontWeight: 600, lineHeight: 1.04, letterSpacing: "-0.035em", color: "#FFFFFF", maxWidth: 900 }}>{t.title}</h1>
            <p style={{ margin: "20px 0 0", fontSize: 19, lineHeight: 1.6, color: "#B9BCC3", maxWidth: 640 }}>{t.blurb}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 28 }}>
              {topics.map((o) => (
                <Link key={o.slug} href={topicPath(o.slug)} aria-current={o.slug === t.slug ? "page" : undefined} style={{ padding: "10px 16px", minHeight: 44, display: "inline-flex", alignItems: "center", borderRadius: 999, fontSize: 14, fontWeight: 600, textDecoration: "none", border: "1px solid #2A2C30", background: o.slug === t.slug ? "#E5141B" : "transparent", color: "#FFFFFF" }}>{o.name}</Link>
              ))}
            </div>
          </div>
        </section>
        <ArticleBrowser topic={t.slug as TopicSlug} featured={false} />
      </main>
      <SiteFooter />
    </>
  );
}
