import type { Metadata } from "next";
import { absoluteUrl, site } from "./site";

type SEOInput = {
  title: string;
  description: string;
  path: string;
  index?: boolean;
  /** Headline for the social preview image. Defaults to the title without the brand suffix. */
  ogTitle?: string;
  /** Small label above the headline on the preview image. */
  ogKicker?: string;
  type?: "website" | "article";
  published?: string;
  modified?: string;
};

function kickerFor(path: string) {
  if (path.startsWith("/articles/topic/")) return "Articles";
  if (path.startsWith("/articles/")) return "Guide";
  if (path === "/articles") return "Articles";
  if (path === "/glossary") return "Glossary";
  if (path.startsWith("/services")) return "Services";
  if (path.startsWith("/who-we-help")) return "Who we help";
  if (path === "/results") return "Results";
  if (path === "/book-a-call") return "Free strategy call";
  return "Peptide marketing agency";
}

/** Absolute URL of the per-page social preview image. */
export function ogImageUrl(title: string, path: string, kicker?: string) {
  const q = new URLSearchParams({ t: title, k: kicker ?? kickerFor(path) });
  return absoluteUrl(`/og?${q.toString()}`);
}

export function buildMetadata({ title, description, path, index = true, ogTitle, ogKicker, type, published, modified }: SEOInput): Metadata {
  const canonical = absoluteUrl(path);
  const indexable = index && site.allowIndexing;
  const headline = ogTitle ?? title.replace(/\s*\|\s*Hard to Market$/, "");
  const image = ogImageUrl(headline, path, ogKicker);
  const ogType = type ?? (path.startsWith("/articles/") && !path.startsWith("/articles/topic/") ? "article" : "website");
  return {
    title: { absolute: title },
    description,
    alternates: { canonical },
    robots: indexable
      ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } }
      : { index: false, follow: false },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: site.name,
      locale: "en_US",
      type: ogType,
      images: [{ url: image, width: 1200, height: 630, alt: headline }],
      ...(ogType === "article" && published ? { publishedTime: published, modifiedTime: modified ?? published } : {}),
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
