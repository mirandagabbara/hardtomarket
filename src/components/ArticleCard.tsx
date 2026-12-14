import Link from "next/link";
import { articlePath, topicOf, type Article } from "@/content/articles";

export function ArticleCard({ a }: { a: Article }) {
  return (
    <Link href={articlePath(a.slug)} className="acard">
      <div className="acard-topic">{topicOf(a).name}</div>
      <h3 className="acard-title">{a.title}</h3>
      <div className="acard-meta">{a.mins} min read</div>
    </Link>
  );
}
