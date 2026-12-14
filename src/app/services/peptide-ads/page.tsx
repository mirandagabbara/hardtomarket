import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";

import { JsonLd } from "@/components/JsonLd";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import View from "@/views/RuoAds";

const title = "RUO Peptide Ads on Meta, TikTok and Google | Hard to Market";
const description = "How we run peptide ads that pass review: research-use creative, landing page fixes and backup account structure on Meta, TikTok and Google.";

export const metadata = buildMetadata({ title, description, path: "/services/peptide-ads", ogTitle: "Paid ads for RUO peptide brands that pass review and keep running." });

export default function Page() {
  return (
    <>
      <JsonLd data={[webPageSchema("Paid ads for RUO peptide brands that pass review and keep running.", "How we run peptide ads that pass review: research-use creative, landing page fixes and backup account structure on Meta, TikTok and Google.", "/services/peptide-ads"), breadcrumbSchema([{"name": "Home", "path": "/"}, {"name": "Services", "path": "/services"}, {"name": "RUO ads", "path": "/services/peptide-ads"}]), serviceSchema("RUO ads", "How we run peptide ads that pass review: research-use creative, landing page fixes and backup account structure on Meta, TikTok and Google.", "/services/peptide-ads", "Paid advertising for restricted categories"), faqSchema([{"q": "Which ad platforms do you run for peptide brands?", "a": "Meta, TikTok and Google, depending on your products and account history. We recommend a starting platform after the audit and add others once the first is steady."}, {"q": "How long until ads go live?", "a": "About four weeks after kickoff, once the audit, page fixes and creative are done."}, {"q": "Can you guarantee ad approval?", "a": "No. Platforms decide. We write and structure campaigns to lower the risk, and we tell you plainly when something is too risky to run."}, {"q": "Do the ad accounts stay mine?", "a": "Yes. We work inside your accounts with admin access, so you keep every bit of data if we ever part ways."}])]} />
      <SiteNav path="/services/peptide-ads" />
      <View />
      <SiteFooter />
    </>
  );
}
