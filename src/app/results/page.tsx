import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";

import { JsonLd } from "@/components/JsonLd";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import View from "@/views/Results";

const title = "Peptide Marketing Case Studies and Results | Hard to Market";
const description = "Results and ad creative from peptide brands, including Genesis Biomapping: 4.8x ROAS and an affiliate program earning $10K+ a month.";

export const metadata = buildMetadata({ title, description, path: "/results", ogTitle: "Real numbers from real peptide brands." });

export default function Page() {
  return (
    <>
      <JsonLd data={[webPageSchema("Real numbers from real peptide brands.", "Results and ad creative from peptide brands, including Genesis Biomapping: 4.8x ROAS and an affiliate program earning $10K+ a month.", "/results"), breadcrumbSchema([{"name": "Home", "path": "/"}, {"name": "Results", "path": "/results"}])]} />
      <SiteNav path="/results" />
      <View />
      <SiteFooter />
    </>
  );
}
