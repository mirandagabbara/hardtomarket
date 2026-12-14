import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";

import { JsonLd } from "@/components/JsonLd";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import View from "@/views/ForAffiliates";

const title = "For Peptide Affiliates and Networks | Hard to Market";
const description = "Better brands, clean tracking and on-time payouts for peptide affiliates and networks. Apply as a partner.";

export const metadata = buildMetadata({ title, description, path: "/who-we-help/affiliates", ogTitle: "Better brands and cleaner tracking for peptide affiliates." });

export default function Page() {
  return (
    <>
      <JsonLd data={[webPageSchema("Better brands and cleaner tracking for peptide affiliates.", "Better brands, clean tracking and on-time payouts for peptide affiliates and networks. Apply as a partner.", "/who-we-help/affiliates"), breadcrumbSchema([{"name": "Home", "path": "/"}, {"name": "Who we help", "path": "/who-we-help/ruo-brands"}, {"name": "Affiliates", "path": "/who-we-help/affiliates"}]), serviceSchema("Better brands and cleaner tracking for peptide affiliates.", "Better brands, clean tracking and on-time payouts for peptide affiliates and networks. Apply as a partner.", "/who-we-help/affiliates", "Affiliate partner programs"), faqSchema([{"q": "Can I join as an affiliate partner?", "a": "Yes. Book a call or email team@hardtomarket.com with your channels and audience, and we’ll match you with brands that fit."}, {"q": "How do you track my sales?", "a": "Each partner gets unique links and codes tied to the brand’s store, so every order maps to you."}, {"q": "Do you work with affiliate networks?", "a": "Yes. We set up network partnerships with the same tracking and payout standards."}])]} />
      <SiteNav path="/who-we-help/affiliates" />
      <View />
      <SiteFooter />
    </>
  );
}
