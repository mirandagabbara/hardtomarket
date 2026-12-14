import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";

import { JsonLd } from "@/components/JsonLd";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import View from "@/views/ForSuppliers";

const title = "Marketing for Peptide Suppliers and Wholesalers | Hard to Market";
const description = "Steady B2B demand for research peptide suppliers: quote follow-ups, reorder flows and search ads.";

export const metadata = buildMetadata({ title, description, path: "/who-we-help/suppliers", ogTitle: "Steady demand for research peptide suppliers and wholesalers." });

export default function Page() {
  return (
    <>
      <JsonLd data={[webPageSchema("Steady demand for research peptide suppliers and wholesalers.", "Steady B2B demand for research peptide suppliers: quote follow-ups, reorder flows and search ads.", "/who-we-help/suppliers"), breadcrumbSchema([{"name": "Home", "path": "/"}, {"name": "Who we help", "path": "/who-we-help/ruo-brands"}, {"name": "Research suppliers", "path": "/who-we-help/suppliers"}]), serviceSchema("Steady demand for research peptide suppliers and wholesalers.", "Steady B2B demand for research peptide suppliers: quote follow-ups, reorder flows and search ads.", "/who-we-help/suppliers", "B2B marketing for research suppliers"), faqSchema([{"q": "Do you work with B2B and wholesale suppliers?", "a": "Yes. Supplier work leans on email, search and referral programs rather than consumer social ads."}, {"q": "Can you help us get more reorders?", "a": "Yes. Replenishment and reorder flows are part of our email setup."}, {"q": "Do you build wholesale landing pages?", "a": "We review and fix landing pages as part of every engagement, and can scope a full build separately."}])]} />
      <SiteNav path="/who-we-help/suppliers" />
      <View />
      <SiteFooter />
    </>
  );
}
