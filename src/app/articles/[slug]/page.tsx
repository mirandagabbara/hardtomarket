import { notFound } from "next/navigation";
import { ArticleLayout } from "@/components/ArticleLayout";
import { articlePath, articles, getArticle } from "@/content/articles";
import { buildMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle((await params).slug);
  if (!a) return {};
  return buildMetadata({ title: a.seoTitle, description: a.description, path: articlePath(a.slug), ogTitle: a.title, type: "article", published: a.published, modified: a.updated });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  return <ArticleLayout a={a} />;
}
