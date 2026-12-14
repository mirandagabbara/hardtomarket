import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";

import { JsonLd } from "@/components/JsonLd";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import View from "@/views/ForRuoBrands";

const title = "RUO Peptide Brand Marketing | Hard to Market";
const description = "Marketing for research-use-only peptide stores: compliant ads, owned email and SMS, and tracked partners.";

export const metadata = buildMetadata({ title, description, path: "/who-we-help/ruo-brands", ogTitle: "Marketing for research-use-only peptide brands." });

export default function Page() {
  return (
    <>
      <JsonLd data={[webPageSchema("Marketing for research-use-only peptide brands.", "Marketing for research-use-only peptide stores: compliant ads, owned email and SMS, and tracked partners.", "/who-we-help/ruo-brands"), breadcrumbSchema([{"name": "Home", "path": "/"}, {"name": "Who we help", "path": "/who-we-help/ruo-brands"}, {"name": "RUO brands", "path": "/who-we-help/ruo-brands"}]), serviceSchema("Marketing for research-use-only peptide brands.", "Marketing for research-use-only peptide stores: compliant ads, owned email and SMS, and tracked partners.", "/who-we-help/ruo-brands", "Marketing for research peptide brands"), faqSchema([{"q": "Can RUO peptide brands advertise on Meta and Google?", "a": "Often yes, with limits. Ads and landing pages need research-use framing and no health claims. Policies change and platforms decide, so nothing is guaranteed."}, {"q": "Do you write the ad copy and creative?", "a": "Yes. Creative, copy and landing page fixes are part of the work."}, {"q": "Do you work with brand-new stores?", "a": "Yes, if the store is live and has research-use disclaimers in place. We’ll tell you on the call if anything needs fixing first."}])]} />
      <SiteNav path="/who-we-help/ruo-brands" />
      <View />
      <SiteFooter />
    </>
  );
}
