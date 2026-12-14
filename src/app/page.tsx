import { buildMetadata } from "@/lib/seo";
import { faqSchema, webPageSchema } from "@/lib/schema";

import { JsonLd } from "@/components/JsonLd";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import View from "@/views/Home";

const title = "Peptide Marketing Agency for RUO Brands | Hard to Market";
const description = "Growth marketing and ads for RUO peptide brands: paid ads, 30+ email flows, SMS and affiliate programs. Policy-aware from the first draft.";

export const metadata = buildMetadata({ title, description, path: "/" });

export default function Page() {
  return (
    <>
      <JsonLd data={[webPageSchema("Growth marketing and ads for RUO peptide brands", "Growth marketing and ads for RUO peptide brands: paid ads, 30+ email flows, SMS and affiliate programs. Policy-aware from the first draft.", "/"), faqSchema([{"q": "What does Hard to Market do?", "a": "We're a marketing agency for high-risk categories, mainly research peptide brands. We run paid ads, email, SMS and affiliate programs."}, {"q": "Do you work with research-use-only (RUO) brands?", "a": "Yes. Most of the brands we work with sell RUO peptides, and every ad, email and landing page keeps to research-use framing."}, {"q": "Can you guarantee my ad account won't be restricted?", "a": "No one honestly can. Platforms make the final call. We control the creative, structure and process that lower the risk, and we plan for backups so one flag doesn't stop you."}, {"q": "What budget do I need?", "a": "It depends on your products and goals. If your budget is too small to test properly, we'll say so on the first call."}, {"q": "Do you only work with peptide brands?", "a": "Peptides are our focus. We take on other restricted categories when the fit is right."}, {"q": "Can you run Facebook and Instagram ads for peptides?", "a": "Often, yes, with research-use framing, no health claims and compliant landing pages. Meta makes the final call, so we plan for backups. Read our guide to peptide ads ."}, {"q": "How much does peptide marketing cost?", "a": "It depends on which channels you need and how much you spend on ads. You pay a monthly retainer for our work, and ad spend goes directly to the platforms. Request pricing for a quote."}, {"q": "Which email platforms accept peptide brands?", "a": "It changes with each provider’s acceptable use policy. We check current rules before migrating and keep a backup of your list. See email marketing ."}, {"q": "Do you work with GLP-1 and telehealth companies?", "a": "Yes. Telehealth has different rules from RUO, including platform certification. See telehealth marketing ."}])]} />
      <SiteNav path="/" transparent />
      <View />
      <SiteFooter />
    </>
  );
}
