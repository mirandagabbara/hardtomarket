import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";

import { JsonLd } from "@/components/JsonLd";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import View from "@/views/Articles";

const title = "Peptide Marketing Guides and Articles | Hard to Market";
const description = "Plain-English guides to peptide ads, email, SMS, affiliates and compliance for research peptide brands.";

export const metadata = buildMetadata({ title, description, path: "/articles", ogTitle: "Guides for marketing a restricted category." });

export default function Page() {
  return (
    <>
      <JsonLd data={[webPageSchema("Guides for marketing a restricted category.", "Plain-English guides to peptide ads, email, SMS, affiliates and compliance for research peptide brands.", "/articles", "CollectionPage"), breadcrumbSchema([{"name": "Home", "path": "/"}, {"name": "Articles", "path": "/articles"}])]} />
      <SiteNav path="/articles" />
      <View />
      <SiteFooter />
    </>
  );
}
