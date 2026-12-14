"use client";
import Link from "next/link";
import { useState } from "react";
import type { TopicSlug } from "@/content/articles";

export type ArticleSummary = { slug: string; topic: TopicSlug; title: string; excerpt: string; mins: number; featured: boolean; updated: string };
const articlePath = (slug: string) => `/articles/${slug}`;
const topics: { slug: TopicSlug; name: string }[] = [
  { slug: "paid-ads", name: "Paid ads" },
  { slug: "email-and-sms", name: "Email and SMS" },
  { slug: "affiliate", name: "Affiliate" },
  { slug: "compliance", name: "Compliance" },
  { slug: "telehealth", name: "Telehealth" },
];

const niceDate = (d: string) => new Date(d + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

/** Featured guide + filterable list of every article. Rendered on the server first, so every link is in the HTML. */
export function ArticleBrowserClient({ articles, topic: fixed, featured = true }: { articles: ArticleSummary[]; topic?: TopicSlug; featured?: boolean }) {
  const [topic, setTopic] = useState<TopicSlug | "all">(fixed ?? "all");
  const feat = articles.find((a) => a.featured)!;
  const list = articles.filter((a) => (fixed ? a.topic === fixed : !(featured && a.featured)) && (topic === "all" || a.topic === topic));
  const topicName = (slug: string) => topics.find((t) => t.slug === slug)?.name ?? "";

  return (
    <section className="ab" aria-label="Articles">
      <div className="wrap">
        {featured && !fixed ? (
          <Link href={articlePath(feat.slug)} className="cols ab-feat">
            <div aria-hidden="true" className="ab-feat-art">
              <div style={{ display: "flex", gap: 8 }}><span style={{ width: 56, height: 8, background: "#E5141B" }} /><span style={{ width: 120, height: 8, background: "#24262A" }} /><span style={{ width: 32, height: 8, background: "#24262A" }} /></div>
              <div className="ab-feat-type">Paid ads <span style={{ background: "#E5141B", color: "#E5141B" }}>rejected</span><br />for peptides</div>
            </div>
            <div>
              <div className="ab-kicker">Featured guide in {topicName(feat.topic)}</div>
              <h2 className="ab-feat-title">{feat.title}</h2>
              <p className="ab-feat-ex">{feat.excerpt}</p>
              <div className="ab-meta">Updated {niceDate(feat.updated)} <span aria-hidden="true" style={{ margin: "0 6px" }}>/</span> {feat.mins} min read</div>
            </div>
          </Link>
        ) : null}

        <div className="ab-bar" style={fixed ? { marginTop: 0 } : undefined}>
          <h2 className="ab-h">{fixed ? `${list.length} guides` : "All articles"}</h2>
          {!fixed ? (
            <div role="group" aria-label="Filter by topic" className="ab-chips">
              {[{ slug: "all", name: "All" }, ...topics].map((t) => (
                <button key={t.slug} type="button" aria-pressed={topic === t.slug} className={topic === t.slug ? "ab-chip on" : "ab-chip"} onClick={() => setTopic(t.slug as TopicSlug | "all")}>
                  {t.name}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="ab-list">
          {list.map((a) => (
            <Link key={a.slug} href={articlePath(a.slug)} className="cols ab-row">
              <div className="ab-row-topic">{topicName(a.topic)}</div>
              <div>
                <h3 className="ab-row-title">{a.title}</h3>
                <p className="ab-row-ex">{a.excerpt}</p>
              </div>
              <div className="ab-row-mins">{a.mins} min read</div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
