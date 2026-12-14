import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";

import { JsonLd } from "@/components/JsonLd";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import View from "@/views/Affiliate";

const title = "Peptide Affiliate Program Management | Hard to Market";
const description = "Commission models, tracking links and codes, partner recruiting and monthly payouts for peptide brands.";

export const metadata = buildMetadata({ title, description, path: "/services/affiliate-programs", ogTitle: "Affiliate programs for peptide brands, tracked to the order." });

export default function Page() {
  return (
    <>
      <JsonLd data={[webPageSchema("Affiliate programs for peptide brands, tracked to the order.", "Commission models, tracking links and codes, partner recruiting and monthly payouts for peptide brands.", "/services/affiliate-programs"), breadcrumbSchema([{"name": "Home", "path": "/"}, {"name": "Services", "path": "/services"}, {"name": "Affiliate programs", "path": "/services/affiliate-programs"}]), serviceSchema("Affiliate programs", "Commission models, tracking links and codes, partner recruiting and monthly payouts for peptide brands.", "/services/affiliate-programs", "Affiliate program management"), faqSchema([{"q": "How do you track affiliate sales?", "a": "Each partner gets unique links and codes tied to your store, so every order maps to the partner who sent it."}, {"q": "What commission should I offer?", "a": "Many brands start with a flat percentage and add a higher tier for top partners. We model it against your margins first."}, {"q": "How do you stop partners making claims?", "a": "Every partner agrees to content guidelines, and we review their content before and after it goes live."}, {"q": "Who pays the affiliates?", "a": "Payouts run through your affiliate platform each month. We prepare statements and handle partner questions."}])]} />
      <SiteNav path="/services/affiliate-programs" />
      <View />
      <SiteFooter />
    </>
  );
}
