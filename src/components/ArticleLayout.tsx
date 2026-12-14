import Link from "next/link";
import { SiteNav } from "./SiteNav";
import { SiteFooter } from "./SiteFooter";
import { JsonLd } from "./JsonLd";
import { RichText, plain } from "./RichText";
import { ArticleCard } from "./ArticleCard";
import { articlePath, articles, getArticle, topicOf, topicPath, type Article } from "@/content/articles";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site";
import { ogImageUrl } from "@/lib/seo";

const niceDate = (d: string) => new Date(d + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export function ArticleLayout({ a }: { a: Article }) {
  const topic = topicOf(a);
  const path = articlePath(a.slug);
  const crumbs = [{ name: "Home", path: "/" }, { name: "Articles", path: "/articles" }, { name: topic.name, path: topicPath(topic.slug) }, { name: a.title, path }];
  const toc = [...a.sections.map((s) => ({ id: s.id, label: s.heading })), ...(a.faqs.length ? [{ id: "faq", label: "Questions" }] : [])];
  const related = a.related.map(getArticle).filter((x): x is Article => Boolean(x));
  const more = articles.filter((x) => x.topic === a.topic && x.slug !== a.slug && !a.related.includes(x.slug));
  const words = [a.answer, a.intro, ...a.sections.map((s) => s.body)].join(" ").split(/\s+/).length;
  const schema: Record<string, unknown>[] = [
    breadcrumbSchema(crumbs),
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": absoluteUrl(`${path}#article`),
      headline: a.title,
      description: a.description,
      url: absoluteUrl(path),
      mainEntityOfPage: absoluteUrl(path),
      datePublished: a.published,
      dateModified: a.updated,
      author: { "@type": "Organization", "@id": absoluteUrl("/#organization"), name: "Hard to Market", url: absoluteUrl("/") },
      publisher: { "@id": absoluteUrl("/#organization") },
      image: ogImageUrl(a.title, path),
      inLanguage: "en-US",
      articleSection: topic.title,
      wordCount: words,
      abstract: a.answer,
      isPartOf: { "@id": absoluteUrl("/#website") },
    },
  ];
  if (a.faqs.length) schema.push(faqSchema(a.faqs));

  return (
    <div className="article-page">
      <SiteNav path="/articles" />
      <main id="main">
        <JsonLd data={schema} />
        <article>
          <div className="wrap" style={{ paddingTop: 72 }}>
            <nav aria-label="Breadcrumb" className="crumbs">
              <Link href="/">Home</Link><span aria-hidden="true">/</span>
              <Link href="/articles">Articles</Link><span aria-hidden="true">/</span>
              <Link href={topicPath(topic.slug)} className="crumbs-here">{topic.name}</Link>
            </nav>
            <div style={{ maxWidth: 880, marginTop: 32 }}>
              <h1 className="h1 article-h1">{a.title}</h1>
              <div className="byline">
                <div>By the Hard to Market team</div>
                <div>Updated <time dateTime={a.updated}>{niceDate(a.updated)}</time></div>
                <div>{a.mins} min read</div>
              </div>
            </div>

            <div className="answer">
              <h2>The short answer</h2>
              <p>{a.answer}</p>
            </div>

            <div className="cols article-grid">
              <aside className="toc">
                <div className="toc-title">On this page</div>
                <ol>{toc.map((t) => <li key={t.id}><a href={`#${t.id}`}>{t.label}</a></li>)}</ol>
              </aside>

              <div className="prose">
                <details className="toc-mobile">
                  <summary>On this page <span className="plus" aria-hidden="true">+</span></summary>
                  <ol>{toc.map((t) => <li key={t.id}><a href={`#${t.id}`}>{t.label}</a></li>)}</ol>
                </details>
                {a.intro ? <RichText body={a.intro} /> : null}
                {a.sections.map((s) => (
                  <section key={s.id} aria-labelledby={s.id}>
                    <h2 id={s.id}>{s.heading}</h2>
                    <RichText body={s.body} />
                  </section>
                ))}

                {a.faqs.length ? (
                  <section aria-labelledby="faq">
                    <h2 id="faq">Questions</h2>
                    <div>
                      {a.faqs.map((f) => (
                        <div key={f.q} className="faq-item">
                          <h3>{f.q}</h3>
                          <p>{plain(f.a)}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                ) : null}

                <div className="article-cta">
                  <div className="article-cta-title">Want us to run it?</div>
                  <p>We handle paid ads, email, SMS and affiliate programs for research peptide brands, and we review your store before the first call.</p>
                  <Link href="/book-a-call" className="btn btn-red article-cta-btn">Book a free strategy call</Link>
                </div>

                <p className="disclaimer">Written by the Hard to Market team. This is general marketing information, not legal or regulatory advice. Platform policies change, so check the current rules and talk to a lawyer about your products and markets.</p>
              </div>
            </div>
          </div>
        </article>

        <section className="keep-reading">
          <div className="wrap">
            <h2>Keep reading</h2>
            <div className="cols keep-grid">{related.map((r) => <ArticleCard key={r.slug} a={r} />)}</div>
            {more.length ? (
              <div className="more-topic">
                <h3>More on {topic.name.toLowerCase()}</h3>
                <ul>{more.map((m) => <li key={m.slug}><Link href={articlePath(m.slug)}>{m.title}</Link></li>)}</ul>
              </div>
            ) : null}
            <p className="more-links"><Link href={topicPath(topic.slug)}>All {topic.name.toLowerCase()} guides</Link> · <Link href="/articles">All articles</Link> · <Link href="/glossary">Glossary</Link></p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
