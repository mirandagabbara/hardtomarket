import { ArticleBrowserClient } from "./ArticleBrowserClient";
import { articles, type TopicSlug } from "@/content/articles";

// Server wrapper: sends only what the list needs to the browser, not every article's full text.
export function ArticleBrowser(props: { topic?: TopicSlug; featured?: boolean }) {
  const summaries = articles.map(({ slug, topic, title, excerpt, mins, featured, updated }) => ({ slug, topic, title, excerpt, mins, featured, updated }));
  return <ArticleBrowserClient articles={summaries} {...props} />;
}
